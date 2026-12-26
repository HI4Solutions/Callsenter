// The agreements a call centre enters into with Hi4 Solutions AS: the terms (/vilkar) and the
// data processing agreement (/databehandleravtale). A version is the date its text last changed in
// substance. The pages show it as their date, and a call centre that has not accepted the versions
// in force is asked to, under Administrasjon → Avtaler (docs/gdpr/README.md). The text of each
// version is in the git history.
export const AGREEMENT_VERSIONS = {
  terms: "2026-12-26",
  dpa: "2026-12-26",
} as const;

export type AgreementKey = keyof typeof AGREEMENT_VERSIONS;

// True when an acceptance covers the versions in force.
export function coversCurrentAgreements(acceptance: { termsVersion: string; dpaVersion: string } | null | undefined): boolean {
  return acceptance?.termsVersion === AGREEMENT_VERSIONS.terms && acceptance.dpaVersion === AGREEMENT_VERSIONS.dpa;
}
