import { LOCALE_CODES, LOCALES } from "@veriqall/shared";
import { useLocale, useTranslations } from "next-intl";
import { JsonLd } from "@/components/json-ld";
import { FAQ_ITEMS, FEATURES } from "@/components/landing/landing-content";
import { SITE_URL } from "@/lib/site";
import { ORGANIZATION_ID, organizationNode, SHARE_IMAGE, WEBSITE_ID, websiteNode } from "@/lib/structured-data";

// Structured data for the front page (schema.org), in the page's language: who publishes the
// site, the site, the page, VeriQall as a product with what it does and who it is for, and the
// questions and answers shown on the page. No prices: they are given on request.
export function LandingJsonLd() {
  const locale = useLocale();
  const tm = useTranslations("landing.meta");
  const th = useTranslations("landing.hero");
  const tf = useTranslations("landing.features");
  const tq = useTranslations("landing.faq");
  const page = `${SITE_URL}/#webpage`;
  const product = `${SITE_URL}/#software`;
  const faq = `${SITE_URL}/#faq`;
  const language = LOCALES[locale].tag;
  return (
    <JsonLd
      graph={[
        organizationNode(),
        websiteNode(),
        {
          "@type": "WebPage",
          "@id": page,
          url: `${SITE_URL}/`,
          name: `VeriQall – ${tm("title")}`,
          description: tm("description"),
          inLanguage: language,
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": product },
          publisher: { "@id": ORGANIZATION_ID },
          primaryImageOfPage: SHARE_IMAGE,
          hasPart: { "@id": faq },
        },
        {
          "@type": "SoftwareApplication",
          "@id": product,
          name: "VeriQall",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          description: tm("description"),
          url: SITE_URL,
          image: SHARE_IMAGE,
          inLanguage: [...LOCALE_CODES],
          audience: { "@type": "BusinessAudience", audienceType: th("eyebrow") },
          featureList: FEATURES.map((n) => `${tf(`f${n}Title`)}: ${tf(`f${n}`)}`),
          provider: { "@id": ORGANIZATION_ID },
        },
        {
          "@type": "FAQPage",
          "@id": faq,
          url: `${SITE_URL}/#sporsmal`,
          name: tq("title"),
          inLanguage: language,
          isPartOf: { "@id": page },
          mainEntity: FAQ_ITEMS.map((n) => ({
            "@type": "Question",
            name: tq(`q${n}`),
            acceptedAnswer: { "@type": "Answer", text: tq(`a${n}`) },
          })),
        },
      ]}
    />
  );
}
