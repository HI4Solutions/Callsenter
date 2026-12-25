import { afterEach, describe, expect, it, vi } from "vitest";
import { PRODUCTION_SITE_URL, searchIndexing } from "@/lib/site";

// The environment is read when the app is built (infra/amplify-web.yml), so every case loads
// robots.txt, the sitemap and the headers anew with its own environment.
async function site(env: { NEXT_PUBLIC_SITE_URL: string; NEXT_PUBLIC_LANDING_PUBLISHED: string }) {
  vi.resetModules();
  for (const [key, value] of Object.entries(env)) vi.stubEnv(key, value);
  const [{ default: robots }, { default: sitemap }, { default: config }] = await Promise.all([
    import("@/app/robots"),
    import("@/app/sitemap"),
    import("../next.config"),
  ]);
  const rules = await config.headers!();
  const noindex = rules.find((rule) => rule.headers.some((header) => header.key === "X-Robots-Tag"))?.source;
  return { robots: robots(), sitemap: sitemap(), noindex };
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("search engines", () => {
  it("may index only the published landing page at the production address", () => {
    expect(searchIndexing(true, PRODUCTION_SITE_URL)).toBe(true);
    expect(searchIndexing(true, "https://staging.veriqall.no")).toBe(false);
    expect(searchIndexing(false, PRODUCTION_SITE_URL)).toBe(false);
  });

  it("stay out of staging when the landing page is published there", async () => {
    const staging = await site({ NEXT_PUBLIC_SITE_URL: "https://staging.veriqall.no", NEXT_PUBLIC_LANDING_PUBLISHED: "1" });
    expect(staging.robots.rules).toEqual({ userAgent: "*", disallow: "/" });
    expect(staging.robots.sitemap).toBeUndefined();
    expect(staging.sitemap).toEqual([]);
    // X-Robots-Tag on every page, the front page included.
    expect(staging.noindex).toBe("/:path*");
  });

  it("stay out of production until the landing page is published", async () => {
    const production = await site({ NEXT_PUBLIC_SITE_URL: "https://veriqall.no", NEXT_PUBLIC_LANDING_PUBLISHED: "0" });
    expect(production.robots.rules).toEqual({ userAgent: "*", disallow: "/" });
    expect(production.sitemap).toEqual([]);
    expect(production.noindex).toBe("/:path*");
  });

  it("may index the published front page in production, and nothing behind login", async () => {
    const production = await site({ NEXT_PUBLIC_SITE_URL: "https://veriqall.no/", NEXT_PUBLIC_LANDING_PUBLISHED: "1" });
    expect(production.robots.sitemap).toBe("https://veriqall.no/sitemap.xml");
    expect(production.sitemap.map((entry) => entry.url)).toEqual(["https://veriqall.no/"]);
    // X-Robots-Tag on every page but the front page.
    expect(production.noindex).toBe("/:path+");
  });
});
