"use client";

import { motion, useReducedMotion } from "framer-motion";
import { NeuralField } from "@/components/neural-field";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  /* Same tree under reduced motion (see reveal.tsx) — zero duration, no offset. */
  const rise = (i: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 22 },
    animate: { opacity: 1, y: 0 },
    transition: reduce ? { duration: 0 } : { duration: 0.8, ease: EASE, delay: 0.06 * i },
  });

  return (
    <header className="relative overflow-hidden px-6 pt-36 pb-24 text-center sm:pt-44 sm:pb-28">
      {/* generated circuit render — faint depth layer */}
      <div
        className="pointer-events-none absolute inset-0 -z-30 bg-cover bg-center opacity-70"
        style={{
          backgroundImage: "url(/assets/hero-tech.jpg)",
          maskImage: "radial-gradient(140% 95% at 50% 18%, #000 10%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(140% 95% at 50% 18%, #000 10%, transparent 80%)",
        }}
        aria-hidden
      />
      {/* the living neural field — nodes, synapses and signals; follows the cursor */}
      <div className="pointer-events-none absolute inset-0 -z-20" aria-hidden>
        <NeuralField />
      </div>
      {/* white wash so the type stays crisp over the motion */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(90% 62% at 50% 44%, rgba(245,245,247,0.55) 0%, rgba(245,245,247,0.18) 62%, rgba(245,245,247,0) 100%)" }}
        aria-hidden
      />
      {/* slow-drifting aurora */}
      <div className="vc-aurora vc-aurora-a pointer-events-none absolute -z-10" aria-hidden />
      <div className="vc-aurora vc-aurora-b pointer-events-none absolute -z-10" aria-hidden />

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
            className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/60 px-6 py-3 text-[15px] font-medium text-accent backdrop-blur-sm transition-colors hover:bg-[rgba(0,113,227,0.06)]"
          >
            Download CV
          </a>
        </motion.div>
      </div>
    </header>
  );
}
