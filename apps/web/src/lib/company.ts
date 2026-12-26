// The company behind VeriQall, as the legal documents (src/legal) and the site present it. What is
// not decided yet is null and shows as a placeholder, such as [organisasjonsnummer], until it is
// filled in here (docs/gdpr/README.md lists what is missing before launch).
export const COMPANY: {
  name: string;
  // Nine digits, as in Enhetsregisteret.
  orgNumber: string | null;
  // One line: street, postcode and town.
  address: string | null;
  // Where questions about privacy, the terms and the data processing agreement go.
  email: string | null;
} = {
  name: "Hi4 Solutions AS",
  orgNumber: null,
  address: null,
  email: null,
};

// 123456789 → 123 456 789, as Norwegian organisation numbers are written.
export function formatOrgNumber(orgNumber: string): string {
  return orgNumber.replace(/^(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3");
}
