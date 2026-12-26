import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  DOCK_MAX_ENTRIES,
  DOCK_WIDTH,
  dockCapacity,
  dockInitScript,
  type DockWindow,
  splitDock,
  wantsDock,
} from "./dock";

const css = readFileSync(path.join(import.meta.dirname, "../app/globals.css"), "utf8");
const layout = readFileSync(path.join(import.meta.dirname, "../app/layout.tsx"), "utf8");
const tabNav = readFileSync(path.join(import.meta.dirname, "../components/tab-nav.tsx"), "utf8");

const none = { top: 0, right: 0, bottom: 0, left: 0 };
const win = (over: Partial<DockWindow>): DockWindow => ({ standalone: true, width: 466, height: 678, insets: none, ...over });

// Window sizes in CSS pixels. iPhone Duo from WebKit's figures for Safari 27.1 and Apple's specs
// (outer display 466 × 678 points, of which Safari leaves 382 for the page). Tested on the device
// 26 December: the installed app gets the column on the outer display.
const column = { top: 0, right: 84, bottom: 20, left: 0 };
const CASES: [string, DockWindow, boolean][] = [
  ["outer display, the column in the page (viewport-fit=cover)", win({ insets: column }), true],
  ["outer display, a wider column", win({ insets: { ...column, right: 96 } }), true],
  ["outer display, the whole window without insets", win({}), true],
  ["outer display, below a status band at the top", win({ height: 618, insets: { ...none, top: 60 } }), true],
  ["outer display in Safari", win({ standalone: false, width: 382, height: 618 }), false],
  ["outer display, the column outside the page", win({ width: 382 }), false],
  ["outer display in landscape, the column in the page", win({ width: 678, height: 466, insets: column }), true],
  ["outer display in landscape without a column", win({ width: 678, height: 466 }), false],
  ["inner display, portrait", win({ width: 669, height: 902 }), false],
  ["inner display in landscape, the column in the page", win({ width: 1035, height: 669, insets: column }), true],
  ["inner display in landscape, the camera's inset on the left", win({ width: 1035, height: 669, insets: { ...column, left: 32 } }), true],
  ["inner display in landscape, the column outside the page", win({ width: 951, height: 620 }), false],
  ["inner display in landscape in Safari", win({ standalone: false, width: 951, height: 620 }), false],
  ["inner display, two windows side by side", win({ width: 385, height: 609 }), false],
  ["iPhone 17 Pro from the Home Screen", win({ width: 402, height: 812 }), false],
  ["iPhone 17 Pro Max from the Home Screen", win({ width: 440, height: 894 }), false],
  ["iPhone SE from the Home Screen", win({ width: 375, height: 647 }), false],
  ["iPhone in landscape, notch on both sides", win({ width: 874, height: 402, insets: { ...none, left: 62, right: 62 } }), false],
  ["Android phone in landscape, camera cut-out on the right", win({ width: 915, height: 412, insets: { ...none, right: 34 } }), false],
  ["Android phone in landscape, navigation bar on the right", win({ width: 915, height: 412, insets: { ...none, right: 48 } }), false],
  ["iPad in landscape from the Home Screen", win({ width: 1180, height: 820, insets: { ...none, bottom: 20 } }), false],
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

// The dock's box in the column (TabNav): below max(33dvh, 11.5rem) from the top, so the clock and
// the Wi-Fi above stay clear, and max(20dvh, …) from the bottom.
function dockBox(height: number) {
  return height - Math.max(0.33 * height, 184) - 0.2 * height;
}

describe("the dock's entries", () => {
  it("keeps the dock's box clear of the status bar at the top of the column", () => {
    expect(tabNav).toContain("pt-[max(33dvh,11.5rem,calc(env(safe-area-inset-top)+0.75rem))]");
    expect(tabNav).toContain("pb-[max(20dvh,calc(env(safe-area-inset-bottom)+0.75rem))]");
    expect(tabNav).toContain("justify-end");
  });

  it("holds five entries on the outer display and on the inner one in landscape", () => {
    expect(dockCapacity(dockBox(678))).toBe(5);
    expect(dockCapacity(dockBox(669))).toBe(5);
  });

  it("holds fewer on a short column, down to one", () => {
    expect(dockCapacity(dockBox(466))).toBe(3);
    expect(dockCapacity(66)).toBe(1);
    expect(dockCapacity(0)).toBe(1);
  });

  it("never holds more than five, as iOS's tab bars", () => {
    expect(DOCK_MAX_ENTRIES).toBe(5);
    expect(dockCapacity(2000)).toBe(5);
  });

  it("matches the entries' sizes in TabNav", () => {
    // 48 + 8 per entry, and 18 for the padding and the border: five need 290.
    expect(dockCapacity(290)).toBe(5);
    expect(dockCapacity(289)).toBe(4);
    expect(tabNav).toMatch(/gap-2 overflow-y-auto rounded-\[1\.875rem\] border border-line bg-surface p-2/);
  });

  const tabs = ["a", "b", "c", "d", "e", "f", "g", "h", "i"];

  it("shows every tab when they fit", () => {
    expect(splitDock(tabs.slice(0, 5), 5)).toEqual({ shown: tabs.slice(0, 5), more: [] });
  });

  it("puts the rest under More, which takes the last place", () => {
    expect(splitDock(tabs, 5)).toEqual({ shown: tabs.slice(0, 4), more: tabs.slice(4) });
    expect(splitDock(tabs.slice(0, 6), 5)).toEqual({ shown: tabs.slice(0, 4), more: ["e", "f"] });
    expect(splitDock(tabs, 3)).toEqual({ shown: ["a", "b"], more: tabs.slice(2) });
  });

  it("collapses into More alone when only one entry fits", () => {
    expect(splitDock(tabs.slice(0, 4), 1)).toEqual({ shown: [], more: tabs.slice(0, 4) });
    expect(splitDock(["a"], 1)).toEqual({ shown: ["a"], more: [] });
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
  let timers: (() => void)[] = [];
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
    setTimeout: (callback: () => void) => timers.push(callback),
    clearTimeout: () => {
      timers = [];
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
    // The insets change without a resize event, as when iOS reports them late.
    insets(next: DockWindow["insets"]) {
      state.insets = next;
    },
    later() {
      const due = timers;
      timers = [];
      for (const callback of due) callback();
    },
  };
}

describe("dockInitScript", () => {
  it.each(CASES)("agrees with wantsDock: %s", (_name, window, expected) => {
    expect(fakeBrowser({ ...window }).docked()).toBe(expected);
  });

  it("follows the window when the phone is unfolded and folded again", () => {
    const browser = fakeBrowser(win({ insets: column }));
    expect(browser.docked()).toBe(true);
    browser.resize({ width: 669, height: 902, insets: none });
    expect(browser.docked()).toBe(false);
    browser.resize({ width: 466, height: 678, insets: column });
    expect(browser.docked()).toBe(true);
  });

  it("follows the phone when it is turned", () => {
    const browser = fakeBrowser(win({ insets: column }));
    // Into landscape with the column on the right: the dock stays.
    browser.resize({ width: 678, height: 466 });
    expect(browser.docked()).toBe(true);
    // Back to portrait, then into landscape where iOS reports no column: the tabs go to the top.
    browser.resize({ width: 466, height: 678 });
    expect(browser.docked()).toBe(true);
    browser.resize({ width: 678, height: 466, insets: none });
    expect(browser.docked()).toBe(false);
  });

  it("looks again a moment after a change, when iOS reports the column late", () => {
    const browser = fakeBrowser(win({ insets: column }));
    browser.resize({ width: 1035, height: 669, insets: none });
    expect(browser.docked()).toBe(false);
    browser.insets(column);
    browser.later();
    expect(browser.docked()).toBe(true);
  });

  it("keeps the dock while the keyboard is open (only the height changes)", () => {
    const browser = fakeBrowser(win({ insets: column }));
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
