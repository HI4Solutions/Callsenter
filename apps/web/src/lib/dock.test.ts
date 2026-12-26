import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  type BackHistory,
  DOCK_BACK_SLOT,
  DOCK_MAX_ENTRIES,
  DOCK_WIDTH,
  dockCapacity,
  dockInitScript,
  type DockWindow,
  keepScroll,
  type ScrollerEvent,
  type ScrollHistory,
  type Scroller,
  splitDock,
  wantsDock,
  watchBack,
} from "./dock";

const css = readFileSync(path.join(import.meta.dirname, "../app/globals.css"), "utf8");
const layout = readFileSync(path.join(import.meta.dirname, "../app/layout.tsx"), "utf8");
const tabNav = readFileSync(path.join(import.meta.dirname, "../components/tab-nav.tsx"), "utf8");
const accountLayout = readFileSync(path.join(import.meta.dirname, "../app/konto/layout.tsx"), "utf8");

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

// The column's box (TabNav): below max(33dvh, 11.5rem) from the top, so the clock and the Wi-Fi
// above stay clear, and max(10dvh, the home indicator's inset of 20 + 12) from the bottom.
function columnBox(height: number) {
  return height - Math.max(0.33 * height, 184) - Math.max(0.1 * height, 32);
}

describe("the dock's entries", () => {
  it("keeps the column's box clear of the status bar at the top", () => {
    expect(tabNav).toContain("pt-[max(33dvh,11.5rem,calc(env(safe-area-inset-top)+0.75rem))]");
    expect(tabNav).toContain("pb-[max(10dvh,calc(env(safe-area-inset-bottom)+0.75rem))]");
  });

  it("puts Back at the top of the box and the tabs lowest, keeping Back's place", () => {
    // The place is there before the dock (and stays when there is nothing to go back to).
    expect(tabNav.indexOf('<div className="mb-2 flex size-12 shrink-0">')).toBeGreaterThan(0);
    expect(tabNav.indexOf('<div className="mb-2 flex size-12 shrink-0">')).toBeLessThan(tabNav.indexOf('<ul className="mt-auto'));
    expect(DOCK_BACK_SLOT).toBe(48 + 8);
  });

  it("holds five entries below Back on the outer display and on the inner one in landscape", () => {
    expect(dockCapacity(columnBox(678))).toBe(5);
    expect(dockCapacity(columnBox(669))).toBe(5);
  });

  it("holds fewer on a short column, down to one", () => {
    expect(dockCapacity(columnBox(466))).toBe(3);
    expect(dockCapacity(66 + DOCK_BACK_SLOT)).toBe(1);
    expect(dockCapacity(0)).toBe(1);
  });

  it("never holds more than five, as iOS's tab bars", () => {
    expect(DOCK_MAX_ENTRIES).toBe(5);
    expect(dockCapacity(2000)).toBe(5);
  });

  it("matches the entries' sizes in TabNav", () => {
    // Back's place, then 48 + 8 per entry and 18 for the padding and the border: five need 346.
    expect(dockCapacity(346)).toBe(5);
    expect(dockCapacity(345)).toBe(4);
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

  it("scrolls the page inside <body> while the dock is shown, so the window never moves it", () => {
    expect(css).toMatch(/html\[data-dock\]:has\(\.side-dock\) \{\s*height: 100%;\s*overflow: hidden;/);
    expect(css).toMatch(
      /html\[data-dock\] body:has\(\.side-dock\) \{\s*height: 100%;\s*overflow-y: auto;\s*overscroll-behavior-y: contain;\s*scroll-padding-top: 4\.5rem;/,
    );
    // Only on screen: printed, the page runs on as usual.
    const screen = css.slice(css.indexOf("@media screen {"));
    expect(screen.indexOf("html[data-dock]:has(.side-dock)")).toBeGreaterThan(0);
  });

  it("gives Min konto Back in the column too", () => {
    expect(accountLayout).toContain("<BackColumn />");
  });
});

// A fake Navigation API: a list of pages, the current one, and its listeners.
type EntryListener = (event: { navigationType: string | null; from: { url: string | null } | null }) => void;

function fakeNavigation(urls: string[] = ["/a"]) {
  let index = urls.length - 1;
  const entries = urls.map((url, i) => ({ key: `k${i}`, url }));
  const listeners = new Set<EntryListener>();
  const nav = {
    get canGoBack() {
      return index > 0;
    },
    get currentEntry() {
      return entries[index] ?? null;
    },
    addEventListener: (_type: "currententrychange", listener: EntryListener) => void listeners.add(listener),
    removeEventListener: (_type: "currententrychange", listener: EntryListener) => void listeners.delete(listener),
    listeners,
    change(navigationType: string, update: () => void) {
      const current = entries[index];
      const from = current ? { url: current.url } : null;
      update();
      for (const listener of listeners) listener({ navigationType, from });
    },
    push(url: string) {
      nav.change("push", () => {
        entries.splice(index + 1, entries.length, { key: `k${entries.length}`, url });
        index = entries.length - 1;
      });
    },
    replace(url?: string) {
      nav.change("replace", () => {
        const entry = entries[index];
        if (entry && url) entry.url = url;
      });
    },
    back() {
      nav.change("traverse", () => (index -= 1));
    },
    forward() {
      nav.change("traverse", () => (index += 1));
    },
    reload() {
      nav.change("reload", () => {});
    },
  };
  return nav;
}

describe("Back in the column", () => {
  it("is shown only while there is a page of the app's own to go back to", () => {
    const nav = fakeNavigation(["/oversikt"]);
    const seen: boolean[] = [];
    const stop = watchBack(nav satisfies BackHistory, (can) => seen.push(can));
    nav.push("/samtaler");
    nav.push("/samtaler/1");
    nav.back();
    nav.back();
    expect(seen).toEqual([false, true, true, true, false]);
    stop();
    expect(nav.listeners.size).toBe(0);
  });

  it("stays hidden without the Navigation API (older Safari)", () => {
    const seen: boolean[] = [];
    watchBack(undefined, (can) => seen.push(can));
    expect(seen).toEqual([false]);
  });

  it("goes back in the history, and only appears in the column", () => {
    expect(tabNav).toContain("onClick={() => window.history.back()}");
    expect(tabNav).toContain('title={t("back")}');
  });
});

// <body> as the page's scroller, with a height of content that can change.
function fakeScroller(contentHeight = 5000) {
  let top = 0;
  const listeners = new Map<string, () => void>();
  const scroller = {
    clientHeight: 600,
    scrollHeight: contentHeight,
    get scrollTop() {
      return top;
    },
    set scrollTop(value: number) {
      top = Math.max(0, Math.min(value, scroller.scrollHeight - scroller.clientHeight));
    },
    addEventListener: (type: ScrollerEvent, listener: () => void) => void listeners.set(type, listener),
    removeEventListener: (type: ScrollerEvent) => void listeners.delete(type),
    // Someone scrolls (touch or wheel first, then the scroll event).
    scrollTo(value: number) {
      listeners.get("touchstart")?.();
      scroller.scrollTop = value;
      listeners.get("scroll")?.();
    },
    get listening() {
      return listeners.size;
    },
  };
  return scroller;
}

function frames() {
  const queue: (() => void)[] = [];
  return {
    next: (run: () => void) => void queue.push(run),
    run(count = 1000) {
      for (let i = 0; i < count && queue.length; i++) queue.shift()?.();
    },
    get pending() {
      return queue.length;
    },
  };
}

describe("keepScroll", () => {
  it("starts a new page at the top", () => {
    const nav = fakeNavigation(["/samtaler"]);
    const body = fakeScroller();
    keepScroll(nav satisfies ScrollHistory, body satisfies Scroller, () => true, frames().next);
    body.scrollTo(1800);
    nav.push("/samtaler/1");
    expect(body.scrollTop).toBe(0);
  });

  it("leaves a link within the page alone", () => {
    const nav = fakeNavigation(["/vilkar"]);
    const body = fakeScroller();
    keepScroll(nav, body, () => true, frames().next);
    body.scrollTo(900);
    nav.push("/vilkar#ansvar");
    expect(body.scrollTop).toBe(900);
  });

  it("returns to where each page was on Back and Forward", () => {
    const nav = fakeNavigation(["/samtaler"]);
    const body = fakeScroller();
    const frame = frames();
    keepScroll(nav, body, () => true, frame.next);
    body.scrollTo(1800);
    nav.push("/samtaler/1");
    body.scrollTo(300);
    nav.back();
    frame.run();
    expect(body.scrollTop).toBe(1800);
    nav.forward();
    frame.run();
    expect(body.scrollTop).toBe(300);
  });

  it("holds the place while the page is drawn again", () => {
    const nav = fakeNavigation(["/admin/oversikt"]);
    const body = fakeScroller();
    const frame = frames();
    keepScroll(nav, body, () => true, frame.next);
    body.scrollTo(1500);
    nav.push("/admin/callsentre");
    nav.back();
    frame.run(2);
    expect(body.scrollTop).toBe(1500);
    body.scrollTop = 1400; // the browser keeps what is on screen in place as the page changes
    frame.run(1);
    expect(body.scrollTop).toBe(1500);
  });

  it("keeps holding when Next.js replaces the entry right after Back", () => {
    const nav = fakeNavigation(["/admin/oversikt"]);
    const body = fakeScroller();
    const frame = frames();
    keepScroll(nav, body, () => true, frame.next);
    body.scrollTo(1500);
    nav.push("/admin/callsentre");
    nav.back();
    nav.replace(); // the router's own state, for the same page
    body.scrollHeight = 900; // and the page is drawn again, short at first
    frame.run(2);
    body.scrollHeight = 5000;
    frame.run();
    expect(body.scrollTop).toBe(1500);
  });

  it("lets go when another page replaces the one it holds for", () => {
    const nav = fakeNavigation(["/admin/okonomi/forbruk"]);
    const body = fakeScroller();
    const frame = frames();
    keepScroll(nav, body, () => true, frame.next);
    body.scrollTo(1500);
    nav.push("/admin/okonomi/faktura/1");
    nav.back();
    frame.run(1);
    nav.replace("/admin/okonomi/stripe");
    body.scrollTop = 200; // where the router put the new page, without anyone touching it
    frame.run();
    expect(body.scrollTop).toBe(200);
  });

  it("lets go as soon as people scroll or tap themselves", () => {
    const nav = fakeNavigation(["/samtaler"]);
    const body = fakeScroller();
    const frame = frames();
    keepScroll(nav, body, () => true, frame.next);
    body.scrollTo(1800);
    nav.push("/samtaler/1");
    nav.back();
    frame.run(2);
    body.scrollTo(1200);
    frame.run();
    expect(body.scrollTop).toBe(1200);
    // And where they scrolled to is remembered.
    nav.push("/samtaler/2");
    nav.back();
    frame.run();
    expect(body.scrollTop).toBe(1200);
  });

  it("waits for a page that is still too short to scroll back to", () => {
    const nav = fakeNavigation(["/salg"]);
    const body = fakeScroller();
    const frame = frames();
    keepScroll(nav, body, () => true, frame.next);
    body.scrollTo(2400);
    nav.push("/salg/1");
    body.scrollHeight = 900; // the sale is short, and the list is not drawn yet after Back
    nav.back();
    frame.run(3);
    expect(body.scrollTop).toBe(300);
    body.scrollHeight = 5000; // the list is back
    frame.run();
    expect(body.scrollTop).toBe(2400);
  });

  it("gives up after about a second", () => {
    const nav = fakeNavigation(["/salg"]);
    const body = fakeScroller();
    const frame = frames();
    keepScroll(nav, body, () => true, frame.next);
    body.scrollTo(2400);
    nav.push("/salg/1");
    body.scrollHeight = 900;
    nav.back();
    frame.run(1000);
    expect(frame.pending).toBe(0);
    expect(body.scrollTop).toBe(300);
  });

  it("leaves reloads alone", () => {
    const nav = fakeNavigation(["/kunder"]);
    const body = fakeScroller();
    const frame = frames();
    keepScroll(nav, body, () => true, frame.next);
    body.scrollTo(700);
    nav.reload();
    frame.run();
    expect(body.scrollTop).toBe(700);
  });

  it("does nothing while the dock is hidden (the window scrolls then)", () => {
    const nav = fakeNavigation(["/samtaler"]);
    const body = fakeScroller();
    const frame = frames();
    keepScroll(nav, body, () => false, frame.next);
    body.scrollTo(1800);
    nav.push("/samtaler/1");
    expect(body.scrollTop).toBe(1800);
    nav.back();
    frame.run();
    expect(frame.pending).toBe(0);
    expect(body.scrollTop).toBe(1800);
  });

  it("does nothing without the Navigation API, and stops when asked", () => {
    const body = fakeScroller();
    keepScroll(undefined, body, () => true, frames().next);
    expect(body.listening).toBe(0);
    const nav = fakeNavigation();
    const stop = keepScroll(nav, body, () => true, frames().next);
    expect(body.listening).toBe(5);
    stop();
    expect(body.listening).toBe(0);
    expect(nav.listeners.size).toBe(0);
  });
});

// The init script runs without React, so we run it against fake browser objects and check it
// agrees with wantsDock, including when the window changes.
function fakeBrowser(
  state: DockWindow,
  opts: { navigatorStandalone?: boolean; throws?: boolean; withDock?: boolean } = {},
) {
  const attributes = new Map<string, string>();
  const children: unknown[] = [];
  let resize: (() => void) | undefined;
  let timers: (() => void)[] = [];
  // Where the page is scrolled to. With the dock, a portal page scrolls in <body> (globals.css),
  // and the scroller it leaves loses its place; a page without the dock always scrolls the window.
  const withDock = opts.withDock ?? true;
  let windowY = 0;
  let bodyY = 0;
  const bodyScrolls = () => withDock && attributes.has("data-dock");
  const root = {
    hasAttribute: (name: string) => attributes.has(name),
    setAttribute: (name: string, value: string) => {
      attributes.set(name, value);
      if (withDock) windowY = 0;
    },
    removeAttribute: (name: string) => {
      attributes.delete(name);
      bodyY = 0;
    },
    appendChild: (child: unknown) => children.push(child),
    removeChild: (child: unknown) => children.splice(children.indexOf(child), 1),
  };
  const body = {
    get scrollTop() {
      return bodyY;
    },
    set scrollTop(y: number) {
      if (bodyScrolls()) bodyY = y;
    },
  };
  const window = {
    get scrollY() {
      return windowY;
    },
    scrollTo: (_x: number, y: number) => {
      if (!bodyScrolls()) windowY = y;
    },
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
  // The script runs in <head>, before <body> exists.
  const document: { documentElement: typeof root; createElement: () => object; body?: typeof body } = {
    documentElement: root,
    createElement: () => ({ style: {} }),
  };
  new Function("window", "document", dockInitScript)(window, document);
  document.body = body;
  return {
    docked: () => attributes.has("data-dock"),
    scroll(y: number) {
      if (bodyScrolls()) bodyY = y;
      else windowY = y;
    },
    scrolled: () => ({ window: windowY, body: bodyY }),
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

  it("keeps the place on the page when the dock comes or goes", () => {
    const browser = fakeBrowser(win({ insets: column }));
    browser.scroll(1200);
    expect(browser.scrolled()).toEqual({ window: 0, body: 1200 });
    // Unfolded: the window scrolls again, from the same place.
    browser.resize({ width: 669, height: 902, insets: none });
    expect(browser.scrolled()).toEqual({ window: 1200, body: 0 });
    browser.scroll(800);
    // Folded again: back into <body>.
    browser.resize({ width: 466, height: 678, insets: column });
    expect(browser.scrolled()).toEqual({ window: 0, body: 800 });
  });

  it("leaves the window alone on a page without the dock, and when nothing changes", () => {
    const browser = fakeBrowser(win({ insets: column }), { withDock: false });
    browser.scroll(500);
    browser.resize({ width: 669, height: 902, insets: none });
    expect(browser.scrolled()).toEqual({ window: 500, body: 0 });
    browser.resize({ width: 466, height: 678, insets: column });
    expect(browser.scrolled()).toEqual({ window: 500, body: 0 });
    const docked = fakeBrowser(win({ insets: column }));
    docked.scroll(300);
    docked.later();
    expect(docked.scrolled()).toEqual({ window: 0, body: 300 });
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
