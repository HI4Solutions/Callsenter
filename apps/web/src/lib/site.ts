// The public web site (docs/plan.md, section 20).
export const PRODUCTION_SITE_URL = "https://veriqall.no";
export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL) || PRODUCTION_SITE_URL;

// The landing page is published at / when this is "1" (set per environment in
// infra/amplify-web.yml). Until then / sends visitors to login, and superadmins preview the page
// at /forhandsvisning/landingsside.
export const LANDING_PUBLISHED = process.env.NEXT_PUBLIC_LANDING_PUBLISHED === "1";

// Search engines may index the published front page, but only at the production address, and only
// when the build was given that address (infra/amplify-web.yml). A build without
// NEXT_PUBLIC_SITE_URL links to production (SITE_URL) but stays out of search results. In staging
// the page is published to be shown to people, and the whole site stays out of search results:
// robots.txt, the sitemap, the page's metadata and X-Robots-Tag (next.config.ts).
export const SEARCH_INDEXING = searchIndexing(LANDING_PUBLISHED, process.env.NEXT_PUBLIC_SITE_URL);

export function searchIndexing(landingPublished: boolean, siteUrl: string | undefined): boolean {
  return landingPublished && normalizeSiteUrl(siteUrl) === PRODUCTION_SITE_URL;
}

function normalizeSiteUrl(url: string | undefined): string | undefined {
  return url?.trim().replace(/\/$/, "");
}

// The legal documents (src/legal/documents.ts). Open to everyone in every environment, and indexed
// together with the front page once it is (next.config.ts, sitemap.ts).
export const LEGAL_PATHS = {
  privacy: "/personvern",
  terms: "/vilkar",
  dpa: "/databehandleravtale",
} as const;

// The app behind login: never for search engines, published or not.
export const PRIVATE_PATHS = [
  "/admin",
  "/administrasjon",
  "/bekreft",
  "/forhandsvisning",
  "/klager",
  "/konto",
  "/kunder",
  "/logg-inn",
  "/oversikt",
  "/produkter",
  "/salg",
  "/samtaler",
];
