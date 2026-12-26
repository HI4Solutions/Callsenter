import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { PUBLIC_NAMESPACES } from "./messages";

// The root layout sends the browser only PUBLIC_NAMESPACES; the parts of the app that need more
// have a layout with AppMessages (src/components/app-messages.tsx). These tests follow each page's
// imports to the texts it uses, so a public page cannot start using a namespace it does not get.
const SRC = path.join(import.meta.dirname, "..");
const APP = path.join(SRC, "app");
const ROUTE_FILE = /^(page|layout|not-found|error|global-error|loading|template|default)(\.dev)?\.tsx$/;
const IMPORT = /(?:from\s+|import\s*\(\s*|import\s+)["']([^"']+)["']/g;
const NAMESPACE = /(?:useTranslations|getTranslations)\(\s*(?:\{[^}]*?namespace:\s*)?(?:["'`]([^"'`]*)["'`])?/g;

// The route files outside every layout below the root that has AppMessages.
function publicRouteFiles(dir = APP, covered = false, out: string[] = []): string[] {
  const entries = readdirSync(dir, { withFileTypes: true });
  const layout = entries.find((e) => e.isFile() && /^layout(\.dev)?\.tsx$/.test(e.name));
  const here = covered || (dir !== APP && layout !== undefined && readFileSync(path.join(dir, layout.name), "utf8").includes("<AppMessages>"));
  for (const entry of entries) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) publicRouteFiles(file, here, out);
    else if (!here && ROUTE_FILE.test(entry.name)) out.push(file);
  }
  return out;
}

function resolve(from: string, spec: string): string | undefined {
  const base = spec.startsWith("@/") ? path.join(SRC, spec.slice(2)) : spec.startsWith(".") ? path.resolve(path.dirname(from), spec) : undefined;
  if (!base) return undefined;
  return [`${base}.tsx`, `${base}.ts`, base, path.join(base, "index.tsx"), path.join(base, "index.ts")].find(
    (file) => /\.tsx?$/.test(file) && existsSync(file) && statSync(file).isFile(),
  );
}

// Each namespace the files and everything they import use, with the first file that uses it.
function namespacesUsed(entries: string[]): Map<string, string> {
  const used = new Map<string, string>();
  const seen = new Set<string>();
  const queue = [...entries];
  for (let file = queue.pop(); file !== undefined; file = queue.pop()) {
    if (seen.has(file)) continue;
    seen.add(file);
    const source = readFileSync(file, "utf8");
    for (const [, spec] of source.matchAll(IMPORT)) {
      const next = spec === undefined ? undefined : resolve(file, spec);
      if (next) queue.push(next);
    }
    for (const [, namespace] of source.matchAll(NAMESPACE)) {
      const root = namespace === undefined ? "(every namespace)" : (namespace.split(".")[0] ?? namespace);
      if (!used.has(root)) used.set(root, path.relative(SRC, file));
    }
  }
  return used;
}

describe("the texts the browser gets", () => {
  const pages = publicRouteFiles();

  it("finds the public pages", () => {
    const names = pages.map((file) => path.relative(APP, file));
    for (const page of ["layout.tsx", "page.tsx", "not-found.tsx", "error.tsx", "personvern/page.tsx", "vilkar/page.tsx", "databehandleravtale/page.tsx"]) {
      expect(names).toContain(page);
    }
    expect(names).not.toContain("logg-inn/page.tsx");
    expect(names).not.toContain("admin/oversikt/page.tsx");
  });

  it("finds the texts a page uses", () => {
    expect([...namespacesUsed([path.join(APP, "logg-inn/page.tsx")]).keys()]).toContain("login");
  });

  it("gives the public pages exactly the namespaces they use", () => {
    const used = namespacesUsed(pages);
    const missing = [...used].filter(([ns]) => !(PUBLIC_NAMESPACES as readonly string[]).includes(ns)).map(([ns, file]) => `${ns} (${file})`);
    expect(missing, "used on a public page, so add it to PUBLIC_NAMESPACES or give the page a layout with AppMessages").toEqual([]);
    expect([...used.keys()].sort(), "not used on any public page, so remove it from PUBLIC_NAMESPACES").toEqual([...PUBLIC_NAMESPACES].sort());
  });
});
