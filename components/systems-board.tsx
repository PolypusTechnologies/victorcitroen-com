"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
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

function Card({
  s,
  i,
  active,
  onOpen,
}: {
  s: System;
  i: number;
  active: boolean;
  onOpen: (s: System) => void;
}) {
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
        role="button"
        tabIndex={0}
        aria-label={`Open ${s.name}`}
        onClick={() => onOpen(s)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen(s);
          }
        }}
        className={`flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border bg-paper2 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_64px_-30px_rgba(0,0,0,0.25)] ${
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

/* Click-through modal: the system's film, a teaser that doesn't tell everything,
   and one clear next step. */
function SystemModal({ s, onClose }: { s: System; onClose: () => void }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
      initial={{ opacity: reduce ? 1 : 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: reduce ? 1 : 0 }}
      transition={{ duration: 0.25 }}
      aria-modal="true"
      role="dialog"
      aria-label={s.name}
    >
      <div
        className="absolute inset-0 bg-[rgba(29,29,31,0.45)] backdrop-blur-md"
        onClick={onClose}
        aria-hidden
      />
      <motion.div
        className="relative w-full max-w-[680px] overflow-hidden rounded-3xl border border-line bg-paper2 shadow-[0_60px_140px_-40px_rgba(0,0,0,0.5)]"
        initial={reduce ? {} : { opacity: 0, y: 26, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? {} : { opacity: 0, y: 18, scale: 0.98 }}
        transition={{ duration: 0.35, ease: EASE }}
      >
        <div className="relative bg-paper">
          {s.video ? (
            <video
              src={s.video}
              autoPlay
              muted
              loop
              playsInline
              poster={s.img}
              className="aspect-[16/9] w-full object-cover"
            />
          ) : (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={s.img} alt={s.name} className="aspect-[16/9] w-full object-cover" />
          )}
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-paper/85 text-[16px] text-ink backdrop-blur-sm transition-colors hover:bg-paper"
          >
            ✕
          </button>
          <div className="absolute left-4 top-4">
            <StatusMark status={s.status} />
          </div>
        </div>
        <div className="p-7 sm:p-8">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-[24px] font-semibold tracking-tight">{s.name}</h3>
            <span className="font-tele text-[11px] uppercase tracking-wide text-muted">{s.code}</span>
          </div>
          <p className="mt-3 text-[16px] leading-relaxed text-muted">{s.teaser}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {s.demo && (
              <a
                href={s.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
              >
                Try it live <span aria-hidden>↗</span>
              </a>
            )}
            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-[15px] font-medium text-accent transition-colors hover:bg-[rgba(0,113,227,0.06)]"
            >
              {s.demo ? "Ask me about it" : "Learn more — ask me"}
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* Apple-style bento with a travelling pulse: once the board scrolls into view,
   the cards come alive one after another in reading order — a serpent running
   PYTHIA → SAGA → … → TICKER, on desktop and mobile alike. Click for the film. */
export function SystemsBoard({ items }: { items: System[] }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { margin: "-12% 0px" });
  const [active, setActive] = useState(-1);
  const [selected, setSelected] = useState<System | null>(null);

  useEffect(() => {
    if (!inView || reduce || selected) {
      setActive(-1);
      return;
    }
    setActive(0);
    const t = setInterval(() => setActive((a) => (a + 1) % items.length), STEP_MS);
    return () => clearInterval(t);
  }, [inView, reduce, items.length, selected]);

  return (
    <>
      <ul ref={ref} className="mt-12 grid list-none grid-cols-1 gap-5 sm:grid-cols-6">
        {items.map((s, i) => (
          <Card key={s.code} s={s} i={i} active={i === active} onOpen={setSelected} />
        ))}
      </ul>
      <AnimatePresence>
        {selected && <SystemModal s={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </>
  );
}
