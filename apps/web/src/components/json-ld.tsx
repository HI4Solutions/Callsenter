import { jsonLdHtml } from "@/lib/structured-data";

// Structured data for the page (src/lib/structured-data.ts). Works in server and client components.
export function JsonLd({ graph }: { graph: object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(graph) }} />;
}
