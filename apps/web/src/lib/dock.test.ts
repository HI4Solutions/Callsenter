import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { DOCK_WIDTH, dockInitScript, type DockWindow, wantsDock } from "./dock";

const css = readFileSync(path.join(import.meta.dirname, "../app/globals.css"), "utf8");
const layout = readFileSync(path.join(import.meta.dirname, "../app/layout.tsx"), "utf8");

const none = { top: 0, right: 0, bottom: 0, left: 0 };
const win = (over: Partial<DockWindow>): DockWindow => ({ standalone: true, width: 466, height: 678, insets: none, ...over });

// Window sizes in CSS pixels. iPhone Duo from WebKit's figures for Safari 27.1 and Apple's specs
// (outer display 466 × 678 points, of which Safari leaves 382 for the page).
const CASES: [string, DockWindow, boolean][] = [
  ["outer display, the column in the page (viewport-fit=cover)", win({ insets: { top: 0, right: 84, bottom: 20, left: 0 } }), true],
  ["outer display, a wider column", win({ insets: { top: 0, right: 96, bottom: 20, left: 0 } }), true],
  ["outer display, the whole window without insets", win({}), true],
  ["outer display, below a status band at the top", win({ height: 618, insets: { ...none, top: 60 } }), true],
  ["outer display in Safari", win({ standalone: false, width: 382, height: 618 }), false],
  ["outer display, the column outside the page", win({ width: 382 }), false],
  ["outer display in landscape", win({ width: 678, height: 466, insets: { ...none, right: 84 } }), false],
  ["inner display, portrait", win({ width: 669, height: 902 }), false],
  ["inner display, landscape", win({ width: 951, height: 620 }), false],
  ["inner display, two windows side by side", win({ width: 385, height: 609 }), false],
  ["iPhone 17 Pro from the Home Screen", win({ width: 402, height: 812 }), false],
  ["iPhone 17 Pro Max from the Home Screen", win({ width: 440, height: 894 }), false],
  ["iPhone SE from the Home Screen", win({ width: 375, height: 647 }), false],
  ["iPhone in landscape, notch on both sides", win({ width: 874, height: 402, insets: { ...none, left: 62, right: 62 } }), false],
  ["iPad in Slide Over", win({ width: 375, height: 1000 }), false],
  ["a small square cover screen", win({ width: 306, height: 340 }), false],
];

describe("wantsDock", () => {
  it.each(CASES)("%s", (_name, window, expected) => {
    expect(wantsDock(window)).toBe(expected);
  });

  it("keeps a compact page beside the dock", () => {
    // 466 points less the 84-point column leaves 382, the page width Safari uses.
    expect(466 - DOCK_WIDTH).toBe(382);
  });
});

describe("the page around the dock", () => {
  it("gives the dock and the page's padding the same width as the decision", () => {
    expect(css).toContain(`--dock-width: max(${DOCK_WIDTH}px, env(safe-area-inset-right));`);
    expect(css).toMatch(/html\[data-dock\] body:has\(\.side-dock\) \{\s*padding-right: var\(--dock-width\);/);
  });

  it("lets the page reach the column, and keeps the rest clear of the insets", () => {
    expect(layout).toContain('viewportFit: "cover"');
    expect(css).toMatch(/body \{\s*padding-left: env\(safe-area-inset-left\);\s*padding-right: env\(safe-area-inset-right\);/);
  });
});

// The init script runs without React, so we run it against fake browser objects and check it
// agrees with wantsDock, including when the window changes.
function fakeBrowser(state: DockWindow, opts: { navigatorStandalone?: boolean; throws?: boolean } = {}) {
  const attributes = new Map<string, string>();
  const children: unknown[] = [];
  let resize: (() => void) | undefined;
  const root = {
    setAttribute: (name: string, value: string) => attributes.set(name, value),
    removeAttribute: (name: string) => attributes.delete(name),
    appendChild: (child: unknown) => children.push(child),
    removeChild: (child: unknown) => children.splice(children.indexOf(child), 1),
  };
  const window = {
    navigator: { standalone: opts.navigatorStandalone },
    matchMedia: () => {
      if (opts.throws) throw new Error("no matchMedia");
      return { matches: opts.navigatorStandalone === undefined ? state.standalone : false };
    },
    getComputedStyle: () => ({ paddingRight: `${state.insets.right}px`, paddingLeft: `${state.insets.left}px` }),
    addEventListener: (_type: string, listener: () => void) => {
      resize = listener;
    },
    get innerWidth() {
      return state.width;
    },
    get innerHeight() {
      return state.height;
    },
  };
  const document = { documentElement: root, createElement: () => ({ style: {} }) };
  new Function("window", "document", dockInitScript)(window, document);
  return {
    docked: () => attributes.has("data-dock"),
    probesLeft: () => children.length,
    resize(next: Partial<DockWindow>) {
      Object.assign(state, next);
      resize?.();
    },
  };
}

describe("dockInitScript", () => {
  it.each(CASES)("agrees with wantsDock: %s", (_name, window, expected) => {
    expect(fakeBrowser({ ...window }).docked()).toBe(expected);
  });

  it("follows the window when the phone is unfolded and folded again", () => {
    const browser = fakeBrowser(win({ insets: { top: 0, right: 84, bottom: 20, left: 0 } }));
    expect(browser.docked()).toBe(true);
    browser.resize({ width: 669, height: 902, insets: none });
    expect(browser.docked()).toBe(false);
    browser.resize({ width: 466, height: 678, insets: { top: 0, right: 84, bottom: 20, left: 0 } });
    expect(browser.docked()).toBe(true);
  });

  it("keeps the dock while the keyboard is open (only the height changes)", () => {
    const browser = fakeBrowser(win({ insets: { top: 0, right: 84, bottom: 20, left: 0 } }));
    browser.resize({ height: 340 });
    expect(browser.docked()).toBe(true);
  });

  it("recognises the installed app from navigator.standalone (iOS)", () => {
    expect(fakeBrowser(win({ standalone: false }), { navigatorStandalone: true }).docked()).toBe(true);
  });

  it("removes its probe element", () => {
    expect(fakeBrowser(win({})).probesLeft()).toBe(0);
  });

  it("leaves the tabs at the top if anything fails", () => {
    expect(fakeBrowser(win({}), { throws: true }).docked()).toBe(false);
  });
});
