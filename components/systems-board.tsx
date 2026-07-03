"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import type { System } from "@/lib/site-data";

const EASE = [0.22, 1, 0.36, 1] as const;
const STEP_MS = 3200; // one 3s loop per card, then the pulse moves on

function StatusMark({ status }: { status: System["status"] }) {
  const live = status === "LIVE";
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/80 px-3 py-1 backdrop-blur-sm">
      <span
        className={`h-[6px] w-[6px] rounded-full ${live ? "vc-dot bg-accent" : "bg-[#a1a1a6]"}`}
        aria-hidden
      />
      <span className={`font-tele text-[10.5px] uppercase ${live ? "text-accent" : "text-muted"}`}>
        {status}
      </span>
    </span>
  );
}

/* Still by default; comes alive as a muted 3s loop while it holds the serpent
   pulse (or is hovered on desktop). Reduced motion keeps stills. */
function CardMedia({ s, active }: { s: System; active: boolean }) {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const showVideo = Boolean(s.video) && !reduce && (active || hovered);

  return (
    <div
      className="relative overflow-hidden bg-paper"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={s.img}
        alt={`${s.name} (${s.code})`}
        loading="lazy"
        className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
          s.featured ? "aspect-[16/9]" : "aspect-[16/10]"
        }`}
      />
      {showVideo && (
        <video
          src={s.video}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div className="absolute right-4 top-4">
        <StatusMark status={s.status} />
      </div>
    </div>
  );
}

function Card({ s, i, active }: { s: System; i: number; active: boolean }) {
  const reduce = useReducedMotion();
  /* Same tree under reduced motion (see reveal.tsx) — zero duration, no offset. */
  const anim = {
    initial: { opacity: 0, y: reduce ? 0 : 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-8% 0px" } as const,
    transition: reduce ? { duration: 0 } : { duration: 0.6, ease: EASE, delay: (i % 3) * 0.05 },
  };

  return (
    <motion.li
      {...anim}
      className={`group h-full ${s.featured ? "sm:col-span-3" : "sm:col-span-2"}`}
    >
      <div
        className={`flex h-full flex-col overflow-hidden rounded-3xl border bg-paper2 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_64px_-30px_rgba(0,0,0,0.25)] ${
          active
            ? "-translate-y-1 border-[rgba(0,113,227,0.55)] shadow-[0_28px_64px_-28px_rgba(0,113,227,0.35)]"
            : "border-line"
        }`}
      >
        <CardMedia s={s} active={active} />
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-[18px] font-semibold tracking-tight text-ink">{s.name}</span>
            <span className="font-tele text-[10.5px] uppercase tracking-wide text-muted">{s.code}</span>
          </div>
          <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{s.desc}</p>
          <p className="mt-auto border-t border-line pt-4 text-[14px] leading-relaxed">
            <span className="font-tele mr-2 text-[10.5px] uppercase text-bronze">Learned</span>
            <span className="italic text-bronze">{s.lesson}</span>
          </p>
        </div>
      </div>
    </motion.li>
  );
}

/* Apple-style bento with a travelling pulse: once the board scrolls into view,
   the cards come alive one after another in reading order — a serpent running
   PYTHIA → SAGA → … → TICKER, on desktop and mobile alike. */
export function SystemsBoard({ items }: { items: System[] }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { margin: "-12% 0px" });
  const [active, setActive] = useState(-1);

  useEffect(() => {
    if (!inView || reduce) {
      setActive(-1);
      return;
    }
    setActive(0);
    const t = setInterval(() => setActive((a) => (a + 1) % items.length), STEP_MS);
    return () => clearInterval(t);
  }, [inView, reduce, items.length]);

  return (
    <ul ref={ref} className="mt-12 grid list-none grid-cols-1 gap-5 sm:grid-cols-6">
      {items.map((s, i) => (
        <Card key={s.code} s={s} i={i} active={i === active} />
      ))}
    </ul>
  );
}
