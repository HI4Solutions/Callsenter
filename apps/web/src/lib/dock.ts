// iPhone Duo: on the outer display (the phone closed), and on the inner one in landscape, iOS puts
// the Dynamic Island, the status bar and apps' tab bars in a column on the right-hand side, with
// the tab bar lowest, the way the Home Screen has its dock there (Apple's HIG, "Designing for
// iPhone Duo"). In the installed app (Home Screen), the portals' tabs do the same: TabNav shows
// them as a dock in that column instead of the row at the top.
//
// There is no web API for the column, so this is decided from the window itself, never from the
// device name: an installed app with room for a page next to the column, and a safe area inset
// that iOS reports on the right only (the system's column is in the page, with viewport-fit=cover).
// In portrait, a window that is wider and shorter than an ordinary iPhone's also counts, in case
// iOS reports no inset for it. In Safari the column holds Safari's own controls, so the tabs stay
// at the top there, as they do on the inner display in portrait and on every other device.

// The column: iOS's own is 84 points wide (466 points of outer display, 382 left for the page in
// Safari). A wider right inset widens the dock to match.
export const DOCK_WIDTH = 84;
// The page beside the dock: at least an ordinary phone page. In portrait at most one too, so a
// tablet-sized window never counts as the outer display.
export const DOCK_MIN_CONTENT = 320;
export const DOCK_MAX_CONTENT = 560;
// Width to height. Ordinary iPhones are under 0.6 (iPhone SE 0.58, the others about 0.5); the
// outer display is about 0.69.
export const DOCK_MIN_ASPECT = 0.66;
// A right inset is the column when it is at least this wide (a camera cut-out or Android's
// navigation bar is narrower) ...
const COLUMN_MIN = 60;
// ... and wider than the left one by this much: iPhones in landscape have the same inset on both
// sides.
const COLUMN_SKEW = 24;

export interface DockWindow {
  standalone: boolean;
  width: number;
  height: number;
  insets: { top: number; right: number; bottom: number; left: number };
}

export function wantsDock({ standalone, width, height, insets }: DockWindow): boolean {
  if (!standalone) return false;
  const column = insets.right >= COLUMN_MIN && insets.right - insets.left >= COLUMN_SKEW;
  const content = width - insets.left - Math.max(DOCK_WIDTH, insets.right);
  if (content < DOCK_MIN_CONTENT) return false;
  // Landscape: the inner display, or the outer one turned, wherever iOS reports the column.
  if (width >= height) return column;
  // Portrait: only the outer display; the inner one keeps its bars at the top.
  if (content > DOCK_MAX_CONTENT) return false;
  return column || width / height >= DOCK_MIN_ASPECT;
}

// Runs inline in <head> before first paint, and again when the window's width changes (rotating,
// folding and unfolding), and sets data-dock on <html>; globals.css does the rest. A change of
// height alone is the keyboard or the toolbar, and must not move the tabs while someone types.
// After a change it looks once more a moment later, in case iOS reports the new insets after the
// resize. Kept as a dependency-free string that mirrors wantsDock (dock.test.ts runs both). The
// safe area insets are read from a probe element, as only CSS can see env(). When the dock comes
// or goes, the page changes between scrolling in <body> and in the window (globals.css), so the
// place on the page is carried over.
export const dockInitScript = `(function(){var w=window,d=document,r=d.documentElement,l=-1,t;function n(v){v=parseFloat(v);return v>0?v:0}function c(){try{var s=w.navigator.standalone===true||w.matchMedia("(display-mode: standalone)").matches,o=false;if(s){var p=d.createElement("div");p.style.cssText="position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)";r.appendChild(p);var k=w.getComputedStyle(p),R=n(k.paddingRight),L=n(k.paddingLeft);r.removeChild(p);var W=w.innerWidth,H=w.innerHeight,x=W-L-Math.max(${DOCK_WIDTH},R),m=R>=${COLUMN_MIN}&&R-L>=${COLUMN_SKEW};o=x>=${DOCK_MIN_CONTENT}&&(W>=H?m:x<=${DOCK_MAX_CONTENT}&&(m||W/H>=${DOCK_MIN_ASPECT}))}if(o!==r.hasAttribute("data-dock")){var b=d.body,y=Math.max(w.scrollY||0,b?b.scrollTop:0);if(o)r.setAttribute("data-dock","");else r.removeAttribute("data-dock");if(b&&y){b.scrollTop=y;w.scrollTo(0,y)}}}catch(e){}}function u(){if(w.innerWidth===l)return;l=w.innerWidth;c();try{w.clearTimeout(t);t=w.setTimeout(c,400)}catch(e){}}u();w.addEventListener("resize",u)})()`;

// The column below the clock (TabNav), as Apple lays it out: Back at the top, the tab bar lowest,
// with space between them. Back keeps its place when there is nothing to go back to, so the tabs
// never move as people go from page to page.
//
// The dock itself: as in iOS's tab bars, at most five entries. With more tabs, the first four and
// "More" for the rest. A short column holds fewer, down to "More" alone, the way iOS collapses its
// tab bar into a single control there. The sizes match the classes in TabNav.
export const DOCK_MAX_ENTRIES = 5;
const DOCK_ITEM = 48; // size-12
const DOCK_GAP = 8; // gap-2
const DOCK_CHROME = 18; // p-2 and the border, top and bottom
export const DOCK_BACK_SLOT = DOCK_ITEM + DOCK_GAP; // Back (size-12) and at least mb-2 under it

// How many entries fit in the column's free height (its box, without the padding), below Back.
export function dockCapacity(height: number): number {
  const fits = Math.floor((height - DOCK_BACK_SLOT - DOCK_CHROME + DOCK_GAP) / (DOCK_ITEM + DOCK_GAP));
  return Math.min(DOCK_MAX_ENTRIES, Math.max(1, fits));
}

// The tabs in the dock, and those under "More" (none when all fit).
export function splitDock<T>(tabs: readonly T[], capacity: number): { shown: T[]; more: T[] } {
  if (tabs.length <= capacity) return { shown: [...tabs], more: [] };
  const keep = Math.max(0, capacity - 1);
  return { shown: tabs.slice(0, keep), more: tabs.slice(keep) };
}

// Back in the column: shown while the app has a page of its own to go back to, as other apps on
// iPhone Duo do (the installed app has no browser controls). The Navigation API knows that
// (Safari 26.2 and later): it only counts this site's pages, so Back never leads out of the app,
// for instance to the login provider. Without the API the button stays hidden. Calls onChange
// now and on every change, and returns the function that stops it.
export interface BackHistory {
  readonly canGoBack: boolean;
  addEventListener(type: "currententrychange", listener: () => void): void;
  removeEventListener(type: "currententrychange", listener: () => void): void;
}

export function watchBack(history: BackHistory | undefined, onChange: (canGoBack: boolean) => void): () => void {
  if (!history || typeof history.canGoBack !== "boolean") {
    onChange(false);
    return () => {};
  }
  const update = () => onChange(history.canGoBack);
  update();
  history.addEventListener("currententrychange", update);
  return () => history.removeEventListener("currententrychange", update);
}

// In the installed app on iPhone Duo the page scrolls inside <body>, not the window (globals.css):
// on the phone the dock moved up with the page when the window scrolled, and a window that does
// not scroll gives iOS nothing to move it with. The browser only remembers where the window was
// scrolled to, so this does it for <body>: a new page starts at the top, and Back and Forward
// return to where the page was. The Navigation API tells the pages in the history apart; without
// it the browser's own behaviour is left alone. Returns the function that stops it.
export interface ScrollHistory {
  readonly currentEntry: { readonly key: string; readonly url: string | null } | null;
  addEventListener(type: "currententrychange", listener: (event: EntryChange) => void): void;
  removeEventListener(type: "currententrychange", listener: (event: EntryChange) => void): void;
}

interface EntryChange {
  readonly navigationType: string | null;
  readonly from: { readonly url: string | null } | null;
}

export type ScrollerEvent = "scroll" | "wheel" | "touchstart" | "pointerdown" | "keydown";

export interface Scroller {
  scrollTop: number;
  addEventListener(type: ScrollerEvent, listener: () => void, options?: AddEventListenerOptions): void;
  removeEventListener(type: ScrollerEvent, listener: () => void): void;
}

// Where each page in the history was scrolled to, kept while the app runs (not per dock: a page
// in another portal has its own).
const scrolledTo = new Map<string, number>();

// After Back or Forward the page is drawn again, and its lists are fetched again, so the place is
// held for this many frames (about a second), until people scroll or tap themselves.
const RESTORE_FRAMES = 60;

export function keepScroll(
  history: ScrollHistory | undefined,
  scroller: Scroller,
  active: () => boolean,
  nextFrame: (run: () => void) => void,
): () => void {
  if (!history) return () => {};
  let target = 0;
  let frames = 0; // left to hold the place for
  const hold = () => {
    if (frames <= 0) return;
    scroller.scrollTop = target;
    frames -= 1;
    if (frames > 0) nextFrame(hold);
  };
  const remember = () => {
    const key = history.currentEntry?.key;
    if (key && frames <= 0 && active()) scrolledTo.set(key, scroller.scrollTop);
  };
  const letGo = () => {
    frames = 0;
  };
  const page = (url: string | null | undefined) => (url ?? "").split("#")[0];
  const change = (event: EntryChange) => {
    const samePage = page(event.from?.url) === page(history.currentEntry?.url);
    // Next.js keeps its own state in the history by replacing the entry, also right after Back.
    if (event.navigationType === "replace" && samePage) return;
    letGo();
    if (!active()) return;
    if (event.navigationType === "push") {
      // Not for a link within the page (only the #part changes).
      if (!samePage) scroller.scrollTop = 0;
      return;
    }
    if (event.navigationType !== "traverse") return;
    target = scrolledTo.get(history.currentEntry?.key ?? "") ?? 0;
    frames = RESTORE_FRAMES;
    nextFrame(hold);
  };
  const touches: ScrollerEvent[] = ["wheel", "touchstart", "pointerdown", "keydown"];
  scroller.addEventListener("scroll", remember, { passive: true });
  for (const type of touches) scroller.addEventListener(type, letGo, { passive: true });
  history.addEventListener("currententrychange", change);
  return () => {
    scroller.removeEventListener("scroll", remember);
    for (const type of touches) scroller.removeEventListener(type, letGo);
    history.removeEventListener("currententrychange", change);
  };
}
