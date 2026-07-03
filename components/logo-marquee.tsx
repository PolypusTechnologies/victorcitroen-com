"use client";

import { stackAI, stackEng } from "@/lib/site-data";

function Row({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="vc-marquee vc-fade group relative w-full overflow-hidden py-1">
      <div
        className={`flex w-max items-center gap-3 ${reverse ? "vc-marquee-track-rev" : "vc-marquee-track"}`}
      >
        {doubled.map((t, i) => (
          <span
            key={i}
            className="whitespace-nowrap rounded-full border border-line bg-paper2 px-4 py-2 text-[13px] font-medium text-muted"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/* The full working stack: AI models & tools on one belt, engineering and
   security on the other, counter-rotating. */
export function TechMarquee() {
  return (
    <div className="space-y-3">
      <Row items={stackAI} />
      <Row items={stackEng} reverse />
    </div>
  );
}
