"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { System } from "@/lib/site-data";

const EASE = [0.22, 1, 0.36, 1] as const;

function StatusMark({ status }: { status: System["status"] }) {
  const live = status === "LIVE";
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className={`h-[7px] w-[7px] rounded-full ${live ? "vc-dot bg-accent" : "bg-[#a1a1a6]"}`}
        aria-hidden
      />
      <span className={`font-tele text-[11px] uppercase ${live ? "text-accent" : "text-muted"}`}>
        {status}
      </span>
    </span>
  );
}

function Row({ s, i }: { s: System; i: number }) {
  const reduce = useReducedMotion();
  /* Same tree under reduced motion (see reveal.tsx) — zero duration, no offset. */
  const anim = {
    initial: { opacity: 0, y: reduce ? 0 : 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-8% 0px" } as const,
    transition: reduce ? { duration: 0 } : { duration: 0.6, ease: EASE, delay: (i % 4) * 0.05 },
  };

  return (
    <motion.li {...anim} className="group h-full">
      <div className="flex h-full flex-col rounded-3xl border border-line bg-paper2 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.22)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="font-tele text-[15px] font-semibold uppercase tracking-wide text-ink">
              {s.code}
            </div>
            <div className="mt-1 text-[12.5px] text-muted">{s.cat}</div>
          </div>
          <StatusMark status={s.status} />
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-muted">{s.desc}</p>
        <p className="mt-4 border-t border-line pt-4 text-[14.5px] leading-relaxed">
          <span className="font-tele mr-2 text-[10.5px] uppercase text-bronze">Learned</span>
          <span className="italic text-bronze">{s.lesson}</span>
        </p>
      </div>
    </motion.li>
  );
}

export function SystemsBoard({ items }: { items: System[] }) {
  return (
    <ul className="mt-12 grid list-none grid-cols-1 gap-5 sm:grid-cols-2">
      {items.map((s, i) => (
        <Row key={s.code} s={s} i={i} />
      ))}
    </ul>
  );
}
