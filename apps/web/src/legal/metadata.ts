import { LOCALES } from "@veriqall/shared";
import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { SEARCH_INDEXING, SITE_URL } from "@/lib/site";
import { LEGAL_DOCUMENTS, type LegalDocumentKey, loadLegalText } from "./documents";

// Metadata for a legal document in the language of the request. Indexed together with the front
// page, that is only at the production address once the landing page is published (src/lib/site.ts).
export async function legalMetadata(key: LegalDocumentKey): Promise<Metadata> {
  const locale = await getLocale();
  const { title, description } = await loadLegalText(key, locale);
  const { path, updated } = LEGAL_DOCUMENTS[key];
  const image = { url: "/brand/og-image.png", width: 1200, height: 630, alt: "VeriQall" };
  return {
    // "Vilkår for VeriQall" stays as it is; the others get " · VeriQall" from the root layout.
    title: title.includes("VeriQall") ? { absolute: title } : title,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: path },
    robots: SEARCH_INDEXING ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      type: "article",
      url: path,
      siteName: "VeriQall",
      title,
      description,
      locale: LOCALES[locale].tag.replace("-", "_"),
      modifiedTime: updated,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
