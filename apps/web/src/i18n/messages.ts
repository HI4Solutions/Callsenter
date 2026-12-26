// The pages' texts, one file per namespace and language in apps/web/messages/<locale>/. Norwegian
// is the source: a text is written in nb first, and every language must have the same keys and
// the same {placeholders} (src/i18n/messages.test.ts). A new namespace is added here.
import type { Locale } from "@veriqall/shared";

export const NAMESPACES = ["common", "shell", "login", "account", "confirm", "languages", "domain", "org", "threads", "calls", "work", "sales", "customers", "products", "complaints", "economy", "dashboard", "admin", "landing", "legal"] as const;

export type Namespace = (typeof NAMESPACES)[number];

// The namespaces the public pages (the front page, the legal documents, the error pages and the
// header) use in the browser. The root layout sends only these, so those pages do not carry the
// whole app's texts; every other part of the app gets them all from its layout (AppMessages in
// src/components/app-messages.tsx). src/i18n/public-messages.test.ts finds what the public pages
// use and fails if a namespace is missing here.
export const PUBLIC_NAMESPACES = ["common", "shell", "domain", "landing", "legal"] as const satisfies readonly Namespace[];

export function publicMessages<T extends Partial<Record<Namespace, unknown>>>(messages: T): Partial<T> {
  return Object.fromEntries(PUBLIC_NAMESPACES.map((ns) => [ns, messages[ns]])) as Partial<T>;
}

export async function loadMessages(
  locale: Locale,
): Promise<Record<Namespace, Record<string, unknown>>> {
  const entries = await Promise.all(
    NAMESPACES.map(
      async (ns) =>
        [
          ns,
          (await import(`../../messages/${locale}/${ns}.json`)).default,
        ] as const,
    ),
  );
  return Object.fromEntries(entries) as Record<
    Namespace,
    Record<string, unknown>
  >;
}
