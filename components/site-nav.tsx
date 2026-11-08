"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const SYSTEMS_LINKS = [
  { href: "#systems", label: "Systems" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#record", label: "Record" },
  { href: "#contact", label: "Contact" },
];

const HOME_LINKS = [
  { href: "#studios", label: "Studios" },
  { href: "/systems", label: "AI Systems" },
  { href: "https://vccmedia.ch/", label: "VCC Media ↗", external: true },
  { href: "/systems#contact", label: "Contact" },
];

/* vccmedia.ch nav: thin all-caps wordmark left, spaced uppercase links,
   transparent over the hero, blurred panel once you scroll. */
export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The private /studio cockpit supplies its own chrome.
  if (pathname?.startsWith("/studio")) return null;

  const isHome = pathname === "/";
  const links = isHome ? HOME_LINKS : SYSTEMS_LINKS;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,border-color] duration-300 ${
        scrolled
          ? "border-b border-line bg-[rgba(8,9,11,0.72)] backdrop-blur-[14px]"
          : "border-b border-transparent bg-[linear-gradient(180deg,rgba(5,6,8,.55),rgba(5,6,8,0))] [text-shadow:0_1px_12px_rgba(0,0,0,.85)]"
      }`}
    >
      <nav className="flex h-16 items-center justify-between gap-5 px-[clamp(18px,3vw,40px)]">
        <a
          href={isHome ? "#top" : "/"}
          className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.28em]"
        >
          <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] opacity-90" aria-hidden>
            <circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" strokeWidth="1" opacity=".55" />
            <path d="M7 7.5 12 17l5-9.5" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Victor Citroën
        </a>
        <div className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              {...("external" in l && l.external ? { target: "_blank", rel: "noopener" } : {})}
              className="text-[11.5px] font-semibold uppercase tracking-[0.24em] text-ink/75 transition-colors hover:text-accent"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a
          href="/cv.pdf"
          className="rounded-full border border-line px-4 py-2 text-[11.5px] font-semibold uppercase tracking-[0.2em] text-ink transition-colors hover:border-accent hover:text-accent"
        >
          CV
        </a>
      </nav>
    </header>
  );
}
