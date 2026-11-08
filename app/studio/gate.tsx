"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { STUDIO_PASSCODE, UNLOCK_KEY } from "@/lib/studio";
import { Studio } from "./studio";

const EASE = [0.22, 1, 0.36, 1] as const;

export function StudioGate() {
  // Identical neutral tree on server + first client paint (no localStorage
  // during render) — flip to real state only after mount to avoid the
  // hydration blank-page trap this codebase has hit before.
  const [mounted, setMounted] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      if (window.localStorage.getItem(UNLOCK_KEY) === "1") setUnlocked(true);
    } catch {
      /* private mode — stay locked */
    }
  }, []);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (value.trim() === STUDIO_PASSCODE) {
      try {
        window.localStorage.setItem(UNLOCK_KEY, "1");
      } catch {
        /* ignore */
      }
      setUnlocked(true);
      setError(false);
    } else {
      setError(true);
    }
  }

  function lock() {
    try {
      window.localStorage.removeItem(UNLOCK_KEY);
    } catch {
      /* ignore */
    }
    setUnlocked(false);
    setValue("");
  }

  if (!mounted) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-line border-t-accent" />
      </main>
    );
  }

  if (unlocked) return <Studio onLock={lock} />;

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      {/* soft aurora, matching the homepage hero language */}
      <div className="vc-aurora vc-aurora-a pointer-events-none absolute" aria-hidden />
      <div className="vc-aurora vc-aurora-b pointer-events-none absolute" aria-hidden />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="relative w-full max-w-[420px] rounded-3xl border border-line bg-paper2/90 p-8 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.4)] backdrop-blur-xl sm:p-10"
      >
        <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-accent">
          Private
        </p>
        <h1 className="tracking-tighter2 mt-3 text-[28px] font-semibold leading-tight">
          Client Studio
        </h1>
        <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
          Victor&apos;s client-hunting &amp; deal command center. Enter the
          passcode to continue.
        </p>

        <form onSubmit={submit} className="mt-7">
          <input
            type="password"
            autoFocus
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setError(false);
            }}
            placeholder="Passcode"
            aria-label="Studio passcode"
            aria-invalid={error}
            className="w-full rounded-xl border border-line bg-paper2 px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-muted focus:border-accent"
          />
          {error && (
            <p className="mt-2 text-[13px] text-[#c0392b]">
              That passcode isn&apos;t right.
            </p>
          )}
          <button
            type="submit"
            className="mt-4 w-full rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-on-accent transition-colors hover:bg-[var(--accent-hover)]"
          >
            Unlock
          </button>
        </form>

        <a
          href="/"
          className="mt-6 inline-block text-[13px] text-muted transition-colors hover:text-ink"
        >
          ← Back to victorcitroen.com
        </a>
      </motion.div>
    </main>
  );
}
