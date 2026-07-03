"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { System } from "@/lib/site-data";

const EASE = [0.22, 1, 0.36, 1] as const;

function StatusMark({ status }: { status: System["status"] }) {
  const live = status === "LIVE";
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className={`h-[7px] w-[7px] rounded-full ${live ? "vc-dot bg-signal" : "bg-slate"}`}
        aria-hidden
      />
      <span className={`font-tele text-[11px] uppercase ${live ? "text-signal" : "text-slate"}`}>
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
    <motion.li
      {...anim}
      className="group border-b border-line transition-colors hover:bg-panel"
    >
      <div className="grid grid-cols-1 gap-x-8 gap-y-3 px-4 py-7 sm:grid-cols-[180px_1fr] sm:px-6">
        <div className="flex items-start justify-between gap-4 sm:flex-col sm:justify-start sm:gap-3">
          <div>
            <div className="font-tele text-[16px] font-medium uppercase text-ice transition-colors group-hover:text-signal">
              {s.code}
            </div>
            <div className="mt-1 text-[12.5px] text-slate">{s.cat}</div>
          </div>
          <StatusMark status={s.status} />
        </div>
        <div>
          <p className="max-w-[640px] text-[15.5px] leading-relaxed text-slate">
            <span className="text-ice">{s.desc.split(" — ")[0]}</span>
            {s.desc.includes(" — ") ? ` — ${s.desc.split(" — ").slice(1).join(" — ")}` : ""}
          </p>
          <p className="mt-3 max-w-[640px] text-[15px] leading-relaxed">
            <span className="font-tele mr-2 text-[11px] uppercase text-brass">Learned</span>
            <span className="italic text-brass">{s.lesson}</span>
          </p>
        </div>
      </div>
    </motion.li>
  );
}

export function SystemsBoard({ items }: { items: System[] }) {
  return (
    <ul className="mt-12 list-none border-t border-line">
      {items.map((s, i) => (
        <Row key={s.code} s={s} i={i} />
      ))}
    </ul>
  );
}
