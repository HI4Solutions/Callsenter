import { randomBytes } from "node:crypto";
import { AGREEMENT_VERSIONS } from "@veriqall/shared";
import type { APIGatewayProxyEventV2 } from "aws-lambda";
import { describe, expect, it } from "vitest";
import { addMember, api, auth, createOrg, createUser, makePlatformAdmin, member, owner } from "../../../packages/db/test/helpers.ts";
import { createHandler } from "../src/api.ts";
import { sha256 } from "../src/auth/crypto.ts";
import type { AuthDeps } from "../src/auth/types.ts";

const ORIGIN = "https://app.test";
const deps: AuthDeps = {
  config: { appOrigin: ORIGIN, callbackBase: "https://api.test", providers: {} },
  authDb: auth,
  appDb: api,
  fetch,
  now: () => new Date(),
};
const handler = createHandler({ checkDatabase: async () => true, auth: async () => deps });

async function sessionFor(userId: string, orgId: string | null, provider = "bankid") {
  const token = randomBytes(32).toString("base64url");
  await owner.query(
    `insert into sessions (id_hash, user_id, provider, active_organization_id, expires_at)
     values ($1, $2, $3, $4, now() + interval '1 hour')`,
    [sha256(token), userId, provider, orgId],
  );
  return `vq_session=${token}`;
}

async function call(cookie: string, method: string, rawPath: string, body?: unknown) {
  const response = await handler({
    rawPath,
    requestContext: { http: { method, sourceIp: "127.0.0.1", userAgent: "vitest" } },
    headers: { origin: ORIGIN },
    cookies: [cookie],
    body: body === undefined ? undefined : JSON.stringify(body),
  } as unknown as APIGatewayProxyEventV2);
  return { status: response.statusCode, body: response.body ? JSON.parse(String(response.body)) : undefined };
}

async function adminOf(org: string, name: string, provider = "bankid") {
  const userId = await createUser(name);
  await addMember(org, userId, "admin");
  return { userId, cookie: await sessionFor(userId, org, provider) };
}

const accept = { termsVersion: AGREEMENT_VERSIONS.terms, dpaVersion: AGREEMENT_VERSIONS.dpa, authorised: true, locale: "en" };

describe("the terms and the data processing agreement", () => {
  it("lets the call centre's admin read and accept them", async () => {
    const org = await createOrg("Avtale AS");
    const kari = await adminOf(org, "Kari Admin");

    expect((await call(kari.cookie, "GET", "/me")).body.agreementsPending).toBe(true);
    expect((await call(kari.cookie, "GET", "/org/agreements")).body).toEqual({
      current: AGREEMENT_VERSIONS,
      acceptances: [],
      canAccept: true,
      recordingRetentionMonths: 12,
    });

    // Not without confirming the authority to sign, and not versions other than those in force.
    const unconfirmed = await call(kari.cookie, "POST", "/org/agreements", { ...accept, authorised: undefined });
    expect(unconfirmed.status).toBe(400);
    const stale = await call(kari.cookie, "POST", "/org/agreements", { ...accept, termsVersion: "2020-01-01" });
    expect(stale.status).toBe(409);
    expect(stale.body.error).toMatch(/endret/);

    const accepted = await call(kari.cookie, "POST", "/org/agreements", accept);
    expect(accepted.status).toBe(201);
    expect(accepted.body).toMatchObject({
      termsVersion: AGREEMENT_VERSIONS.terms,
      dpaVersion: AGREEMENT_VERSIONS.dpa,
      signerName: "Kari Admin",
      organizationName: "Avtale AS",
      method: "bankid",
      locale: "en",
    });
    expect((await call(kari.cookie, "GET", "/me")).body.agreementsPending).toBe(false);
    expect((await call(kari.cookie, "GET", "/org/agreements")).body.acceptances).toEqual([accepted.body]);

    // Another admin sees the same acceptance; accepting again changes nothing.
    const ola = await adminOf(org, "Ola Admin", "passkey");
    expect((await call(ola.cookie, "GET", "/me")).body.agreementsPending).toBe(false);
    const again = await call(ola.cookie, "POST", "/org/agreements", accept);
    expect(again.body.id).toBe(accepted.body.id);
  });

  it("records a passkey as the way the signer was signed in", async () => {
    const org = await createOrg();
    const admin = await adminOf(org, "Passkey Admin", "passkey");
    const accepted = await call(admin.cookie, "POST", "/org/agreements", { ...accept, locale: "xx" });
    expect(accepted.body).toMatchObject({ method: "passkey", locale: "nb" });
  });

  it("is closed to others, and the superadmin may look but not accept", async () => {
    const org = await createOrg();
    const seller = await member(org, "seller");
    expect((await call(await sessionFor(seller, org), "GET", "/org/agreements")).body.code).toBe("ingen_tilgang");
    expect((await call(await sessionFor(seller, org), "GET", "/me")).body.agreementsPending).toBe(false);

    const vipps = await adminOf(org, "Vipps Admin", "vipps");
    expect((await call(vipps.cookie, "POST", "/org/agreements", accept)).body.code).toBe("krever_bankid");
    expect((await call(vipps.cookie, "GET", "/me")).body.agreementsPending).toBe(false);

    const superadmin = await createUser("Super Admin");
    await makePlatformAdmin(superadmin);
    const cookie = await sessionFor(superadmin, org);
    const seen = await call(cookie, "GET", "/org/agreements");
    expect(seen.status).toBe(200);
    expect(seen.body.canAccept).toBe(false);
    const refused = await call(cookie, "POST", "/org/agreements", accept);
    expect(refused.status).toBe(403);
    expect(refused.body.error).toMatch(/egne administratorer/);
    expect((await call(cookie, "GET", "/me")).body.agreementsPending).toBe(false);
  });

  it("lets the admin choose how long recordings are kept", async () => {
    const org = await createOrg();
    const admin = await adminOf(org, "Lagring Admin");
    expect((await call(admin.cookie, "PUT", "/org/retention", { months: 24 })).status).toBe(400);
    const set = await call(admin.cookie, "PUT", "/org/retention", { months: 6 });
    expect(set).toEqual({ status: 200, body: { recordingRetentionMonths: 6 } });
    expect((await call(admin.cookie, "GET", "/org/agreements")).body.recordingRetentionMonths).toBe(6);

    const seller = await member(org, "seller");
    expect((await call(await sessionFor(seller, org), "PUT", "/org/retention", { months: 3 })).body.code).toBe("ingen_tilgang");
    const vipps = await adminOf(org, "Vipps Admin", "vipps");
    expect((await call(vipps.cookie, "PUT", "/org/retention", { months: 3 })).body.code).toBe("krever_bankid");
    const months = await owner.query<{ m: number }>("select recording_retention_months as m from organizations where id = $1", [org]);
    expect(months.rows[0]!.m).toBe(6);
  });

  it("shows the superadmin which call centres have accepted, and who did", async () => {
    const accepted = await createOrg("Har Godtatt AS");
    const kari = await adminOf(accepted, "Kari Admin");
    await call(kari.cookie, "POST", "/org/agreements", accept);
    const notYet = await createOrg("Ikke Godtatt AS");

    const superadmin = await createUser("Super Admin");
    await makePlatformAdmin(superadmin);
    const cookie = await sessionFor(superadmin, null);
    const list = await call(cookie, "GET", "/admin/organizations");
    const row = (id: string) => list.body.find((o: { id: string }) => o.id === id);
    expect(row(accepted).lastAcceptance).toMatchObject({ termsVersion: AGREEMENT_VERSIONS.terms, dpaVersion: AGREEMENT_VERSIONS.dpa });
    expect(row(notYet).lastAcceptance).toBeNull();

    const detail = await call(cookie, "GET", `/admin/organizations/${accepted}`);
    expect(detail.body.agreements).toMatchObject([{ acceptedBy: kari.userId, signerName: "Kari Admin", method: "bankid", locale: "en" }]);
  });
});
