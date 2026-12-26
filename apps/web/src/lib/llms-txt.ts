import type { Locale } from "@veriqall/shared";
import { createTranslator } from "next-intl";
import { FAQ_ITEMS, FEATURES, HOW_STEPS, ROLES, TRUST_ITEMS } from "@/components/landing/landing-content";
import type { Messages } from "@/i18n/types";
import { LEGAL_DOCUMENT_KEYS, LEGAL_DOCUMENTS, type LegalDocumentKey } from "@/legal/documents";
import { SITE_URL } from "./site";

// /llms.txt (llmstxt.org): what VeriQall is, as plain text for AI assistants. It is built from the
// front page's texts and the legal documents' titles and descriptions, so it says what the pages
// say and nothing more (docs/plan.md, section 20).
export interface LlmsTxtInput {
  locale: Locale;
  landing: Messages["landing"];
  documents: Record<LegalDocumentKey, { title: string; description: string }>;
}

export function buildLlmsTxt({ locale, landing, documents }: LlmsTxtInput): string {
  const t = createTranslator({ locale, messages: { landing }, namespace: "landing" });
  const section = (title: string, lines: string[], intro?: string) => ["", `## ${title}`, "", ...(intro ? [intro, ""] : []), ...lines];
  const lines = [
    "# VeriQall",
    "",
    `> ${t("meta.description")}`,
    "",
    `${t("hero.eyebrow")}. ${t("hero.lead")}`,
    "",
    t("footer.provider"),
    ...section(t("why.title"), ([1, 2, 3] as const).map((n) => `- ${t(`why.item${n}Title`)}: ${t(`why.item${n}`)}`)),
    ...section(
      t("how.title"),
      HOW_STEPS.map((n) => `${n}. ${t(`how.step${n}Title`)}: ${t(`how.step${n}`)}${n === 4 ? ` ${t("how.step4Note")}` : ""}`),
    ),
    ...section(t("features.title"), FEATURES.map((n) => `- ${t(`features.f${n}Title`)}: ${t(`features.f${n}`)}`), t("features.intro")),
    ...section(t("roles.title"), ROLES.map((n) => `- ${t(`roles.r${n}Title`)}: ${t(`roles.r${n}`)}`)),
    ...section(t("trust.title"), TRUST_ITEMS.map((n) => `- ${t(`trust.t${n}Title`)}: ${t(`trust.t${n}`)}`), t("trust.intro")),
    ...section(t("faq.title"), FAQ_ITEMS.flatMap((n) => [`### ${t(`faq.q${n}`)}`, "", t(`faq.a${n}`), ""]).slice(0, -1)),
    ...section(t("llms.links"), [
      `- [VeriQall – ${t("meta.title")}](${SITE_URL}/): ${t("hero.title")}`,
      `- [${t("contact.title")}](${SITE_URL}/#kontakt): ${t("contact.intro")}`,
      ...LEGAL_DOCUMENT_KEYS.map((key) => `- [${documents[key].title}](${SITE_URL}${LEGAL_DOCUMENTS[key].path}): ${documents[key].description}`),
    ]),
  ];
  return `${lines.join("\n")}\n`;
}
