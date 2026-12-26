import { LegalPage } from "@/components/legal/legal-page";
import { legalMetadata } from "@/legal/metadata";

export const generateMetadata = () => legalMetadata("privacy");

// The privacy policy (src/legal/documents.ts, docs/gdpr/README.md).
export default function PrivacyPage() {
  return <LegalPage document="privacy" />;
}
