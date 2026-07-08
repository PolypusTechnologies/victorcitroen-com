"use client";

import type { CSSProperties } from "react";
import { belts, type Item } from "@/lib/partners";

function Glyph({ item }: { item: Item }) {
  if (item.path) {
    return (
      <svg viewBox="0 0 24 24" width={16} height={16} fill="currentColor" aria-hidden className="shrink-0">
        <path d={item.path} />
      </svg>
    );
  }
  if (item.emoji) {
    return <span className="text-[14px] leading-none shrink-0">{item.emoji}</span>;
  }
  return <span className="text-[10px] font-bold uppercase leading-none tracking-tight shrink-0">{item.mono}</span>;
}

function Pill({ item }: { item: Item }) {
  return (
    <span
      style={{ "--bh": item.hex } as CSSProperties}
      className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-paper2 px-3.5 py-2 text-[13px] font-medium text-muted transition-colors duration-300 hover:border-ink/25 hover:text-ink"
    >
      <span className="grid h-[18px] w-[18px] place-items-center text-muted transition-colors duration-300 group-hover:text-[var(--bh)]">
        <Glyph item={item} />
      </span>
      {item.name}
    </span>
  );
}

function Belt({ label, items, reverse, speed }: (typeof belts)[number]) {
  const doubled = [...items, ...items];
  return (
    <div className="flex items-center gap-4">
      <span className="hidden w-[132px] shrink-0 text-right text-[11px] uppercase tracking-[0.12em] text-muted/70 sm:block">
        {label}
      </span>
      <div className="vc-marquee vc-fade relative min-w-0 flex-1 overflow-hidden py-1">
        <div
          className={`flex w-max items-center gap-3 ${reverse ? "vc-marquee-track-rev" : "vc-marquee-track"}`}
          style={{ animationDuration: `${speed}s` }}
        >
          {doubled.map((it, i) => (
            <Pill key={`${it.name}-${i}`} item={it} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* "Built with" — the full stack across four counter-rotating logo belts. */
export function PartnersMarquee() {
  return (
    <div className="space-y-3">
      {belts.map((b) => (
        <Belt key={b.label} {...b} />
      ))}
    </div>
  );
}
