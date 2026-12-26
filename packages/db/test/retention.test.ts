import { randomUUID } from "node:crypto";
import { describe, expect, it } from "vitest";
import { api, as, auth, createOrg, createUser, hash32, makePlatformAdmin, member, owner, worker } from "./helpers.ts";

const purge = async () =>
  (await worker.query<{ result: Record<string, number> }>("select app.purge_personal_data() as result")).rows[0]!.result;

// What the visitor wrote, so the tests can check it is not kept where it should not be.
const WRITTEN = ["Kari Nordmann", "99887766", "Vi vil se en demo", "Takk for svaret", "example.test", "198.51.100", "Mozilla"];

const request = async (email: string, age: string) =>
  (
    await owner.query<{ id: string }>(
      `insert into contact_requests (name, email, phone, company, message, locale, ip, user_agent, created_at)
       values ('Kari Nordmann', $1, '99887766', 'Nord AS', 'Vi vil se en demo.', 'nb', '198.51.100.20', 'Mozilla/5.0 test',
               now() - $2::interval)
       returning id`,
      [email, age],
    )
  ).rows[0]!.id;

const message = async (email: string, age: string, direction: "in" | "out", sentBy: string | null = null) =>
  (
    await owner.query<{ id: string }>(
      `insert into contact_messages (email, direction, name, subject, body, sent_by, created_at)
       values ($1, $2, 'Kari Nordmann', 'Re: Demo', 'Takk for svaret, ring meg på 99887766.', $3, now() - $4::interval)
       returning id`,
      [email, direction, sentBy, age],
    )
  ).rows[0]!.id;

const exists = async (table: "contact_requests" | "contact_messages", id: string) =>
  (await owner.query(`select 1 from ${table} where id = $1`, [id])).rowCount === 1;

describe("retention of contact requests", () => {
  it("removes the IP address and browser after 30 days, without logging it", async () => {
    const u = randomUUID().slice(0, 8);
    const old = await request(`ip-old-${u}@example.test`, "31 days");
    const recent = await request(`ip-new-${u}@example.test`, "29 days");
    await purge();
    const rows = (await owner.query("select id, ip, user_agent, name from contact_requests where id = any($1)", [[old, recent]])).rows;
    expect(rows.find((r) => r.id === old)).toMatchObject({ ip: null, user_agent: null, name: "Kari Nordmann" });
    expect(rows.find((r) => r.id === recent)).toMatchObject({ ip: "198.51.100.20", user_agent: "Mozilla/5.0 test" });
    expect((await owner.query("select 1 from audit_log where table_name = 'contact_requests' and record_id = $1", [old])).rowCount).toBe(0);
  });

  it("deletes a correspondence 12 months after its last message, and logs only that it happened", async () => {
    const admin = await createUser("Svar Admin");
    await makePlatformAdmin(admin);
    const u = randomUUID().slice(0, 8);
    // Quiet for over a year: the form request (typed in capitals) and our reply go.
    const quiet = `quiet-${u}@example.test`;
    const quietRequest = await request(quiet.toUpperCase(), "14 months");
    const quietReply = await message(quiet, "13 months", "out", admin);
    // An e-mail two months ago keeps the whole thread.
    const alive = `alive-${u}@example.test`;
    const aliveRequest = await request(alive, "14 months");
    const aliveEmail = await message(alive, "2 months", "in");
    // So does a new request from someone who wrote long ago.
    const back = `back-${u}@example.test`;
    const oldEmail = await message(back, "15 months", "in");
    const newRequest = await request(back, "1 month");

    const result = await purge();
    expect(result.contactRequests).toBeGreaterThanOrEqual(1);
    expect(result.contactMessages).toBeGreaterThanOrEqual(1);
    expect(await exists("contact_requests", quietRequest)).toBe(false);
    expect(await exists("contact_messages", quietReply)).toBe(false);
    expect(await exists("contact_requests", aliveRequest)).toBe(true);
    expect(await exists("contact_messages", aliveEmail)).toBe(true);
    expect(await exists("contact_messages", oldEmail)).toBe(true);
    expect(await exists("contact_requests", newRequest)).toBe(true);

    const audit = (
      await owner.query("select organization_id, action, old_data, new_data from audit_log where record_id = any($1) order by id", [
        [quietRequest, quietReply],
      ])
    ).rows;
    expect(audit.map((r) => r.action).sort()).toEqual(["delete", "delete", "insert"]);
    expect(audit.every((r) => r.organization_id === null)).toBe(true);
    const text = JSON.stringify(audit);
    for (const written of WRITTEN) expect(text).not.toContain(written);
  });

  it("are audited at platform level, without what was written, also when a superadmin works in a call centre", async () => {
    const org = await createOrg();
    const admin = await createUser("Steg Inn");
    await makePlatformAdmin(admin);
    const u = randomUUID().slice(0, 8);
    const email = `audit-${u}@example.test`;
    const id = await request(email, "1 day");
    await as(api, { userId: admin, orgId: org }, async (db) => {
      await db.query("update contact_requests set handled_at = now(), handled_by = app.current_user_id() where id = $1", [id]);
      await db.query(
        "insert into contact_messages (email, direction, subject, body, html, sent_by) values ($1, 'out', 'Demo', 'Hei Kari Nordmann, vi ringer 99887766.', '<p>Hei</p>', $2)",
        [email, admin],
      );
      const audit = (
        await db.query(
          `select organization_id, as_platform_admin, table_name, action, old_data, new_data from audit_log
           where (table_name = 'contact_requests' and record_id = $1) or (table_name = 'contact_messages' and actor_user_id = $2)
           order by id`,
          [id, admin],
        )
      ).rows;
      expect(audit.map((r) => [r.table_name, r.action])).toEqual([
        ["contact_requests", "update"],
        ["contact_messages", "insert"],
      ]);
      // Filed under no call centre, so the call centre's audit readers never see it.
      expect(audit.every((r) => r.organization_id === null && r.as_platform_admin === true)).toBe(true);
      expect(audit[0].new_data).toMatchObject({ id, locale: "nb", handled_by: admin });
      expect(audit[1].new_data).toMatchObject({ direction: "out", sent_by: admin, sent: false });
      const text = JSON.stringify(audit);
      for (const written of [...WRITTEN, "Hei", "Demo"]) expect(text).not.toContain(written);
    });
  });

  it("keep only what happened when full rows are reduced", async () => {
    const { rows } = await owner.query(
      "select app.contact_audit_view('contact_requests', $1) as request, app.contact_audit_view('contact_messages', $2) as message",
      [
        {
          id: "r1", name: "Kari Nordmann", email: "kari@example.test", phone: "99887766", company: "Nord AS", message: "Hei",
          locale: "sv", ip: "198.51.100.1", user_agent: "Mozilla", handled_at: null, handled_by: null, created_at: "2026-10-01T08:00:00+00:00",
        },
        {
          id: "m1", email: "kari@example.test", direction: "out", name: null, subject: "Demo", body: "Hei", html: "<p>Hei</p>",
          sent_by: "u1", message_id: "<x@ses>", read_at: null, created_at: "2026-10-02T08:00:00+00:00",
        },
      ],
    );
    expect(rows[0].request).toEqual({ id: "r1", locale: "sv", created_at: "2026-10-01T08:00:00+00:00" });
    expect(rows[0].message).toEqual({ id: "m1", direction: "out", sent_by: "u1", sent: true, created_at: "2026-10-02T08:00:00+00:00" });
  });
});

describe("retention of login data", () => {
  it("removes the IP address and browser in the login log after 12 months, and sessions that ended a year ago", async () => {
    const user = await createUser();
    const login = async (age: string) =>
      (
        await owner.query<{ id: string }>(
          `insert into login_events (occurred_at, provider, result, user_id, ip, user_agent)
           values (now() - $2::interval, 'bankid', 'success', $1, '192.0.2.44', 'Mozilla/5.0 login') returning id`,
          [user, age],
        )
      ).rows[0]!.id;
    const oldLogin = await login("13 months");
    const newLogin = await login("11 months");
    const session = async (created: string, expires: string) => {
      const id = hash32();
      await owner.query(
        `insert into sessions (id_hash, user_id, provider, created_at, last_seen_at, expires_at, ip, user_agent)
         values ($1, $2, 'bankid', now() - $3::interval, now() - $3::interval, now() - $4::interval, '192.0.2.45', 'Mozilla/5.0 session')`,
        [id, user, created, expires],
      );
      return id;
    };
    const ended = await session("13 months 1 day", "13 months");
    const recent = await session("11 months 1 day", "11 months");
    const active = await session("1 hour", "-13 hours");

    const result = await purge();
    expect(result.loginAddresses).toBeGreaterThanOrEqual(1);
    expect(result.sessions).toBeGreaterThanOrEqual(1);
    const logins = (await owner.query("select id, provider, result, ip, user_agent from login_events where id = any($1)", [[oldLogin, newLogin]])).rows;
    expect(logins.find((r) => r.id === oldLogin)).toMatchObject({ provider: "bankid", result: "success", ip: null, user_agent: null });
    expect(logins.find((r) => r.id === newLogin)).toMatchObject({ ip: "192.0.2.44", user_agent: "Mozilla/5.0 login" });
    const sessions = (await owner.query("select id_hash from sessions where user_id = $1", [user])).rows.map((r) => Buffer.from(r.id_hash).toString("hex"));
    expect(sessions.sort()).toEqual([recent, active].map((b) => b.toString("hex")).sort());
    expect(sessions).not.toContain(ended.toString("hex"));
  });

  it("is run by the worker only", async () => {
    await expect(api.query("select app.purge_personal_data()")).rejects.toThrow(/permission denied/);
    await expect(auth.query("select app.purge_personal_data()")).rejects.toThrow(/permission denied/);
  });
});

describe("audit log of reviewed AI controls", () => {
  it("records that there is a note and that it changed, never the note", async () => {
    const org = await createOrg();
    const product = (await owner.query("insert into products (organization_id, name) values ($1, 'Strøm') returning id", [org])).rows[0].id;
    const version = (
      await owner.query(
        `insert into product_template_versions (organization_id, product_id, version, status, published_at, price_monthly)
         values ($1, $2, 1, 'published', now(), 399) returning id`,
        [org, product],
      )
    ).rows[0].id;
    const seller = await member(org, "seller");
    const leader = await member(org, "leader");
    // The leader sees the team's calls.
    const team = (await owner.query("insert into teams (organization_id, name) values ($1, 'Nord') returning id", [org])).rows[0].id;
    await owner.query("update memberships set team_id = $3 where organization_id = $1 and user_id = any($2)", [org, [seller, leader], team]);
    const callId = (
      await owner.query("insert into calls (organization_id, user_id, source, transcription_mode) values ($1, $2, 'microphone', 'chunked') returning id", [
        org,
        seller,
      ])
    ).rows[0].id;
    const analysis = (
      await owner.query(
        "insert into call_analyses (organization_id, call_id, template_version_id, model, flag) values ($1, $2, $3, 'm', 'red') returning id",
        [org, callId, version],
      )
    ).rows[0].id;
    // Committed, as the API does, so the audit rows can be read afterwards.
    const c = await api.connect();
    try {
      await c.query("begin");
      await c.query(
        "select set_config('app.current_user_id', $1, true), set_config('app.current_org_id', $2, true), set_config('app.session_strong', 'on', true)",
        [leader, org],
      );
      await c.query("update call_analyses set reviewed_at = now(), reviewed_by = $2, review_note = 'Kunden sa nei til bindingstiden' where id = $1", [
        analysis,
        leader,
      ]);
      const second = await c.query("update call_analyses set review_note = 'Ringt opp igjen, kunden bekreftet' where id = $1", [analysis]);
      expect(second.rowCount).toBe(1);
      await c.query("commit");
    } finally {
      c.release();
    }
    const audit = (await owner.query("select action, new_data from audit_log where table_name = 'call_analyses' and record_id = $1 order by id", [analysis])).rows;
    expect(audit.map((r) => r.action)).toEqual(["insert", "update", "update"]);
    expect(audit[0].new_data).toMatchObject({ call_id: callId, flag: "red", has_review_note: false });
    expect(audit[1].new_data).toMatchObject({ has_review_note: true, review_note_changed: true });
    expect(audit[2].new_data).toMatchObject({ has_review_note: true, review_note_changed: true });
    expect(audit.every((r) => !("review_note" in r.new_data))).toBe(true);
    const text = JSON.stringify(audit);
    expect(text).not.toContain("bindingstiden");
    expect(text).not.toContain("bekreftet");
  });
});
