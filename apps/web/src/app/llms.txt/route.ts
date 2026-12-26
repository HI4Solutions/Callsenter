import { LEGAL_DOCUMENT_KEYS, type LegalDocumentKey, type LegalText, loadLegalText } from "@/legal/documents";
import { buildLlmsTxt } from "@/lib/llms-txt";
import { LANDING_PUBLISHED } from "@/lib/site";
import landing from "../../../messages/nb/landing.json";

// /llms.txt for AI assistants (src/lib/llms-txt.ts), in Norwegian, the site's source language. It
// exists only once the landing page is published, like the page it describes. Search engines may
// fetch it but not list it in results (the X-Robots-Tag header in next.config.ts).
async function build(): Promise<string> {
  const documents = Object.fromEntries(
    await Promise.all(LEGAL_DOCUMENT_KEYS.map(async (key) => [key, await loadLegalText(key, "nb")] as const)),
  ) as Record<LegalDocumentKey, LegalText>;
  return buildLlmsTxt({ locale: "nb", landing, documents });
}

// The text only changes with a deploy.
let text: string | undefined;

export async function GET(): Promise<Response> {
  if (!LANDING_PUBLISHED) return new Response("Not found\n", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  text ??= await build();
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
