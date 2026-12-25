import type { MetadataRoute } from "next";
import { SEARCH_INDEXING, SITE_URL } from "@/lib/site";

// Only the front page is public, and only in production (docs/plan.md, section 20).
export default function sitemap(): MetadataRoute.Sitemap {
  if (!SEARCH_INDEXING) return [];
  return [{ url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 }];
}
