"use client";

import { motion, useReducedMotion } from "framer-motion";
import { NeuralField } from "@/components/neural-field";
import { openBuilder } from "@/components/system-builder";

const EASE = [0.22, 1, 0.36, 1] as const;

/* SWADS-style framed showreel: the 30s systems trailer, LIVE-badge, muted
   autoplay loop with a tap-for-sound toggle. Cut from the systems' own films. */
function ShowreelCard() {
  return (
    <div className="relative overflow-hidden rounded-[14px] border border-line bg-black shadow-[0_40px_110px_-40px_rgba(0,0,0,0.45)]">
      <video
        src="/assets/vc-trailer.mp4?v=6"
        poster="/assets/vc-trailer-poster.jpg?v=6"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="aspect-video w-full object-cover"
      />
      <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-black/60 px-3.5 py-1.5 backdrop-blur-sm">
        <span className="vc-dot inline-block h-2 w-2 rounded-full bg-accent" />
        <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
          Showreel · 10 systems
        </span>
      </div>
    </div>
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
    <header className="relative overflow-hidden border-b border-line px-[clamp(20px,5vw,64px)] pb-24 pt-32 sm:pb-28 sm:pt-40">
      {/* the living neural field — gold nodes and signals; follows the cursor */}
      <div className="pointer-events-none absolute inset-0 -z-20 opacity-70" aria-hidden>
        <NeuralField />
      </div>
      {/* dark wash so the type stays crisp over the motion */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(80% 70% at 30% 50%, rgba(8,9,11,0.82) 0%, rgba(8,9,11,0.4) 60%, rgba(8,9,11,0) 100%)" }}
        aria-hidden
      />
      <div className="vc-aurora vc-aurora-a pointer-events-none absolute -z-10" aria-hidden />

      {/* story left, live showreel right (stacked on mobile) */}
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div>
          <motion.p {...rise(0)} className="snum">
            00 — AI Systems Builder &amp; Founder · Zürich
          </motion.p>
          <motion.h1
            {...rise(1)}
            className="disp text-[clamp(52px,8.4vw,104px)] font-medium leading-[0.95] tracking-[-0.03em]"
          >
            Victor <span className="serif-it text-accent">Citroën</span>
          </motion.h1>
          <motion.p
            {...rise(2)}
            className="mt-7 max-w-[520px] text-[clamp(18px,2.1vw,24px)] leading-[1.4] tracking-[-0.01em] text-ink/90"
          >
            I build AI systems, run them in the real world, and keep what they teach.
          </motion.p>

          <motion.div {...rise(3)} className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#systems" className="btn-outline">
              See the systems <span aria-hidden>↓</span>
            </a>
            <button onClick={() => openBuilder()} className="btn-gold">
              Build your AI system ✦
            </button>
          </motion.div>
        </div>

        <motion.div {...rise(4)} className="mx-auto w-full max-w-[760px] lg:mx-0 lg:max-w-none">
          <ShowreelCard />
          <button
            onClick={() => openBuilder()}
            className="mt-4 w-full rounded-[3px] border border-line py-3.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] sm:text-[11.5px] sm:tracking-[0.22em] text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Request a demo · Build your AI system →
          </button>
        </motion.div>
      </div>
    </header>
  );
}
