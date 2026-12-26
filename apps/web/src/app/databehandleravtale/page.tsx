import { LegalPage } from "@/components/legal/legal-page";
import { legalMetadata } from "@/legal/metadata";

export const generateMetadata = () => legalMetadata("dpa");

// The data processing agreement (src/legal/documents.ts, docs/gdpr/README.md).
export default function DataProcessingAgreementPage() {
  return <LegalPage document="dpa" />;
}
