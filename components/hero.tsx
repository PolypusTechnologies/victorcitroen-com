"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { systems } from "@/lib/site-data";

const EASE = [0.22, 1, 0.36, 1] as const;

/* One quiet telemetry line — cycles through the fleet. Static under reduced motion. */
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
    <p className="font-tele text-[12px] uppercase text-slate" aria-hidden>
      <span className="text-signal">▸</span> {s.code} — {s.cat} · {s.status}
    </p>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  /* Same tree under reduced motion (see reveal.tsx) — zero duration, no offset. */
  const rise = (i: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 26 },
    animate: { opacity: 1, y: 0 },
    transition: reduce ? { duration: 0 } : { duration: 0.9, ease: EASE, delay: 0.08 * i },
  });

  return (
    <header className="relative flex min-h-[92svh] flex-col justify-center overflow-hidden px-6">
      <div className="vc-grid pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <div
        className="pointer-events-none absolute -top-40 left-[-10%] -z-10 h-[560px] w-[720px] rounded-full"
        style={{ background: "radial-gradient(closest-side, rgba(110,168,255,0.09), transparent 70%)" }}
        aria-hidden
      />

      <div className="mx-auto w-full max-w-[1100px] pt-24 pb-16">
        <motion.p {...rise(0)} className="font-tele text-[12px] uppercase text-slate">
          Zürich · 47.3769° N, 8.5417° E
        </motion.p>

        <motion.h1
          {...rise(1)}
          className="font-display mt-6 text-[clamp(52px,10.5vw,148px)] font-bold uppercase leading-[0.94] text-ice"
        >
          Victor
          <br />
          Citroën
        </motion.h1>

        <motion.p {...rise(2)} className="font-tele mt-6 text-[clamp(13px,1.6vw,16px)] uppercase text-signal">
          AI Systems Builder &amp; Founder
        </motion.p>

        <motion.p {...rise(3)} className="mt-8 max-w-[560px] text-[clamp(18px,2.2vw,23px)] leading-[1.4] text-ice">
          I build AI systems, run them in the real world, and keep what they teach.
        </motion.p>

        <motion.div {...rise(4)} className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#systems"
            className="inline-flex items-center gap-2 rounded-md bg-signal px-6 py-3 text-[15px] font-medium text-void transition-transform hover:-translate-y-0.5"
          >
            See the systems <span aria-hidden>↓</span>
          </a>
          <a
            href="/cv.pdf"
            className="inline-flex items-center gap-2 rounded-md border border-line px-6 py-3 text-[15px] font-medium text-ice transition-colors hover:border-signal hover:text-signal"
          >
            Download CV
          </a>
        </motion.div>

        <motion.div {...rise(5)} className="mt-16 border-t border-line pt-5">
          <Telemetry />
        </motion.div>
      </div>
    </header>
  );
}
