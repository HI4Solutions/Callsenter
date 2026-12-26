import { randomInt } from "node:crypto";
import { AGREEMENT_VERSIONS } from "@veriqall/shared";
import { describe, expect, it } from "vitest";
import { addMember, api, as, createOrg, createUser, makePlatformAdmin, member, owner, rejects } from "./helpers.ts";

const { terms: TERMS, dpa: DPA } = AGREEMENT_VERSIONS;

async function callCentre(name: string) {
  const orgId = await createOrg(name);
  const orgNumber = String(randomInt(100_000_000, 1_000_000_000));
  await owner.query("update organizations set org_number = $2 where id = $1", [orgId, orgNumber]);
  return { orgId, orgNumber };
}

async function admin(orgId: string, name: string) {
  const userId = await createUser(name);
  await addMember(orgId, userId, "admin");
  return userId;
}

describe("acceptance of the terms and the data processing agreement", () => {
  it("lets the call centre's admin accept for it, and keeps the names as they were", async () => {
    const { orgId, orgNumber } = await callCentre("Ring Ring AS");
    const kari = await admin(orgId, "Kari Admin");

    await as(api, { userId: kari, orgId }, async (c) => {
      const pending = async () =>
        (await c.query<{ p: boolean }>("select app.agreements_pending($1, $2) as p", [TERMS, DPA])).rows[0]!.p;
      expect(await pending()).toBe(true);

      const first = await c.query<{ id: string }>("select app.accept_agreements($1, $2, 'en', 'bankid') as id", [TERMS, DPA]);
      const id = first.rows[0]!.id;
      const { rows } = await c.query("select * from agreement_acceptances where id = $1", [id]);
      expect(rows[0]).toMatchObject({
        organization_id: orgId,
        terms_version: TERMS,
        dpa_version: DPA,
        accepted_by: kari,
        signer_name: "Kari Admin",
        organization_name: "Ring Ring AS",
        org_number: orgNumber,
        method: "bankid",
        locale: "en",
      });
      expect(await pending()).toBe(false);

      // Accepting the same versions again records nothing new.
      const again = await c.query<{ id: string }>("select app.accept_agreements($1, $2, 'nb', 'passkey') as id", [TERMS, DPA]);
      expect(again.rows[0]!.id).toBe(id);
      const n = await c.query<{ n: number }>("select count(*)::int as n from agreement_acceptances where organization_id = $1", [orgId]);
      expect(n.rows[0]!.n).toBe(1);

      // A new version is accepted on its own.
      const next = await c.query<{ id: string }>("select app.accept_agreements($1, '2099-01-01', 'nb', 'passkey') as id", [TERMS]);
      expect(next.rows[0]!.id).not.toBe(id);
      expect((await c.query<{ p: boolean }>("select app.agreements_pending($1, '2099-01-01') as p", [TERMS])).rows[0]!.p).toBe(false);

      // Written to the call centre's audit log, as Kari.
      const audit = await c.query<{ organization_id: string; actor_user_id: string; as_platform_admin: boolean; action: string }>(
        "select organization_id, actor_user_id, as_platform_admin, action from audit_log where table_name = 'agreement_acceptances' and record_id = $1",
        [id],
      );
      expect(audit.rows).toEqual([{ organization_id: orgId, actor_user_id: kari, as_platform_admin: false, action: "insert" }]);
    });
  });

  it("refuses everyone else, the superadmin who has stepped in too", async () => {
    const { orgId } = await callCentre("Telefonsalg AS");
    const kari = await admin(orgId, "Kari Admin");
    const seller = await member(orgId, "seller");
    const disabled = await createUser("Ola Deaktivert");
    await addMember(orgId, disabled, "admin", "disabled");
    const { orgId: otherOrg } = await callCentre("Annet Callsenter AS");
    const otherAdmin = await admin(otherOrg, "Per Annen");
    const superadmin = await createUser("Nadeem Superadmin");
    await makePlatformAdmin(superadmin);

    const refused = [
      { who: "a seller", context: { userId: seller, orgId } },
      { who: "an admin signed in with Vipps", context: { userId: kari, orgId, strong: false } },
      { who: "a disabled admin", context: { userId: disabled, orgId } },
      { who: "another call centre's admin", context: { userId: otherAdmin, orgId } },
      { who: "the superadmin", context: { userId: superadmin, orgId } },
    ];
    for (const { who, context } of refused) {
      await as(api, context, async (c) => {
        const { rows } = await c.query<{ can: boolean; pending: boolean }>(
          "select app.can_accept_agreements() as can, app.agreements_pending($1, $2) as pending",
          [TERMS, DPA],
        );
        expect(rows[0], who).toEqual({ can: false, pending: false });
        await rejects(c, "select app.accept_agreements($1, $2, 'nb', 'bankid')", [TERMS, DPA], /only the call centre's own administrators/);
      });
    }

    // The superadmin holds every permission in the call centre, so the refusal is not RLS's doing.
    await as(api, { userId: superadmin, orgId }, async (c) => {
      const { rows } = await c.query<{ ok: boolean }>("select app.has_permission('agreements.manage') as ok");
      expect(rows[0]!.ok).toBe(true);
    });
  });

  it("shows the acceptances to the call centre's admins and the superadmin only", async () => {
    const { orgId } = await callCentre("Synlig AS");
    const kari = await admin(orgId, "Kari Admin");
    const seller = await member(orgId, "seller");
    const { orgId: otherOrg } = await callCentre("Nabo AS");
    const otherAdmin = await admin(otherOrg, "Per Annen");
    const superadmin = await createUser("Nadeem Superadmin");
    await makePlatformAdmin(superadmin);

    const client = await api.connect();
    try {
      await client.query("begin");
      await client.query(
        "select set_config('app.current_user_id', $1, true), set_config('app.current_org_id', $2, true), set_config('app.session_strong', 'on', true)",
        [kari, orgId],
      );
      await client.query("select app.accept_agreements($1, $2, 'nb', 'bankid')", [TERMS, DPA]);
      await client.query("commit");
    } finally {
      client.release();
    }

    const visible = (context: Parameters<typeof as>[1]) =>
      as(api, context, async (c) => {
        const { rows } = await c.query<{ n: number }>("select count(*)::int as n from agreement_acceptances where organization_id = $1", [orgId]);
        return rows[0]!.n;
      });
    expect(await visible({ userId: kari, orgId })).toBe(1);
    expect(await visible({ userId: superadmin })).toBe(1);
    expect(await visible({ userId: kari, orgId, strong: false })).toBe(0);
    expect(await visible({ userId: seller, orgId })).toBe(0);
    expect(await visible({ userId: otherAdmin, orgId: otherOrg })).toBe(0);
  });

  it("keeps every acceptance as it was written", async () => {
    const { orgId } = await callCentre("Uendret AS");
    const kari = await admin(orgId, "Kari Admin");

    await as(api, { userId: kari, orgId }, async (c) => {
      await rejects(
        c,
        "insert into agreement_acceptances (organization_id, terms_version, dpa_version, accepted_by, signer_name, organization_name, method, locale) values ($1, $2, $3, $4, 'Kari', 'Uendret AS', 'bankid', 'nb')",
        [orgId, TERMS, DPA, kari],
        /permission denied/,
      );
    });

    await as(owner, {}, async (c) => {
      const { rows } = await c.query<{ id: string }>(
        "insert into agreement_acceptances (organization_id, terms_version, dpa_version, accepted_by, signer_name, organization_name, method, locale) values ($1, $2, $3, $4, 'Kari Admin', 'Uendret AS', 'bankid', 'nb') returning id",
        [orgId, TERMS, DPA, kari],
      );
      const id = rows[0]!.id;
      await rejects(c, "update agreement_acceptances set signer_name = 'Noen andre' where id = $1", [id], /append-only/);
      await rejects(c, "delete from agreement_acceptances where id = $1", [id], /append-only/);
      await rejects(c, "truncate agreement_acceptances", [], /append-only/);
      await rejects(
        c,
        "insert into agreement_acceptances (organization_id, terms_version, dpa_version, accepted_by, signer_name, organization_name, method, locale) values ($1, 'ny', $2, $3, 'Kari', 'Uendret AS', 'vipps', 'nb')",
        [orgId, DPA, kari],
        /check constraint/,
      );
    });
  });
});

describe("retention chosen by the call centre", () => {
  const INSERT_CALL = `insert into calls (organization_id, user_id, source, transcription_mode)
    values ($1, $2, 'microphone', 'realtime') returning id, expires_at`;
  // Seconds between a call's expiry and the given number of months from now.
  const offBy = async (expires: Date, months: number) =>
    (await owner.query<{ s: number }>("select abs(extract(epoch from $1::timestamptz - (now() + make_interval(months => $2))))::int as s", [expires, months]))
      .rows[0]!.s;

  it("lets the admin choose it for the calls recorded from then on", async () => {
    const { orgId } = await callCentre("Lagring AS");
    const kari = await admin(orgId, "Kari Admin");
    const seller = await member(orgId, "seller");
    const before = (await owner.query<{ id: string; expires_at: Date }>(INSERT_CALL, [orgId, seller])).rows[0]!;
    expect(await offBy(before.expires_at, 12)).toBeLessThan(60);

    const client = await api.connect();
    try {
      await client.query("begin");
      await client.query(
        "select set_config('app.current_user_id', $1, true), set_config('app.current_org_id', $2, true), set_config('app.session_strong', 'on', true)",
        [kari, orgId],
      );
      await client.query("select app.set_recording_retention(3)");
      await client.query("commit");
    } finally {
      client.release();
    }

    const after = (await owner.query<{ expires_at: Date }>(INSERT_CALL, [orgId, seller])).rows[0]!;
    expect(await offBy(after.expires_at, 3)).toBeLessThan(60);
    // The call recorded before keeps the expiry it was recorded with.
    const kept = await owner.query<{ expires_at: Date }>("select expires_at from calls where id = $1", [before.id]);
    expect(kept.rows[0]!.expires_at).toEqual(before.expires_at);

    const audit = await owner.query<{ before: number; after: number }>(
      `select (old_data ->> 'recording_retention_months')::int as before, (new_data ->> 'recording_retention_months')::int as after
       from audit_log where table_name = 'organizations' and record_id = $1 and action = 'update' and actor_user_id = $2`,
      [orgId, kari],
    );
    expect(audit.rows).toEqual([{ before: 12, after: 3 }]);
  });

  it("is only for those with agreements.manage, and only 3, 6, 9 or 12 months", async () => {
    const { orgId } = await callCentre("Lagring To AS");
    const kari = await admin(orgId, "Kari Admin");
    const seller = await member(orgId, "seller");
    for (const context of [{ userId: seller, orgId }, { userId: kari, orgId, strong: false }]) {
      await as(api, context, async (c) => {
        await rejects(c, "select app.set_recording_retention(3)", [], /agreements.manage is needed/);
      });
    }
    await as(api, { userId: kari, orgId }, async (c) => {
      await rejects(c, "select app.set_recording_retention(24)", [], /check constraint/);
      await c.query("select app.set_recording_retention(6)");
      const { rows } = await c.query<{ m: number }>("select recording_retention_months as m from organizations where id = $1", [orgId]);
      expect(rows[0]!.m).toBe(6);
    });
  });
});
