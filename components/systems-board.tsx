"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { openBuilder } from "@/components/system-builder";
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
          <div className="mt-5 flex flex-wrap gap-2.5">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onOpen(s);
              }}
              className="rounded-full bg-accent px-5 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
            >
              Test demo
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                openBuilder(s.code);
              }}
              className="rounded-full border border-line px-5 py-2.5 text-[13.5px] font-medium text-accent transition-colors hover:bg-[rgba(0,113,227,0.06)]"
            >
              Build yours →
            </button>
          </div>
        </div>
      </div>
    </motion.li>
  );
}

const FORM_ENDPOINT = "https://formsubmit.co/ajax/e2d4ca177d326de55c253ed9ade8f209";

const inputCls =
  "w-full rounded-xl border border-line bg-paper px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-muted focus:border-accent";

/* "Try it live" doesn't navigate anywhere — it asks who's knocking.
   The request lands in the inbox with the system name attached. */
function DemoRequestForm({ s, onBack }: { s: System; onBack: () => void }) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const payload = Object.fromEntries(new FormData(e.currentTarget).entries());
    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...payload,
          system: `${s.name} (${s.code})`,
          _subject: `Demo request — ${s.name} [${s.code}]`,
        }),
      });
      if (!res.ok) throw new Error("bad status");
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="py-4 text-center">
        <p className="text-[20px] font-semibold tracking-tight">Request sent.</p>
        <p className="mx-auto mt-2 max-w-[380px] text-[15px] text-muted">
          I&apos;ll personally set you up with {s.name} shortly — watch your inbox.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit}>
      <p className="text-[14.5px] leading-relaxed text-muted">
        Leave your details and I&apos;ll open the doors to{" "}
        <span className="font-semibold text-ink">{s.name}</span> for you.
      </p>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <input name="name" required placeholder="Your name" autoComplete="name" className={inputCls} />
        <input name="email" type="email" required placeholder="Email" autoComplete="email" className={inputCls} />
        <input name="company" placeholder="Company (optional)" className={inputCls} />
        <input name="phone" type="tel" placeholder="Phone (optional)" autoComplete="tel" className={inputCls} />
      </div>
      <textarea
        name="message"
        rows={3}
        placeholder="What would you use it for? (optional)"
        className={`${inputCls} mt-3 resize-y`}
      />
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Request access"}
        </button>
        <button
          type="button"
          onClick={onBack}
          className="rounded-full border border-line px-6 py-3 text-[15px] font-medium text-muted transition-colors hover:text-ink"
        >
          Back
        </button>
        {status === "error" && (
          <span className="text-[13.5px] text-[#c0392b]">
            Couldn&apos;t send — email{" "}
            <a className="underline" href="mailto:hello@victorcitroen.com">hello@victorcitroen.com</a>
          </span>
        )}
      </div>
    </form>
  );
}

/* Click-through modal: the system's film, a teaser that doesn't tell everything,
   and one clear next step. */
function SystemModal({ s, onClose }: { s: System; onClose: () => void }) {
  const reduce = useReducedMotion();
  const [view, setView] = useState<"teaser" | "form">("teaser");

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
          {view === "teaser" ? (
            <>
              <p className="mt-3 text-[16px] leading-relaxed text-muted">{s.teaser}</p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setView("form")}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Try it live <span aria-hidden>→</span>
                </button>
                <a
                  href="#contact"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-[15px] font-medium text-accent transition-colors hover:bg-[rgba(0,113,227,0.06)]"
                >
                  Ask me about it
                </a>
              </div>
            </>
          ) : (
            <div className="mt-4">
              <DemoRequestForm s={s} onBack={() => setView("teaser")} />
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* Apple-style bento with a travelling pulse: once the board scrolls into view,
   the cards come alive one after another in reading order — a serpent running
   PYTHIA → SAGA → … → TICKER, on desktop and mobile alike. Click for the film. */
export function SystemsBoard({ items }: { items: System[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { margin: "-12% 0px" });
  const [active, setActive] = useState(-1);
  const [selected, setSelected] = useState<System | null>(null);

  useEffect(() => {
    // Under reduced motion the pulse still travels (subtle border highlight,
    // no movement) — CardMedia separately keeps videos off via !reduce.
    if (!inView || selected) {
      setActive(-1);
      return;
    }
    setActive(0);
    const t = setInterval(() => setActive((a) => (a + 1) % items.length), STEP_MS);
    return () => clearInterval(t);
  }, [inView, items.length, selected]);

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
