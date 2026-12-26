"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Icon, type IconName } from "@/components/icons";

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

// iPhone Duo, outer display, in the installed app (lib/dock.ts): the same tabs as a dock in the
// column on the right, below the Dynamic Island and the status bar, as iOS does with tab bars
// there. Symbols only, as Apple's guidelines ask for vertical bars, with the name for screen
// readers. Hidden everywhere else (globals.css), and never printed.
type LinkTab = Tab & { href: string };

function SideDock({ label, tabs }: { label: string; tabs: LinkTab[] }) {
  const list = useRef<HTMLUListElement>(null);
  const active = useRef<HTMLAnchorElement>(null);
  const activeHref = tabs.find((t) => t.active)?.href;
  // With many tabs on a short screen the dock scrolls; keep the active one in view without
  // moving the page.
  useEffect(() => {
    const box = list.current;
    const item = active.current;
    if (!box || !item || box.scrollHeight <= box.clientHeight) return;
    box.scrollTop = item.offsetTop - (box.clientHeight - item.offsetHeight) / 2;
  }, [activeHref]);
  return (
    <nav
      aria-label={label}
      className="side-dock fixed inset-y-0 right-0 z-30 w-(--dock-width) flex-col items-center justify-center pt-[max(26dvh,calc(env(safe-area-inset-top)+0.75rem))] pb-[max(0.75rem,calc(env(safe-area-inset-bottom)+0.5rem))] print:hidden"
    >
      <ul
        ref={list}
        className="relative flex max-h-full flex-col gap-1 overflow-y-auto rounded-[1.75rem] border border-line bg-surface p-1.5 shadow-sm [scrollbar-width:none]"
      >
        {tabs.map((tab) => (
          <li key={tab.label} className="flex">
            <Link
              href={tab.href}
              ref={tab.active ? active : undefined}
              aria-current={tab.active ? "page" : undefined}
              title={tab.label}
              className={`flex size-12 items-center justify-center rounded-[1.1rem] transition-[background-color,transform] active:scale-95 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                tab.active ? "bg-brand text-on-brand" : "text-fg hover:bg-bg"
              }`}
            >
              <Icon name={tab.icon} className="size-6" />
              <span className="sr-only">{tab.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
