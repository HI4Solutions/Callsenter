import { AGREEMENT_VERSIONS, type Locale } from "@veriqall/shared";
import { LEGAL_PATHS } from "@/lib/site";

// The legal documents on the site (docs/gdpr/README.md). Norwegian is the source and prevails; the
// other languages are translations with the same structure (legal.test.ts). Each text is
// Markdown (src/legal/markdown.ts) with {{tokens}} for the company's details (src/lib/company.ts).
//
// "updated" is the version: change it whenever the content changes, in every language at once.
// For the terms and the data processing agreement it is the version call centres accept
// (AGREEMENT_VERSIONS in packages/shared): a new one asks every call centre to accept again.
// "draft" shows a notice that the text is not yet reviewed by a lawyer.
export const LEGAL_DOCUMENTS = {
  privacy: { path: LEGAL_PATHS.privacy, updated: "2026-12-26", draft: true },
  terms: { path: LEGAL_PATHS.terms, updated: AGREEMENT_VERSIONS.terms, draft: true },
  dpa: { path: LEGAL_PATHS.dpa, updated: AGREEMENT_VERSIONS.dpa, draft: true },
} as const satisfies Record<keyof typeof LEGAL_PATHS, { path: string; updated: string; draft: boolean }>;

export type LegalDocumentKey = keyof typeof LEGAL_DOCUMENTS;

export const LEGAL_DOCUMENT_KEYS = Object.keys(LEGAL_DOCUMENTS) as LegalDocumentKey[];

export interface LegalText {
  // The page's heading and title.
  title: string;
  // For search results and link previews: one or two sentences, at most 160 characters.
  description: string;
  // The document itself, without the title.
  body: string;
}

type Loader = () => Promise<{ default: LegalText }>;

// One module per document and language, loaded only on the page that shows it, so the long texts
// never travel with the rest of the site's messages.
const LOADERS: Record<LegalDocumentKey, Record<Locale, Loader>> = {
  privacy: {
    nb: () => import("./content/nb/privacy"),
    en: () => import("./content/en/privacy"),
    sv: () => import("./content/sv/privacy"),
    da: () => import("./content/da/privacy"),
    de: () => import("./content/de/privacy"),
  },
  terms: {
    nb: () => import("./content/nb/terms"),
    en: () => import("./content/en/terms"),
    sv: () => import("./content/sv/terms"),
    da: () => import("./content/da/terms"),
    de: () => import("./content/de/terms"),
  },
  dpa: {
    nb: () => import("./content/nb/dpa"),
    en: () => import("./content/en/dpa"),
    sv: () => import("./content/sv/dpa"),
    da: () => import("./content/da/dpa"),
    de: () => import("./content/de/dpa"),
  },
};

export async function loadLegalText(key: LegalDocumentKey, locale: Locale): Promise<LegalText> {
  return (await LOADERS[key][locale]()).default;
}
