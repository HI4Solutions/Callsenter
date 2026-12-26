// iPhone Duo, outer display (the phone closed): iOS puts the Dynamic Island, the status bar and
// apps' tab bars in a column on the right-hand side, the way the Home Screen has its dock there
// (Apple's HIG, "Designing for iPhone Duo"). In the installed app (Home Screen), the portals'
// tabs do the same: TabNav shows them as a dock in that column instead of the row at the top.
//
// There is no web API for the outer display, so this is decided from the window itself, never
// from the device name: an installed app, in portrait, with room for a compact page next to the
// column, and either a side inset that iOS reports on the right only (the system's column is in
// the page, with viewport-fit=cover) or a window that is wider and shorter than an ordinary
// iPhone's. In Safari the column holds Safari's own controls, so the tabs stay at the top there.

// The column: iOS's own on the outer display is 84 points wide (466 points of display, 382 left
// for the page in Safari). A wider right inset widens the dock to match.
export const DOCK_WIDTH = 84;
// The page beside the dock: an ordinary phone page, never a tablet layout squeezed in.
export const DOCK_MIN_CONTENT = 320;
export const DOCK_MAX_CONTENT = 560;
// Width to height. Ordinary iPhones are under 0.6 (iPhone SE 0.58, the others about 0.5); the
// outer display is about 0.69.
export const DOCK_MIN_ASPECT = 0.66;
// A right inset at least this much larger than the left one is a column, not a notch: iPhones in
// landscape have the same inset on both sides.
const COLUMN_INSET = 40;

export interface DockWindow {
  standalone: boolean;
  width: number;
  height: number;
  insets: { top: number; right: number; bottom: number; left: number };
}

export function wantsDock({ standalone, width, height, insets }: DockWindow): boolean {
  if (!standalone || height <= width) return false;
  const content = width - insets.left - Math.max(DOCK_WIDTH, insets.right);
  if (content < DOCK_MIN_CONTENT || content > DOCK_MAX_CONTENT) return false;
  return insets.right - insets.left >= COLUMN_INSET || width / height >= DOCK_MIN_ASPECT;
}

// Runs inline in <head> before first paint, and again when the window's width changes (rotating,
// folding and unfolding), and sets data-dock on <html>; globals.css does the rest. A change of
// height alone is the keyboard or the toolbar, and must not move the tabs while someone types.
// Kept as a dependency-free string that mirrors wantsDock (dock.test.ts runs both). The safe
// area insets are read from a probe element, as only CSS can see env().
export const dockInitScript = `(function(){var w=window,d=document,r=d.documentElement,l=-1;function n(v){v=parseFloat(v);return v>0?v:0}function u(){try{if(w.innerWidth===l)return;l=w.innerWidth;var s=w.navigator.standalone===true||w.matchMedia("(display-mode: standalone)").matches,o=false;if(s){var p=d.createElement("div");p.style.cssText="position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)";r.appendChild(p);var c=w.getComputedStyle(p),R=n(c.paddingRight),L=n(c.paddingLeft);r.removeChild(p);var W=w.innerWidth,H=w.innerHeight,x=W-L-Math.max(${DOCK_WIDTH},R);o=H>W&&x>=${DOCK_MIN_CONTENT}&&x<=${DOCK_MAX_CONTENT}&&(R-L>=${COLUMN_INSET}||W/H>=${DOCK_MIN_ASPECT})}if(o)r.setAttribute("data-dock","");else r.removeAttribute("data-dock")}catch(e){}}u();w.addEventListener("resize",u)})()`;
