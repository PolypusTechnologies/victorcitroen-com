"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { systems } from "@/lib/site-data";

const EASE = [0.22, 1, 0.36, 1] as const;

/* One quiet line that cycles through the fleet. Static under reduced motion. */
function Telemetry() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % systems.length), 2600);
    return () => clearInterval(t);
  }, [reduce]);
  const s = systems[i];
  return (
    <p className="font-tele text-[12px] uppercase text-muted" aria-hidden>
      <span className="text-accent">▸</span> {s.code} — {s.name} · {s.status}
    </p>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  /* Same tree under reduced motion (see reveal.tsx) — zero duration, no offset. */
  const rise = (i: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 22 },
    animate: { opacity: 1, y: 0 },
    transition: reduce ? { duration: 0 } : { duration: 0.8, ease: EASE, delay: 0.06 * i },
  });

  return (
    <header className="relative overflow-hidden px-6 pt-32 pb-16 text-center sm:pt-40">
      {/* generated hero render — subtle full-bleed backdrop */}
      <div
        className="pointer-events-none absolute inset-0 -z-20 bg-cover bg-center opacity-90"
        style={{
          backgroundImage: "url(/assets/hero.jpg)",
          maskImage: "radial-gradient(140% 95% at 50% 18%, #000 10%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(140% 95% at 50% 18%, #000 10%, transparent 80%)",
        }}
        aria-hidden
      />
      {/* white wash so the type stays crisp over the image */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "linear-gradient(to bottom, rgba(245,245,247,0.20) 0%, rgba(245,245,247,0.45) 50%, var(--paper) 100%)" }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full opacity-70"
        style={{ background: "radial-gradient(closest-side, rgba(0,113,227,0.12), transparent 70%)" }}
        aria-hidden
      />

      <div className="mx-auto max-w-[920px]">
        <motion.p
          {...rise(0)}
          className="mb-3 text-[13px] font-semibold uppercase tracking-[0.16em] text-accent"
        >
          AI Systems Builder &amp; Founder · Zürich
        </motion.p>
        <motion.h1
          {...rise(1)}
          className="tracking-tighter2 text-[clamp(56px,11vw,128px)] font-semibold leading-[0.92]"
        >
          Victor <span className="text-accent">Citroën</span>
        </motion.h1>
        <motion.p
          {...rise(2)}
          className="mx-auto mt-8 max-w-[640px] text-[clamp(19px,2.4vw,27px)] font-medium leading-[1.35] tracking-tight text-ink"
        >
          I build AI systems, run them in the real world, and keep what they teach.
        </motion.p>

        <motion.div {...rise(3)} className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#systems"
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
          >
            See the systems
            <span className="transition-transform group-hover:translate-y-0.5">↓</span>
          </a>
          <a
            href="/cv.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-[15px] font-medium text-accent transition-colors hover:bg-[rgba(0,113,227,0.06)]"
          >
            Download CV
          </a>
        </motion.div>

        <motion.div {...rise(4)} className="mx-auto mt-14 max-w-[560px] border-t border-line pt-5">
          <Telemetry />
        </motion.div>
      </div>
    </header>
  );
}
