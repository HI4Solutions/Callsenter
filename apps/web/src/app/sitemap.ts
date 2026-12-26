import type { MetadataRoute } from "next";
import { LEGAL_DOCUMENT_KEYS, LEGAL_DOCUMENTS } from "@/legal/documents";
import { SEARCH_INDEXING, SITE_URL } from "@/lib/site";

// The public pages, and only in production (docs/plan.md, section 20): the front page and the
// legal documents, each with the date it last changed.
export default function sitemap(): MetadataRoute.Sitemap {
  if (!SEARCH_INDEXING) return [];
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    ...LEGAL_DOCUMENT_KEYS.map((key) => ({
      url: `${SITE_URL}${LEGAL_DOCUMENTS[key].path}`,
      lastModified: LEGAL_DOCUMENTS[key].updated,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
