"use client";

import { work } from "@/lib/site-data";

/* Apple-style horizontal gallery — image-first tiles, scroll-snap, drag to browse. */
export function WorkGallery() {
  return (
    <div className="vc-gallery -mx-6 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4">
      {work.map((w) => {
        const inner = (
          <figure className="h-full overflow-hidden rounded-2xl border border-line bg-paper2 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_50px_-26px_rgba(0,0,0,0.3)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={w.img}
              alt={w.title}
              loading="lazy"
              draggable={false}
              className="aspect-[100/72] w-full bg-white object-cover"
            />
            <figcaption className="p-4">
              <div className="text-[16px] font-semibold tracking-tight">
                {w.title}
                {w.href && <span className="ml-1.5 text-[13px] text-accent">↗</span>}
              </div>
              <div className="mt-1 text-[12px] text-muted">
                {w.loc} · <span className="text-accent">{w.ct}</span>
              </div>
            </figcaption>
          </figure>
        );
        return (
          <div key={w.title} className="w-[280px] shrink-0 snap-start sm:w-[320px]">
            {w.href ? (
              <a href={w.href} target="_blank" rel="noopener noreferrer" className="block h-full">
                {inner}
              </a>
            ) : (
              inner
            )}
          </div>
        );
      })}
    </div>
  );
}
