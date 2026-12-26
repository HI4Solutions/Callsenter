import { LOCALES } from "@veriqall/shared";
import Link from "next/link";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { JsonLd } from "@/components/json-ld";
import { LanguagePicker } from "@/components/language-picker";
import { LegalBlocks } from "@/components/legal/legal-blocks";
import { PrintButton } from "@/components/legal/print-button";
import { LEGAL_DOCUMENT_KEYS, LEGAL_DOCUMENTS, type LegalDocumentKey } from "@/legal/documents";
import { loadLegalDocument } from "@/legal/render";
import { legalPageGraph } from "@/lib/structured-data";

// A legal document on the site (docs/gdpr/README.md): the date it was last changed, a notice while
// it is a draft, a note on translations (Norwegian prevails), the table of contents, the text,
// and links to the other documents. Open to everyone, signed in or not.
export async function LegalPage({ document: key }: { document: LegalDocumentKey }) {
  const locale = await getLocale();
  const t = await getTranslations("legal");
  const format = await getFormatter();
  const { path, updated, draft } = LEGAL_DOCUMENTS[key];
  const doc = await loadLegalDocument(key, locale, {
    orgNumber: t("missing.orgNumber"),
    address: t("missing.address"),
    email: t("missing.email"),
  });
  // Noon UTC, so the date is the same in every time zone.
  const date = format.dateTime(new Date(`${updated}T12:00:00Z`), { dateStyle: "long" });

  return (
    <article className="mx-auto max-w-3xl leading-relaxed">
      <JsonLd graph={legalPageGraph({ path, title: doc.title, description: doc.description, updated, language: LOCALES[locale].tag })} />
      <header>
        <h1 className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">{doc.title}</h1>
        <p className="mt-3 text-sm text-muted">
          <time dateTime={updated}>{t("updated", { date })}</time>
        </p>
        {draft && (
          <div role="note" className="mt-6 rounded-lg border border-line bg-surface p-4">
            <p className="font-semibold">{t("draft.title")}</p>
            <p className="mt-1 text-sm text-muted">{t("draft.body")}</p>
          </div>
        )}
        {locale !== "nb" && <p className="mt-4 text-sm text-muted">{t("translation")}</p>}
      </header>

      {doc.contents.length > 0 && (
        <nav aria-labelledby="legal-contents" className="mt-8 rounded-lg border border-line bg-surface p-4 sm:p-5 print:hidden">
          <p id="legal-contents" className="font-semibold">
            {t("contents")}
          </p>
          <ol className="mt-2 grid gap-x-6 text-sm sm:grid-cols-2">
            {doc.contents.map((entry) => (
              <li key={entry.id}>
                <a href={`#${entry.id}`} className="inline-flex min-h-9 items-center hover:underline">
                  {entry.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      <LegalBlocks blocks={doc.blocks} />

      <footer className="mt-16 flex flex-col gap-4 border-t border-line pt-6 print:hidden">
        <div>
          <p className="text-sm font-semibold">{t("related")}</p>
          <ul className="flex flex-wrap gap-x-5">
            {LEGAL_DOCUMENT_KEYS.filter((other) => other !== key).map((other) => (
              <li key={other}>
                <Link href={LEGAL_DOCUMENTS[other].path} className="inline-flex min-h-11 items-center font-semibold text-brand hover:underline">
                  {t(`links.${other}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <PrintButton label={t("print")} />
          <LanguagePicker signedIn={false} />
        </div>
      </footer>
    </article>
  );
}
