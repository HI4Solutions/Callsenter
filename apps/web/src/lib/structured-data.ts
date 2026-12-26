import { LOCALE_CODES } from "@veriqall/shared";
import { COMPANY } from "./company";
import { SITE_URL } from "./site";

// Structured data (schema.org as JSON-LD) for search engines and AI assistants: who is behind the
// site, the site itself, and each public page (docs/plan.md, section 20). Every page carries the
// organisation and the site, so each one can be read on its own.

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SHARE_IMAGE = { "@type": "ImageObject", url: `${SITE_URL}/brand/og-image.png`, width: 1200, height: 630 } as const;

// Hi4 Solutions AS, with what src/lib/company.ts knows. Sales questions go through the contact
// form on the front page, in any of the site's languages.
export function organizationNode() {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: COMPANY.name,
    legalName: COMPANY.name,
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/icon-512.png`, width: 512, height: 512 },
    // The one-line address as company.ts has it, once it is filled in.
    address: { "@type": "PostalAddress", addressCountry: "NO", ...(COMPANY.address ? { streetAddress: COMPANY.address } : {}) },
    ...(COMPANY.orgNumber ? { taxID: COMPANY.orgNumber } : {}),
    contactPoint: { "@type": "ContactPoint", contactType: "sales", url: `${SITE_URL}/#kontakt`, availableLanguage: [...LOCALE_CODES] },
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: "VeriQall",
    publisher: { "@id": ORGANIZATION_ID },
    inLanguage: [...LOCALE_CODES],
  };
}

// The graph as it goes inside <script type="application/ld+json">. The texts are ours, but "<" and
// the line separators are escaped all the same, so no text can end the script element early.
export function jsonLdHtml(graph: object[]): string {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph })
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

// A legal document (src/legal/documents.ts): the page in the reader's language, when it last
// changed, and its place under the front page.
export function legalPageGraph(page: { path: string; title: string; description: string; updated: string; language: string }): object[] {
  const url = `${SITE_URL}${page.path}`;
  return [
    organizationNode(),
    websiteNode(),
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      inLanguage: page.language,
      dateModified: page.updated,
      isPartOf: { "@id": WEBSITE_ID },
      publisher: { "@id": ORGANIZATION_ID },
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "VeriQall", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: page.title, item: url },
      ],
    },
  ];
}
