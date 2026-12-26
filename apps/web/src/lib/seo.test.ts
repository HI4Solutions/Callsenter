import { readFileSync } from "node:fs";
import path from "node:path";
import { LOCALE_CODES } from "@veriqall/shared";
import { describe, expect, it } from "vitest";
import { FAQ_ITEMS, FEATURES } from "@/components/landing/landing-content";
import type { Messages } from "@/i18n/types";
import { LEGAL_DOCUMENT_KEYS, LEGAL_DOCUMENTS, type LegalDocumentKey, type LegalText, loadLegalText } from "@/legal/documents";
import { COMPANY } from "./company";
import { buildLlmsTxt } from "./llms-txt";
import { SITE_URL } from "./site";
import { jsonLdHtml, legalPageGraph, ORGANIZATION_ID, organizationNode, WEBSITE_ID } from "./structured-data";

function landing(locale: string): Messages["landing"] {
  return JSON.parse(readFileSync(path.join(import.meta.dirname, "../../messages", locale, "landing.json"), "utf8"));
}

async function documents(locale: (typeof LOCALE_CODES)[number]): Promise<Record<LegalDocumentKey, LegalText>> {
  return Object.fromEntries(await Promise.all(LEGAL_DOCUMENT_KEYS.map(async (key) => [key, await loadLegalText(key, locale)] as const))) as Record<
    LegalDocumentKey,
    LegalText
  >;
}

describe("the front page in search results", () => {
  it.each(LOCALE_CODES)("has a title and a description that fit (%s)", (locale) => {
    const { meta } = landing(locale);
    expect(`VeriQall – ${meta.title}`.length).toBeLessThanOrEqual(60);
    expect(meta.description.length).toBeLessThanOrEqual(160);
  });
});

describe("llms.txt", () => {
  it.each(LOCALE_CODES)("describes VeriQall from the front page's texts (%s)", async (locale) => {
    const messages = landing(locale);
    const text = buildLlmsTxt({ locale, landing: messages, documents: await documents(locale) });
    const lines = text.split("\n");
    expect(lines[0]).toBe("# VeriQall");
    expect(lines[2]).toBe(`> ${messages.meta.description}`);
    expect(text.endsWith("\n")).toBe(true);
    for (const n of FEATURES) expect(text).toContain(`- ${messages.features[`f${n}Title`]}: ${messages.features[`f${n}`]}`);
    for (const n of FAQ_ITEMS) expect(text).toContain(`### ${messages.faq[`q${n}`]}\n\n${messages.faq[`a${n}`]}\n`);
    // Plain text: no placeholders, tags or keys left from the messages.
    expect(text).not.toMatch(/[{}]|<\/?[a-z]|landing\./);
  });

  it("links to the front page, the contact form and every legal document", async () => {
    const text = buildLlmsTxt({ locale: "nb", landing: landing("nb"), documents: await documents("nb") });
    const links = [...text.matchAll(/^- \[[^\]]+\]\(([^)]+)\): \S/gm)].map((m) => m[1]);
    expect(links).toEqual([`${SITE_URL}/`, `${SITE_URL}/#kontakt`, ...LEGAL_DOCUMENT_KEYS.map((key) => `${SITE_URL}${LEGAL_DOCUMENTS[key].path}`)]);
  });
});

describe("structured data", () => {
  it("cannot end the script element it is in", () => {
    const html = jsonLdHtml([{ "@type": "Thing", name: "</script><script>alert(1)</script> & \u2028" }]);
    expect(html).not.toMatch(/[<>&\u2028\u2029]/);
    expect(JSON.parse(html)["@graph"][0].name).toBe("</script><script>alert(1)</script> & \u2028");
  });

  it("states only what src/lib/company.ts knows about the company", () => {
    const organization = organizationNode();
    expect(organization).toMatchObject({ "@id": ORGANIZATION_ID, name: COMPANY.name, legalName: COMPANY.name, address: { addressCountry: "NO" } });
    expect("taxID" in organization).toBe(COMPANY.orgNumber !== null);
    expect("streetAddress" in organization.address).toBe(COMPANY.address !== null);
  });

  it("describes a legal document as a page under the front page", () => {
    const [organization, website, page, breadcrumb] = legalPageGraph({
      path: LEGAL_DOCUMENTS.privacy.path,
      title: "Personvernerklæring",
      description: "Slik behandles personopplysninger.",
      updated: LEGAL_DOCUMENTS.privacy.updated,
      language: "nb-NO",
    }) as [Record<string, unknown>, Record<string, unknown>, Record<string, unknown>, Record<string, unknown>];
    const url = `${SITE_URL}${LEGAL_DOCUMENTS.privacy.path}`;
    expect(organization["@id"]).toBe(ORGANIZATION_ID);
    expect(website["@id"]).toBe(WEBSITE_ID);
    expect(page).toMatchObject({ "@type": "WebPage", url, name: "Personvernerklæring", inLanguage: "nb-NO", dateModified: LEGAL_DOCUMENTS.privacy.updated });
    expect(page.isPartOf).toEqual({ "@id": WEBSITE_ID });
    expect(breadcrumb).toMatchObject({
      "@type": "BreadcrumbList",
      itemListElement: [
        { position: 1, item: `${SITE_URL}/` },
        { position: 2, name: "Personvernerklæring", item: url },
      ],
    });
  });
});
