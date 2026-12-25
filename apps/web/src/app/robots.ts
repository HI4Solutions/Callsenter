import type { MetadataRoute } from "next";
import { PRIVATE_PATHS, SEARCH_INDEXING, SITE_URL } from "@/lib/site";

// Search engines: nothing until the landing page is published at the production address (never in
// staging), then only the front page. The X-Robots-Tag header (next.config.ts) says the same for
// every page behind login.
export default function robots(): MetadataRoute.Robots {
  if (!SEARCH_INDEXING) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: PRIVATE_PATHS.map((p) => `${p}/`).concat(PRIVATE_PATHS) },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
