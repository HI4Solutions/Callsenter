import { LegalPage } from "@/components/legal/legal-page";
import { legalMetadata } from "@/legal/metadata";

export const generateMetadata = () => legalMetadata("terms");

// The terms of service (src/legal/documents.ts, docs/gdpr/README.md).
export default function TermsPage() {
  return <LegalPage document="terms" />;
}
