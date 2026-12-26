import type { Locale } from "@veriqall/shared";
import { COMPANY, formatOrgNumber } from "@/lib/company";
import { type LegalDocumentKey, loadLegalText } from "./documents";
import { type Block, fillTokens, parseLegalMarkdown, plainText } from "./markdown";

// What is missing (src/lib/company.ts) shows as a placeholder in the reader's language.
export interface Placeholders {
  orgNumber: string;
  address: string;
  email: string;
}

// The {{tokens}} the documents may use.
export function tokenValues(missing: Placeholders): Record<string, string> {
  return {
    company: COMPANY.name,
    orgNumber: COMPANY.orgNumber ? formatOrgNumber(COMPANY.orgNumber) : missing.orgNumber,
    address: COMPANY.address ?? missing.address,
    email: COMPANY.email ? `[${COMPANY.email}](mailto:${COMPANY.email})` : missing.email,
  };
}

export interface LegalDocument {
  title: string;
  description: string;
  blocks: Block[];
  // The numbered sections, for the table of contents.
  contents: { id: string; text: string }[];
}

export async function loadLegalDocument(key: LegalDocumentKey, locale: Locale, missing: Placeholders): Promise<LegalDocument> {
  const text = await loadLegalText(key, locale);
  const blocks = parseLegalMarkdown(fillTokens(text.body, tokenValues(missing)));
  const contents = blocks.flatMap((block) => (block.type === "heading" && block.level === 2 && block.id ? [{ id: block.id, text: plainText(block.text) }] : []));
  return { title: text.title, description: text.description, blocks, contents };
}
