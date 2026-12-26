import { describe, expect, it } from "vitest";
import { owner, worker } from "../../../packages/db/test/helpers.ts";
import { purgePersonalData } from "../src/worker.ts";

describe("the morning run's retention step", () => {
  it("deletes personal data past its retention as the worker, and says how much", async () => {
    const id = (
      await owner.query<{ id: string }>(
        `insert into contact_requests (name, email, message, ip, user_agent, created_at)
         values ('Kari', 'retention-api@example.test', 'Hei', '198.51.100.30', 'vitest', now() - interval '13 months') returning id`,
      )
    ).rows[0]!.id;
    const result = await purgePersonalData(worker);
    expect(Object.keys(result).sort()).toEqual(["contactAddresses", "contactMessages", "contactRequests", "loginAddresses", "sessions"]);
    expect(result.contactRequests).toBeGreaterThanOrEqual(1);
    expect((await owner.query("select 1 from contact_requests where id = $1", [id])).rowCount).toBe(0);
  });
});
