"use client";

import { AGREEMENT_VERSIONS, coversCurrentAgreements } from "@veriqall/shared";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Card } from "@/components/admin/card";
import { ErrorMessage, Field, inputClass, primaryButton } from "@/components/admin/field";
import { useAgreementsAccepted, useMe } from "@/components/org/org-shell";
import { formatDate, formatDateTime } from "@/lib/format";
import { orgFetch } from "@/lib/org";
import { LEGAL_PATHS } from "@/lib/site";

interface Acceptance {
  id: string;
  termsVersion: string;
  dpaVersion: string;
  signerName: string;
  organizationName: string;
  orgNumber: string | null;
  method: "bankid" | "passkey";
  locale: string;
  acceptedAt: string;
}

interface Agreements {
  current: { terms: string; dpa: string };
  acceptances: Acceptance[];
  canAccept: boolean;
  recordingRetentionMonths: number | null;
}

const RETENTION_MONTHS = [3, 6, 9, 12] as const;

// What the call centre, as controller, must see to itself (docs/gdpr/README.md).
const GUIDE = ["customers", "employees", "assessment", "access", "requests", "ai", "breach", "telesales"] as const;

const newTab = { target: "_blank", rel: "noopener" } as const;

// A link inside a sentence; the agreements open in a new tab, so the form stays as it was.
function TextLink({ href, newTab: inNewTab = false, children }: { href: string; newTab?: boolean; children: React.ReactNode }) {
  return (
    <Link href={href} {...(inNewTab ? newTab : {})} className="font-semibold text-brand">
      {children}
    </Link>
  );
}

// The terms and the data processing agreement with Hi4, accepted here on the call centre's behalf
// (agreements.manage, BankID or a passkey), the retention of recordings, and a guide to what the
// call centre must do itself.
export default function AgreementsPage() {
  const t = useTranslations("org.agreements");
  const tc = useTranslations("common");
  const [data, setData] = useState<Agreements | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    orgFetch<Agreements>("/agreements")
      .then((d) => !cancelled && setData(d))
      .catch((e: Error) => !cancelled && setError(e.message));
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="flex flex-col gap-8">
      <div>
        <h2 className="text-2xl font-bold">{t("title")}</h2>
        <p className="mt-1 max-w-prose text-muted">{t("intro")}</p>
      </div>
      <ErrorMessage message={error} />
      {!data
        ? !error && <p className="text-muted">{tc("loading")}</p>
        : (
            <>
              <Documents
                data={data}
                onAccepted={(a) => setData({ ...data, acceptances: [a, ...data.acceptances.filter((x) => x.id !== a.id)] })}
              />
              {data.recordingRetentionMonths !== null && (
                <Retention months={data.recordingRetentionMonths} onSaved={(m) => setData({ ...data, recordingRetentionMonths: m })} />
              )}
              {data.acceptances.length > 0 && <History acceptances={data.acceptances} />}
            </>
          )}
      <Guide />
    </section>
  );
}

function Documents({ data, onAccepted }: { data: Agreements; onAccepted: (a: Acceptance) => void }) {
  const t = useTranslations("org.agreements");
  const latest = data.acceptances[0];
  const current = coversCurrentAgreements(latest);
  return (
    <Card title={t("documentsTitle")}>
      <ul className="flex flex-col gap-2">
        <li>
          <Link href={LEGAL_PATHS.terms} {...newTab} className="font-semibold text-brand">
            {t("terms")}
          </Link>
          <span className="text-muted"> · {t("version", { date: formatDate(AGREEMENT_VERSIONS.terms) })}</span>
        </li>
        <li>
          <Link href={LEGAL_PATHS.dpa} {...newTab} className="font-semibold text-brand">
            {t("dpa")}
          </Link>
          <span className="text-muted"> · {t("version", { date: formatDate(AGREEMENT_VERSIONS.dpa) })}</span>
        </li>
      </ul>
      <p className="mt-4 font-medium" role="status">
        {latest && current
          ? t("accepted", { name: latest.signerName, date: formatDateTime(latest.acceptedAt), method: t(`methods.${latest.method}`) })
          : latest
            ? t("outdated", { date: formatDate(latest.acceptedAt) })
            : t("missing")}
      </p>
      {!current && (data.canAccept ? <AcceptForm onAccepted={onAccepted} /> : <p className="mt-2 text-muted">{t("adminsOnly")}</p>)}
    </Card>
  );
}

function AcceptForm({ onAccepted }: { onAccepted: (a: Acceptance) => void }) {
  const t = useTranslations("org.agreements");
  const tl = useTranslations("legal");
  const locale = useLocale();
  const me = useMe();
  const markAccepted = useAgreementsAccepted();
  const organization = me?.organizations.find((o) => o.id === me.activeOrganizationId)?.name ?? "";
  const method = t(`methods.${me?.provider === "passkey" ? "passkey" : "bankid"}`);
  const [read, setRead] = useState(false);
  const [authorised, setAuthorised] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const accepted = await orgFetch<Acceptance>("/agreements", {
        method: "POST",
        body: { termsVersion: AGREEMENT_VERSIONS.terms, dpaVersion: AGREEMENT_VERSIONS.dpa, authorised, locale },
      });
      markAccepted();
      onAccepted(accepted);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-6 flex flex-col gap-4 border-t border-line pt-6">
      <h3 className="text-lg font-bold">{t("acceptTitle")}</h3>
      {locale !== "nb" && <p className="text-sm text-muted">{tl("translation")}</p>}
      <label className="flex items-start gap-3">
        <input type="checkbox" className="mt-1 size-5 shrink-0" checked={read} onChange={(e) => setRead(e.target.checked)} />
        <span>
          {t.rich("readConfirm", {
            organization,
            terms: (chunks) => (
              <TextLink href={LEGAL_PATHS.terms} newTab>
                {chunks}
              </TextLink>
            ),
            dpa: (chunks) => (
              <TextLink href={LEGAL_PATHS.dpa} newTab>
                {chunks}
              </TextLink>
            ),
          })}
        </span>
      </label>
      <label className="flex items-start gap-3">
        <input type="checkbox" className="mt-1 size-5 shrink-0" checked={authorised} onChange={(e) => setAuthorised(e.target.checked)} />
        <span>{t("authorisedConfirm", { organization })}</span>
      </label>
      <p className="text-sm text-muted">{t("record", { method })}</p>
      <ErrorMessage message={error} />
      <div>
        <button type="submit" className={primaryButton} disabled={!read || !authorised || saving}>
          {saving ? t("accepting") : t("acceptButton")}
        </button>
      </div>
    </form>
  );
}

function Retention({ months, onSaved }: { months: number; onSaved: (months: number) => void }) {
  const t = useTranslations("org.agreements");
  const [value, setValue] = useState(months);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    setSaved(null);
    try {
      const result = await orgFetch<{ recordingRetentionMonths: number }>("/retention", { method: "PUT", body: { months: value } });
      onSaved(result.recordingRetentionMonths);
      setSaved(result.recordingRetentionMonths);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card title={t("retentionTitle")}>
      <p className="max-w-prose text-muted">{t("retentionIntro")}</p>
      <form onSubmit={save} className="mt-4 flex flex-col gap-4">
        <Field label={t("retentionLabel")} hint={t("retentionNote")}>
          <select className={`${inputClass} w-full sm:max-w-xs`} value={value} onChange={(e) => setValue(Number(e.target.value))}>
            {RETENTION_MONTHS.map((m) => (
              <option key={m} value={m}>
                {t("retentionMonths", { count: m })}
              </option>
            ))}
          </select>
        </Field>
        <ErrorMessage message={error} />
        {saved !== null && (
          <p role="status" className="font-medium">
            {t("retentionSaved", { count: saved })}
          </p>
        )}
        <div>
          <button type="submit" className={primaryButton} disabled={saving || value === months}>
            {saving ? t("retentionSaving") : t("retentionSave")}
          </button>
        </div>
      </form>
    </Card>
  );
}

function History({ acceptances }: { acceptances: Acceptance[] }) {
  const t = useTranslations("org.agreements");
  return (
    <Card title={t("historyTitle")}>
      <ul className="divide-y divide-line">
        {acceptances.map((a) => (
          <li key={a.id} className="py-3 first:pt-0 last:pb-0">
            <p className="font-semibold">
              {t("historyVersions", { terms: formatDate(a.termsVersion), dpa: formatDate(a.dpaVersion) })}
            </p>
            <p className="text-sm text-muted">
              {t("historyBy", { name: a.signerName, date: formatDateTime(a.acceptedAt), method: t(`methods.${a.method}`) })}
            </p>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function Guide() {
  const t = useTranslations("org.agreements");
  return (
    <section aria-labelledby="agreements-guide">
      <h2 id="agreements-guide" className="text-2xl font-bold">
        {t("guideTitle")}
      </h2>
      <p className="mt-1 max-w-prose text-muted">{t("guideIntro")}</p>
      <ol className="mt-6 grid gap-4 sm:grid-cols-2">
        {GUIDE.map((key, i) => (
          <li key={key} className="rounded-xl border border-line bg-surface p-4 sm:p-5">
            <h3 className="font-bold">
              <span className="text-muted">{i + 1}. </span>
              {t(`guide.${key}.title`)}
            </h3>
            <p className="mt-2 text-sm leading-relaxed">
              {t.rich(`guide.${key}.body`, {
                messages: (chunks) => <TextLink href="/administrasjon/meldinger">{chunks}</TextLink>,
                users: (chunks) => <TextLink href="/administrasjon/brukere">{chunks}</TextLink>,
              })}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
