// The terms and the data processing agreement with Hi4 Solutions AS, accepted electronically on
// the call centre's behalf by one of its admins (terms, point 1.3; docs/gdpr/README.md). The
// database decides who may accept (app.can_accept_agreements) and copies the names as they are.
import { AGREEMENT_VERSIONS, isLocale } from "@veriqall/shared";
import type pg from "pg";
import { BadRequest, type Body } from "../admin/validate.ts";
import type { Session } from "../auth/session.ts";
import { withSession } from "../me.ts";

// The page was opened before the texts changed: the admin must read the new ones first.
export class AgreementsChanged extends Error {}
// Only the call centre's own admins accept, never a superadmin who has stepped in.
export class CannotAccept extends Error {}

const COLUMNS = `id, terms_version as "termsVersion", dpa_version as "dpaVersion", signer_name as "signerName",
  organization_name as "organizationName", org_number as "orgNumber", method, locale, accepted_at as "acceptedAt"`;

export interface Acceptance {
  id: string;
  termsVersion: string;
  dpaVersion: string;
  signerName: string;
  organizationName: string;
  orgNumber: string | null;
  method: "bankid" | "passkey";
  locale: string;
  acceptedAt: string;
}

// The versions in force, every acceptance for the call centre (newest first), whether the current
// user may accept, and the retention of recordings the call centre has chosen.
export async function getAgreements(db: pg.Pool, session: Session) {
  return withSession(db, session, async (c) => {
    const acceptances = await c.query<Acceptance>(
      `select ${COLUMNS} from agreement_acceptances where organization_id = app.current_org_id() order by accepted_at desc`,
    );
    const can = await c.query<{ ok: boolean }>("select app.can_accept_agreements() as ok");
    const org = await c.query<{ months: number }>(
      "select recording_retention_months as months from organizations where id = app.current_org_id()",
    );
    return {
      current: AGREEMENT_VERSIONS,
      acceptances: acceptances.rows,
      canAccept: can.rows[0]?.ok === true,
      recordingRetentionMonths: org.rows[0]?.months ?? null,
    };
  });
}

// The call centre chooses how long recordings are kept (the data processing agreement, annex A.6).
// It applies to calls recorded from now on; each call keeps the expiry it was recorded with.
export async function setRetention(db: pg.Pool, session: Session, body: Body) {
  const months = body.months;
  if (months !== 3 && months !== 6 && months !== 9 && months !== 12) {
    throw new BadRequest("Lagringstiden må være 3, 6, 9 eller 12 måneder.");
  }
  return withSession(db, session, async (c) => {
    await c.query("select app.set_recording_retention($1)", [months]);
    return { recordingRetentionMonths: months };
  });
}

// Accepts the versions in force. The body names the versions the admin read, confirms the
// authority to sign, and gives the language the texts were shown in.
export async function acceptAgreements(db: pg.Pool, session: Session, body: Body) {
  if (body.termsVersion !== AGREEMENT_VERSIONS.terms || body.dpaVersion !== AGREEMENT_VERSIONS.dpa) {
    throw new AgreementsChanged();
  }
  if (body.authorised !== true) {
    throw new BadRequest("Bekreft at du har fullmakt til å inngå avtalen på vegne av callsenteret.");
  }
  // BankID or a passkey: the permission is held only in such a session.
  if (session.provider !== "bankid" && session.provider !== "passkey") throw new CannotAccept();
  const method = session.provider;
  const locale = isLocale(body.locale) ? body.locale : "nb";
  return withSession(db, session, async (c) => {
    const can = await c.query<{ ok: boolean }>("select app.can_accept_agreements() as ok");
    if (can.rows[0]?.ok !== true) throw new CannotAccept();
    const accepted = await c.query<{ id: string }>("select app.accept_agreements($1, $2, $3, $4) as id", [
      AGREEMENT_VERSIONS.terms,
      AGREEMENT_VERSIONS.dpa,
      locale,
      method,
    ]);
    const { rows } = await c.query<Acceptance>(`select ${COLUMNS} from agreement_acceptances where id = $1`, [accepted.rows[0]!.id]);
    return rows[0]!;
  });
}
