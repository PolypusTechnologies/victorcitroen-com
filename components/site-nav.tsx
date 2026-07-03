"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#systems", label: "Systems" },
  { href: "#proof", label: "Proof" },
  { href: "#about", label: "About" },
  { href: "#record", label: "Record" },
  { href: "#contact", label: "Contact" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-line bg-[rgba(9,13,21,0.82)] backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-13 max-w-[1100px] items-center justify-between px-6 py-3">
        <a href="#top" className="font-tele text-[14px] font-medium uppercase text-ice">
          VC<span className="text-signal">/</span>ZH
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] text-slate transition-colors hover:text-ice"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a
          href="/cv.pdf"
          className="rounded-md border border-line px-4 py-1.5 text-[12.5px] font-medium text-ice transition-colors hover:border-signal hover:text-signal"
        >
          CV
        </a>
      </nav>
    </header>
  );
}
