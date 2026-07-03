"use client";

import { stack } from "@/lib/site-data";

export function LogoMarquee({ dark = false }: { dark?: boolean }) {
  const items = [...stack, ...stack];
  const pill = dark
    ? "border-[#3a3a3c] bg-[#262628] text-[#d2d2d7]"
    : "border-line bg-paper2 text-muted";
  return (
    <div className="vc-marquee vc-fade group relative w-full overflow-hidden py-2">
      <div className="vc-marquee-track flex w-max items-center gap-3">
        {items.map((t, i) => (
          <span
            key={i}
            className={`whitespace-nowrap rounded-full border px-4 py-2 text-[13px] font-medium ${pill}`}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
