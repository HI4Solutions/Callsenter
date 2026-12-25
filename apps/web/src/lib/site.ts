// The public web site (docs/plan.md, section 20).
export const PRODUCTION_SITE_URL = "https://veriqall.no";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? PRODUCTION_SITE_URL).replace(/\/$/, "");

// The landing page is published at / when this is "1" (set per environment in
// infra/amplify-web.yml). Until then / sends visitors to login, and superadmins preview the page
// at /forhandsvisning/landingsside.
export const LANDING_PUBLISHED = process.env.NEXT_PUBLIC_LANDING_PUBLISHED === "1";

// Search engines may index the published front page, but only at the production address. In
// staging the page is published to be shown to people, and the whole site stays out of search
// results: robots.txt, the sitemap, the page's metadata and X-Robots-Tag (next.config.ts).
export const SEARCH_INDEXING = searchIndexing(LANDING_PUBLISHED, SITE_URL);

export function searchIndexing(landingPublished: boolean, siteUrl: string): boolean {
  return landingPublished && siteUrl === PRODUCTION_SITE_URL;
}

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
