"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
import { Icon, type IconName } from "@/components/icons";
import { DOCK_MAX_ENTRIES, dockCapacity, splitDock } from "@/lib/dock";

export interface Tab {
  label: string;
  icon: IconName;
  // Without href the tab is shown as coming later (and hidden on small screens).
  href?: string;
  later?: string;
  active?: boolean;
}

// From which width the tabs sit side by side with icon and name. Below it each tab shows its
// icon with a short name under it, and the row scrolls sideways when there are many tabs, with
// the active tab kept in view. Literal class names, for Tailwind.
const BREAKPOINT = {
  sm: {
    later: "hidden sm:flex",
    row: "sm:gap-1",
    link: "flex-col gap-0.5 px-2 text-[11px] sm:flex-row sm:gap-2 sm:px-3 sm:text-base",
    icon: "size-5 sm:size-6",
  },
  // Tighter, for portals with many tabs (superadmin has nine).
  lg: {
    later: "hidden lg:flex",
    row: "",
    link: "flex-col gap-0.5 px-2 text-[11px] lg:flex-row lg:gap-1 lg:px-1.5 lg:text-[15px]",
    icon: "size-5",
  },
} as const;

export function TabNav({ label, tabs, labelsFrom }: { label: string; tabs: Tab[]; labelsFrom: keyof typeof BREAKPOINT }) {
  const bp = BREAKPOINT[labelsFrom];
  const active = useRef<HTMLAnchorElement>(null);
  const activeHref = tabs.find((t) => t.active)?.href;
  useEffect(() => {
    active.current?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [activeHref]);
  return (
    <>
      <nav aria-label={label} className="tab-strip mt-3 border-b border-line print:hidden">
        <ul className={`flex overflow-x-auto [scrollbar-width:none] ${bp.row}`}>
          {tabs.map((tab) => (
            <li key={tab.label} className={`${tab.href ? "flex" : bp.later} shrink-0`}>
              {tab.href ? (
                <Link
                  href={tab.href}
                  ref={tab.active ? active : undefined}
                  aria-current={tab.active ? "page" : undefined}
                  className={`inline-flex min-h-12 w-full items-center justify-center whitespace-nowrap border-b-2 font-semibold ${bp.link} ${
                    tab.active ? "border-brand text-brand" : "border-transparent text-muted hover:text-fg"
                  }`}
                >
                  <Icon name={tab.icon} className={`${bp.icon} shrink-0`} />
                  <span>{tab.label}</span>
                </Link>
              ) : (
                <span
                  title={tab.later}
                  className={`inline-flex min-h-12 w-full cursor-not-allowed items-center justify-center whitespace-nowrap border-b-2 border-transparent text-muted opacity-60 ${bp.link}`}
                >
                  <Icon name={tab.icon} className={`${bp.icon} shrink-0`} />
                  <span>{tab.label}</span>
                </span>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <SideDock label={label} tabs={tabs.filter((tab): tab is LinkTab => Boolean(tab.href))} />
    </>
  );
}

// iPhone Duo, in the installed app (lib/dock.ts): the same tabs as a dock in the column on the
// right, where iOS has its tab bars: lowest in the column, below the Dynamic Island, the clock and
// the Wi-Fi, which the dock's box keeps clear of. Symbols only, as Apple's guidelines ask for
// vertical bars, with the name for screen readers. At most five entries: with more tabs, the
// first four and "More", whose list opens beside the dock. Hidden everywhere else (globals.css),
// and never printed.
type LinkTab = Tab & { href: string };

const DOCK_ENTRY =
  "flex size-12 items-center justify-center rounded-[1.1rem] transition-[background-color,transform] active:scale-95 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

function dockEntry(active: boolean | undefined) {
  return `${DOCK_ENTRY} ${active ? "bg-brand text-on-brand" : "text-fg hover:bg-bg"}`;
}

// Closes the list under "More". Nothing happens when it is not shown, or in a browser without
// popovers (the dock is hidden there anyway).
function hideMenu(menu: HTMLElement | null) {
  try {
    menu?.hidePopover();
  } catch {
    // See above.
  }
}

function SideDock({ label, tabs }: { label: string; tabs: LinkTab[] }) {
  const t = useTranslations("shell");
  const nav = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const [capacity, setCapacity] = useState(DOCK_MAX_ENTRIES);
  // How many entries the column holds: fewer when it is short, as in landscape on the outer
  // display. Measured whenever the dock changes size (it has none while hidden); folding,
  // unfolding and turning the phone also close the list under "More".
  useEffect(() => {
    const box = nav.current;
    if (!box) return;
    const measure = () => {
      const style = getComputedStyle(box);
      const height = box.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
      if (height > 0) setCapacity(dockCapacity(height));
      hideMenu(menu.current);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, []);
  const { shown, more } = splitDock(tabs, capacity);
  return (
    <nav
      ref={nav}
      aria-label={label}
      className="side-dock fixed inset-y-0 right-0 z-30 w-(--dock-width) flex-col items-center justify-end pt-[max(33dvh,11.5rem,calc(env(safe-area-inset-top)+0.75rem))] pr-3 pb-[max(20dvh,calc(env(safe-area-inset-bottom)+0.75rem))] print:hidden"
    >
      <ul className="flex max-h-full flex-col gap-2 overflow-y-auto rounded-[1.875rem] border border-line bg-surface p-2 shadow-sm [scrollbar-width:none]">
        {shown.map((tab) => (
          <li key={tab.href} className="flex">
            <Link href={tab.href} aria-current={tab.active ? "page" : undefined} title={tab.label} className={dockEntry(tab.active)}>
              <Icon name={tab.icon} className="size-6" />
              <span className="sr-only">{tab.label}</span>
            </Link>
          </li>
        ))}
        {more.length > 0 && (
          <li className="flex">
            {/* Filled when the page is one of those under it, as iOS does with More. */}
            <button
              type="button"
              popoverTarget={menuId}
              title={t("more")}
              className={dockEntry(more.some((tab) => tab.active))}
            >
              <Icon name="more" className="size-6" />
              <span className="sr-only">{t("more")}</span>
            </button>
          </li>
        )}
      </ul>
      {more.length > 0 && (
        // Beside the dock, level with its bottom (globals.css), closed by a tap outside or Escape.
        <div ref={menu} id={menuId} popover="auto" className="dock-more rounded-3xl border border-line bg-surface p-2 text-fg shadow-lg">
          <ul className="flex flex-col gap-1">
            {more.map((tab) => (
              <li key={tab.href} className="flex">
                <Link
                  href={tab.href}
                  aria-current={tab.active ? "page" : undefined}
                  onClick={() => hideMenu(menu.current)}
                  className={`flex min-h-12 w-full items-center gap-3 rounded-2xl px-3 pr-5 font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                    tab.active ? "bg-brand text-on-brand" : "hover:bg-bg"
                  }`}
                >
                  <Icon name={tab.icon} className="size-6 shrink-0" />
                  <span>{tab.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
