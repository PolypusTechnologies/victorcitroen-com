"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { NeuralField } from "@/components/neural-field";
import { openBuilder } from "@/components/system-builder";

const EASE = [0.22, 1, 0.36, 1] as const;

/* SWADS-style framed showreel: the 30s systems trailer, LIVE-badge, muted
   autoplay loop with a tap-for-sound toggle. Cut from the systems' own films. */
function ShowreelCard() {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  return (
    <div className="relative overflow-hidden rounded-3xl border border-line bg-ink shadow-[0_40px_110px_-40px_rgba(0,0,0,0.45)]">
      <video
        ref={ref}
        src="/assets/vc-trailer.mp4?v=4"
        poster="/assets/vc-trailer-poster.jpg?v=4"
        autoPlay
        muted={muted}
        loop
        playsInline
        preload="metadata"
        className="aspect-video w-full object-cover"
      />
      <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-black/60 px-3.5 py-1.5 backdrop-blur-sm">
        <span className="vc-dot inline-block h-2 w-2 rounded-full bg-accent" />
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
          Showreel · 10 systems
        </span>
      </div>
      <button
        onClick={() => {
          setMuted((m) => !m);
          ref.current?.play().catch(() => {});
        }}
        aria-label={muted ? "Unmute showreel" : "Mute showreel"}
        className="absolute bottom-4 right-4 rounded-full bg-black/60 px-4 py-2 text-[12px] font-medium text-white backdrop-blur-sm transition-colors hover:bg-black/75"
      >
        {muted ? "🔊 Sound on" : "🔇 Mute"}
      </button>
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

      {/* SWADS-style split: story left, live showreel right (stacked on mobile) */}
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:text-left">
        <div>
          <motion.p
            {...rise(0)}
            className="mb-3 text-[13px] font-semibold uppercase tracking-[0.16em] text-accent"
          >
            AI Systems Builder &amp; Founder · Zürich
          </motion.p>
          <motion.h1
            {...rise(1)}
            className="tracking-tighter2 text-[clamp(56px,9vw,108px)] font-semibold leading-[0.92]"
          >
            Victor <span className="text-accent">Citroën</span>
          </motion.h1>
          <motion.p
            {...rise(2)}
            className="mx-auto mt-8 max-w-[640px] text-[clamp(19px,2.4vw,27px)] font-medium leading-[1.35] tracking-tight text-ink lg:mx-0 lg:max-w-[520px]"
          >
            I build AI systems, run them in the real world, and keep what they teach.
          </motion.p>

          <motion.div
            {...rise(3)}
            className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <a
              href="#systems"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
            >
              See the systems
              <span className="transition-transform group-hover:translate-y-0.5">↓</span>
            </a>
            <button
              onClick={() => openBuilder()}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/60 px-6 py-3 text-[15px] font-medium text-accent backdrop-blur-sm transition-colors hover:bg-[rgba(0,113,227,0.06)]"
            >
              Build your AI system ✦
            </button>
          </motion.div>
        </div>

        <motion.div {...rise(4)} className="mx-auto w-full max-w-[760px] lg:mx-0 lg:max-w-none">
          <ShowreelCard />
          <button
            onClick={() => openBuilder()}
            className="mt-4 w-full rounded-full bg-ink py-3.5 text-[15px] font-medium text-white transition-opacity hover:opacity-90"
          >
            Request a demo · Build your AI system →
          </button>
        </motion.div>
      </div>
    </header>
  );
}
