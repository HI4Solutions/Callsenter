import { modifyRouteRegex } from "next/dist/lib/redirect-status";
import { getPathMatch } from "next/dist/shared/lib/router/utils/path-match";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PRODUCTION_SITE_URL, searchIndexing } from "@/lib/site";

// The environment is read when the app is built (infra/amplify-web.yml), so every case loads
// robots.txt, the sitemap and the headers anew with its own environment.
async function site(env: { NEXT_PUBLIC_SITE_URL?: string; NEXT_PUBLIC_LANDING_PUBLISHED: string }) {
  vi.resetModules();
  // An address left out is removed, so the case does not depend on the shell it runs in.
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", env.NEXT_PUBLIC_SITE_URL);
  vi.stubEnv("NEXT_PUBLIC_LANDING_PUBLISHED", env.NEXT_PUBLIC_LANDING_PUBLISHED);
  const [{ default: robots }, { default: sitemap }, { default: config }] = await Promise.all([
    import("@/app/robots"),
    import("@/app/sitemap"),
    import("../next.config"),
  ]);
  const rules = await config.headers!();
  const noindex = rules.find((rule) => rule.headers.some((header) => header.key === "X-Robots-Tag"))?.source;
  // Matched the way Next matches header rules (buildCustomRoute in next/dist/server/lib/router-utils/filesystem.js).
  const match = noindex
    ? getPathMatch(noindex, { strict: true, removeUnnamedParams: true, regexModifier: (regex) => modifyRouteRegex(regex) })
    : () => false;
  const hidden = (path: string) => match(path) !== false;
  return { robots: robots(), sitemap: sitemap(), noindex, hidden };
}

const PUBLIC = ["/", "/personvern", "/vilkar", "/databehandleravtale"];
const BEHIND_LOGIN = ["/admin", "/admin/okonomi", "/logg-inn", "/bekreft/abc", "/personvern/x", "/vilkarx", "/landingsside"];

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("search engines", () => {
  it("may index only the published landing page at the production address", () => {
    expect(searchIndexing(true, PRODUCTION_SITE_URL)).toBe(true);
    expect(searchIndexing(true, "https://veriqall.no/")).toBe(true);
    expect(searchIndexing(true, "https://staging.veriqall.no")).toBe(false);
    expect(searchIndexing(false, PRODUCTION_SITE_URL)).toBe(false);
    // No address in the build: the links fall back to production, but indexing never does.
    expect(searchIndexing(true, undefined)).toBe(false);
    expect(searchIndexing(true, "")).toBe(false);
  });

  it("stay out when the build was not given the site address", async () => {
    const build = await site({ NEXT_PUBLIC_LANDING_PUBLISHED: "1" });
    expect(build.robots.rules).toEqual({ userAgent: "*", disallow: "/" });
    expect(build.robots.sitemap).toBeUndefined();
    expect(build.sitemap).toEqual([]);
    expect(build.noindex).toBe("/:path*");
  });

  it("stay out of staging when the landing page is published there", async () => {
    const staging = await site({ NEXT_PUBLIC_SITE_URL: "https://staging.veriqall.no", NEXT_PUBLIC_LANDING_PUBLISHED: "1" });
    expect(staging.robots.rules).toEqual({ userAgent: "*", disallow: "/" });
    expect(staging.robots.sitemap).toBeUndefined();
    expect(staging.sitemap).toEqual([]);
    // X-Robots-Tag on every page, the front page and the legal documents included.
    expect(staging.noindex).toBe("/:path*");
    for (const path of [...PUBLIC, ...BEHIND_LOGIN]) expect(staging.hidden(path), path).toBe(true);
  });

  it("stay out of production until the landing page is published", async () => {
    const production = await site({ NEXT_PUBLIC_SITE_URL: "https://veriqall.no", NEXT_PUBLIC_LANDING_PUBLISHED: "0" });
    expect(production.robots.rules).toEqual({ userAgent: "*", disallow: "/" });
    expect(production.sitemap).toEqual([]);
    expect(production.noindex).toBe("/:path*");
  });

  it("may index the published front page and the legal documents in production, and nothing behind login", async () => {
    const production = await site({ NEXT_PUBLIC_SITE_URL: "https://veriqall.no/", NEXT_PUBLIC_LANDING_PUBLISHED: "1" });
    expect(production.robots.sitemap).toBe("https://veriqall.no/sitemap.xml");
    expect(production.sitemap.map((entry) => entry.url)).toEqual([
      "https://veriqall.no/",
      "https://veriqall.no/personvern",
      "https://veriqall.no/vilkar",
      "https://veriqall.no/databehandleravtale",
    ]);
    // X-Robots-Tag on every page but the front page and the legal documents.
    for (const path of PUBLIC) expect(production.hidden(path), path).toBe(false);
    for (const path of BEHIND_LOGIN) expect(production.hidden(path), path).toBe(true);
  });
});
