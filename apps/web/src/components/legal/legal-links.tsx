import Link from "next/link";
import { useTranslations } from "next-intl";
import { LEGAL_PATHS } from "@/lib/site";

// Links to the privacy policy, the terms and the data processing agreement, for the footer of the
// public pages. Works in server and client components alike, and does not load the documents.
export function LegalLinks({ className = "" }: { className?: string }) {
  const t = useTranslations("legal.links");
  return (
    <nav aria-label={t("label")} className={`flex flex-wrap items-center gap-x-4 ${className}`}>
      <Link href={LEGAL_PATHS.privacy} className="inline-flex min-h-11 items-center hover:text-fg hover:underline">
        {t("privacy")}
      </Link>
      <Link href={LEGAL_PATHS.terms} className="inline-flex min-h-11 items-center hover:text-fg hover:underline">
        {t("terms")}
      </Link>
      <Link href={LEGAL_PATHS.dpa} className="inline-flex min-h-11 items-center hover:text-fg hover:underline">
        {t("dpa")}
      </Link>
    </nav>
  );
}
