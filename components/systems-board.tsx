"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { openBuilder } from "@/components/system-builder";
import type { System } from "@/lib/site-data";

const EASE = [0.22, 1, 0.36, 1] as const;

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

/* Compact tile — the systems ride the same belts as the tech stack.
   Hover pauses the belt (vc-marquee CSS); click opens the film. */
function BeltTile({
  s,
  onOpen,
  dup = false,
}: {
  s: System;
  onOpen: (s: System) => void;
  dup?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <div
      role={dup ? undefined : "button"}
      tabIndex={dup ? -1 : 0}
      aria-hidden={dup || undefined}
      aria-label={dup ? undefined : `Open ${s.name}`}
      onClick={() => onOpen(s)}
      onKeyDown={(e) => {
        if (!dup && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onOpen(s);
        }
      }}
      className={`group/tile w-[240px] shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-line bg-paper2 transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(206,169,108,0.55)] hover:shadow-[0_20px_48px_-24px_rgba(206,169,108,0.35)] sm:w-[280px] ${
        dup ? "vc-belt-dup" : ""
      }`}
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-paper">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={s.img}
          alt={dup ? "" : `${s.name} (${s.code})`}
          loading="lazy"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover/tile:scale-[1.04]"
        />
        {s.video && !reduce && (
          <video
            src={s.video}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover/tile:scale-[1.04]"
          />
        )}
        <div className="absolute right-3 top-3">
          <StatusMark status={s.status} />
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-baseline justify-between gap-2">
          <span className="truncate text-[14.5px] font-semibold tracking-tight text-ink">
            {s.name}
          </span>
          <span className="font-tele shrink-0 text-[9.5px] uppercase tracking-wide text-muted">
            {s.code}
          </span>
        </div>
        <p className="mt-1 text-[12.5px] text-muted">{s.cat}</p>
      </div>
    </div>
  );
}

function BeltRow({
  items,
  reverse = false,
  duration,
  onOpen,
}: {
  items: System[];
  reverse?: boolean;
  duration: string;
  onOpen: (s: System) => void;
}) {
  return (
    <div className="vc-marquee vc-live vc-fade relative w-full overflow-hidden py-2">
      <div
        className={`flex w-max items-stretch gap-5 ${
          reverse ? "vc-marquee-track-rev" : "vc-marquee-track"
        }`}
        style={{ animationDuration: duration }}
      >
        {items.map((s) => (
          <BeltTile key={s.code} s={s} onOpen={onOpen} />
        ))}
        {items.map((s) => (
          <BeltTile key={`${s.code}-dup`} s={s} onOpen={onOpen} dup />
        ))}
      </div>
    </div>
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
          className="rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-on-accent transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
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
   the bronze lesson, and one clear next step. */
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
        className="absolute inset-0 bg-[rgba(5,6,8,0.72)] backdrop-blur-md"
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
              <p className="mt-4 border-t border-line pt-4 text-[14px] leading-relaxed">
                <span className="font-tele mr-2 text-[10.5px] uppercase text-bronze">Learned</span>
                <span className="italic text-bronze">{s.lesson}</span>
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setView("form")}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-on-accent transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Try it live <span aria-hidden>→</span>
                </button>
                <a
                  href="#contact"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-[15px] font-medium text-accent transition-colors hover:bg-[rgba(206,169,108,0.06)]"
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

/* "Test demo" picker — choose the type of project, land on its film. */
function DemoPicker({
  items,
  onPick,
  onClose,
}: {
  items: System[];
  onPick: (s: System) => void;
  onClose: () => void;
}) {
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
      aria-label="Pick a project type"
    >
      <div
        className="absolute inset-0 bg-[rgba(5,6,8,0.72)] backdrop-blur-md"
        onClick={onClose}
        aria-hidden
      />
      <motion.div
        className="relative flex max-h-[82vh] w-full max-w-[560px] flex-col overflow-hidden rounded-3xl border border-line bg-paper2 shadow-[0_60px_140px_-40px_rgba(0,0,0,0.5)]"
        initial={reduce ? {} : { opacity: 0, y: 26, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? {} : { opacity: 0, y: 18, scale: 0.98 }}
        transition={{ duration: 0.35, ease: EASE }}
      >
        <div className="flex items-center justify-between border-b border-line px-7 py-5">
          <div>
            <h3 className="text-[20px] font-semibold tracking-tight">Test a demo</h3>
            <p className="mt-0.5 text-[13.5px] text-muted">Pick the type of project.</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-[16px] text-ink transition-colors hover:bg-paper2"
          >
            ✕
          </button>
        </div>
        <ul className="overflow-y-auto py-2">
          {items.map((s) => (
            <li key={s.code}>
              <button
                onClick={() => onPick(s)}
                className="group/row flex w-full items-center gap-4 px-7 py-3.5 text-left transition-colors hover:bg-[rgba(206,169,108,0.05)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.img}
                  alt=""
                  loading="lazy"
                  className="h-11 w-[72px] shrink-0 rounded-lg border border-line object-cover"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
                    {s.cat}
                  </span>
                  <span className="mt-0.5 block truncate text-[15.5px] font-semibold tracking-tight text-ink">
                    {s.name}
                  </span>
                </span>
                <span className="shrink-0 text-[15px] text-muted transition-transform duration-300 group-hover/row:translate-x-1 group-hover/row:text-accent">
                  →
                </span>
              </button>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}

/* The fleet on two counter-rotating belts — same motion language as the tech
   stack. Hover pauses, click opens the film; one CTA pair below serves all ten. */
export function SystemsBoard({ items }: { items: System[] }) {
  const [selected, setSelected] = useState<System | null>(null);
  const [picking, setPicking] = useState(false);

  const half = Math.ceil(items.length / 2);
  const rowA = items.slice(0, half);
  const rowB = items.slice(half);

  return (
    <>
      <div className="mt-12 space-y-4">
        <BeltRow items={rowA} duration="64s" onOpen={setSelected} />
        <BeltRow items={rowB} duration="72s" reverse onOpen={setSelected} />
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={() => setPicking(true)}
          className="rounded-full bg-accent px-7 py-3.5 text-[15px] font-medium text-on-accent transition-colors hover:bg-[var(--accent-hover)]"
        >
          Test demo
        </button>
        <button
          onClick={() => openBuilder()}
          className="rounded-full border border-line px-7 py-3.5 text-[15px] font-medium text-accent transition-colors hover:bg-[rgba(206,169,108,0.06)]"
        >
          Build yours →
        </button>
      </div>

      <AnimatePresence>
        {picking && (
          <DemoPicker
            items={items}
            onClose={() => setPicking(false)}
            onPick={(s) => {
              setPicking(false);
              setSelected(s);
            }}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {selected && <SystemModal s={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </>
  );
}
