import { NextIntlClientProvider } from "next-intl";

// All of the app's texts for the browser. The root layout sends only the namespaces the public
// pages use (PUBLIC_NAMESPACES in src/i18n/messages.ts), so the front page and the legal pages do
// not carry the whole app; every other part of the app gets everything from its layout with this
// (src/i18n/public-messages.test.ts checks both).
export function AppMessages({ children }: { children: React.ReactNode }) {
  return <NextIntlClientProvider>{children}</NextIntlClientProvider>;
}
