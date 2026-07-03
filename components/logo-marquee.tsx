"use client";

import { stack } from "@/lib/site-data";

export function LogoMarquee() {
  const items = [...stack, ...stack];
  return (
    <div className="vc-marquee vc-fade group relative w-full overflow-hidden py-2">
      <div className="vc-marquee-track flex w-max items-center gap-3">
        {items.map((t, i) => (
          <span
            key={i}
            className="font-tele whitespace-nowrap rounded-md border border-line bg-panel px-4 py-2 text-[12px] uppercase text-slate"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
