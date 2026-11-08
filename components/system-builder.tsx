"use client";

/* ===== Build-your-AI-system — playful drag-and-drop configurator =====
   Clients compose their dream system from real capability modules (drag onto
   the blueprint, or tap to add), then leave contact details. The composition
   lands in the inbox as a structured brief. Open from anywhere via:
   window.dispatchEvent(new CustomEvent("open-builder", { detail: { seed?: string } })) */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;
const FORM_ENDPOINT = "https://formsubmit.co/ajax/e2d4ca177d326de55c253ed9ade8f209";

type Module = { id: string; icon: string; name: string; blurb: string };
type Group = { title: string; tint: string; modules: Module[] };

const GROUPS: Group[] = [
  {
    title: "AI Core",
    tint: "#cea96c",
    modules: [
      { id: "agent", icon: "🤖", name: "AI Agent", blurb: "an autonomous worker that acts for you" },
      { id: "multiagent", icon: "🕸️", name: "Multi-Agent Team", blurb: "agents that coordinate on big jobs" },
      { id: "brain", icon: "🧠", name: "LLM Brain", blurb: "Claude/GPT reasoning at the center" },
      { id: "rag", icon: "📚", name: "Knowledge Base (RAG)", blurb: "answers from your own documents" },
      { id: "vision", icon: "👁️", name: "Vision / OCR", blurb: "reads images, PDFs and screens" },
      { id: "voice", icon: "🎙️", name: "Voice & Speech", blurb: "talks and listens, any language" },
      { id: "translate", icon: "🌐", name: "Translation", blurb: "every language, on the fly" },
      { id: "memory", icon: "🧬", name: "Long-term Memory", blurb: "remembers every conversation" },
    ],
  },
  {
    title: "Data & Intelligence",
    tint: "#0a9396",
    modules: [
      { id: "scraper", icon: "⛏️", name: "Web Scraper", blurb: "harvests leads & market data" },
      { id: "pipeline", icon: "🔀", name: "Data Pipeline", blurb: "collects, cleans, stores" },
      { id: "dashboard", icon: "📊", name: "Analytics Dashboard", blurb: "your numbers, live" },
      { id: "signals", icon: "📡", name: "Market Signals", blurb: "real-time monitoring & alerts" },
      { id: "reports", icon: "📄", name: "Auto-Reports", blurb: "PDFs & letters that write themselves" },
      { id: "database", icon: "🗄️", name: "Database", blurb: "Supabase/Postgres, your data home" },
      { id: "forecast", icon: "🔮", name: "Forecasting / ML", blurb: "predicts trends from your history" },
      { id: "search", icon: "🔎", name: "Smart Search", blurb: "semantic search across everything" },
    ],
  },
  {
    title: "Automation",
    tint: "#9d4edd",
    modules: [
      { id: "workflows", icon: "⚙️", name: "Workflow Engine", blurb: "n8n-style pipelines end to end" },
      { id: "email", icon: "✉️", name: "Email Automation", blurb: "outreach, replies, digests" },
      { id: "telegram", icon: "📲", name: "Telegram / WhatsApp Bot", blurb: "your system in your pocket" },
      { id: "scheduler", icon: "⏰", name: "Scheduler & Watchdog", blurb: "runs 24/7, tells you if it breaks" },
      { id: "integrations", icon: "🔌", name: "API Integrations", blurb: "connects the tools you already use" },
      { id: "docs", icon: "📑", name: "Document Automation", blurb: "contracts, invoices, forms — signed" },
      { id: "calendar", icon: "📅", name: "Calendar & Booking", blurb: "schedules and reminders itself" },
      { id: "alerts", icon: "🔔", name: "Alerts & Notifications", blurb: "the right ping at the right moment" },
    ],
  },
  {
    title: "Media & Content",
    tint: "#e85d75",
    modules: [
      { id: "video", icon: "🎬", name: "AI Video Engine", blurb: "story videos & ads at scale" },
      { id: "imagery", icon: "🖼️", name: "AI Imagery", blurb: "product photos & campaign art" },
      { id: "copy", icon: "✍️", name: "Content Writer", blurb: "brand-locked copy, multilingual" },
      { id: "social", icon: "📣", name: "Social Pipeline", blurb: "publish everywhere, on schedule" },
      { id: "avatar", icon: "🧑‍💼", name: "AI Avatar / Presenter", blurb: "a face & voice for your brand" },
      { id: "music", icon: "🎵", name: "Audio & Music", blurb: "voiceovers, jingles, podcasts" },
    ],
  },
  {
    title: "Commerce & Clients",
    tint: "#c9a227",
    modules: [
      { id: "store", icon: "🛍️", name: "Storefront", blurb: "shop with AI-built catalog" },
      { id: "crm", icon: "🗂️", name: "CRM & Pipeline", blurb: "leads to deals, tracked" },
      { id: "tickets", icon: "🎟️", name: "Event & Ticketing", blurb: "RSVP, wallet passes, door scan" },
      { id: "payments", icon: "💳", name: "Payments", blurb: "Stripe/Twint, subscriptions" },
      { id: "concierge", icon: "💬", name: "AI Concierge", blurb: "site chat that actually helps" },
      { id: "booking", icon: "🛎️", name: "Bookings & Reservations", blurb: "tables, rooms, appointments" },
      { id: "loyalty", icon: "🎁", name: "Loyalty & Rewards", blurb: "keep customers coming back" },
    ],
  },
  {
    title: "Trust & Infrastructure",
    tint: "#3d7a5a",
    modules: [
      { id: "auth", icon: "🔐", name: "Login & Accounts", blurb: "secure sign-in, roles, teams" },
      { id: "gdpr", icon: "🛡️", name: "GDPR / Compliance", blurb: "PII redaction, audit logs, EU data" },
      { id: "hosting", icon: "☁️", name: "Hosting & Deploy", blurb: "runs on your cloud, we set it up" },
      { id: "website", icon: "🌍", name: "Website / Landing", blurb: "a home for your system online" },
      { id: "monitoring", icon: "📈", name: "Monitoring & Uptime", blurb: "we watch it so you don't have to" },
    ],
  },
];

const ALL = GROUPS.flatMap((g) => g.modules.map((m) => ({ ...m, tint: g.tint })));
const byId = (id: string) => ALL.find((m) => m.id === id);

/* Card-code → suggested starter modules, so "Build yours" feels personal. */
const SEEDS: Record<string, string[]> = {
  PYTHIA: ["brain", "signals", "dashboard", "telegram"],
  SAGA: ["video", "copy", "workflows"],
  SENTINEL: ["agent", "telegram", "scheduler"],
  HERMES: ["email", "integrations", "dashboard"],
  BEACON: ["crm", "scraper", "dashboard"],
  ATRIUM: ["tickets", "crm", "email"],
  PULSE: ["scraper", "pipeline", "dashboard"],
  QUARRY: ["scraper", "crm", "email"],
  ATELIER: ["store", "imagery", "copy"],
  TICKER: ["signals", "pipeline", "telegram"],
};

export function SystemBuilder() {
  const [open, setOpen] = useState(false);
  const [seed, setSeed] = useState<string | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [dragOver, setDragOver] = useState(false);
  const [filter, setFilter] = useState<string>("All");

  // Palette scroll + up/down affordances.
  const paletteRef = useRef<HTMLDivElement>(null);
  const [canUp, setCanUp] = useState(false);
  const [canDown, setCanDown] = useState(false);
  const syncArrows = useCallback(() => {
    const el = paletteRef.current;
    if (!el) return;
    setCanUp(el.scrollTop > 8);
    setCanDown(el.scrollTop + el.clientHeight < el.scrollHeight - 8);
  }, []);
  const nudge = useCallback((dir: 1 | -1) => {
    const el = paletteRef.current;
    if (!el) return;
    el.scrollBy({ top: dir * Math.max(220, el.clientHeight * 0.7), behavior: "smooth" });
  }, []);
  useEffect(() => {
    if (open && step === 1) {
      // Let layout settle, then measure.
      const t = setTimeout(syncArrows, 60);
      return () => clearTimeout(t);
    }
  }, [open, step, filter, picked, syncArrows]);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const s = (e as CustomEvent).detail?.seed as string | undefined;
      setSeed(s || null);
      setPicked(s && SEEDS[s] ? [...SEEDS[s]] : []);
      setStep(1);
      setStatus("idle");
      setFilter("All");
      setOpen(true);
    };
    window.addEventListener("open-builder", onOpen);
    return () => window.removeEventListener("open-builder", onOpen);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    if (open) {
      window.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const add = useCallback((id: string) => {
    setPicked((p) => (p.includes(id) ? p : [...p, id]));
  }, []);
  const remove = useCallback((id: string) => {
    setPicked((p) => p.filter((x) => x !== id));
  }, []);

  const pickedModules = useMemo(() => picked.map(byId).filter(Boolean) as (Module & { tint: string })[], [picked]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `🧩 System Builder — ${data.name || "new brief"}${seed ? ` (inspired by ${seed})` : ""}`,
          modules: pickedModules.map((m) => m.name).join(", "),
          inspiredBy: seed || "—",
          ...data,
        }),
      });
      if (!res.ok) throw new Error();
      setStep(3);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[80] flex items-end justify-center bg-[rgba(5,6,8,0.72)] backdrop-blur-md sm:items-center sm:p-6"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.4, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[94vh] w-full max-w-[1060px] flex-col overflow-hidden rounded-t-3xl border border-line bg-paper sm:rounded-3xl"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-line px-6 py-4 sm:px-8">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                  System Builder{seed ? ` · inspired by ${seed}` : ""}
                </p>
                <h2 className="mt-0.5 text-[17px] font-semibold tracking-tight sm:text-[20px]">
                  {step === 1 && "Design your AI system"}
                  {step === 2 && "Almost there — where do we send the plan?"}
                  {step === 3 && "Brief received"}
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <div className="hidden items-center gap-1.5 sm:flex">
                  {[1, 2, 3].map((s) => (
                    <span
                      key={s}
                      className={`h-1.5 rounded-full transition-all ${step >= s ? "w-6 bg-accent" : "w-3 bg-line"}`}
                    />
                  ))}
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-[15px] text-muted transition-colors hover:text-ink"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Step 1 — compose. The grid uses explicit minmax(0,1fr) rows so each
                column gets a BOUNDED height — that's what lets the inner
                overflow-y-auto actually scroll (auto rows grow to content and
                break scrolling). Mobile: blueprint on top, palette below. */}
            {step === 1 && (
              <div className="flex min-h-0 flex-1 flex-col overflow-hidden sm:grid sm:grid-cols-[360px_1fr] sm:grid-rows-[minmax(0,1fr)]">
                {/* ===== Palette column (flex-1 on mobile so it fills + scrolls; grid handles it on desktop) ===== */}
                <div className="relative order-2 flex min-h-0 flex-1 flex-col border-t border-line sm:order-none sm:flex-none sm:border-r sm:border-t-0">
                  <div className="px-5 pt-3 sm:pt-4">
                    <p className="hidden text-[13px] text-muted sm:block">
                      Tap a module to add it — or drag it onto the blueprint. Use the filters to jump around.
                    </p>
                    {/* Category jump chips */}
                    <div className="mt-0 flex flex-wrap gap-1.5 pb-2.5 sm:mt-3 sm:pb-3">
                      {["All", ...GROUPS.map((g) => g.title)].map((c) => (
                        <button
                          key={c}
                          onClick={() => {
                            setFilter(c);
                            paletteRef.current?.scrollTo({ top: 0 });
                          }}
                          className={`rounded-full border px-3 py-1 text-[11.5px] font-medium transition-colors ${
                            filter === c
                              ? "border-accent bg-[rgba(206,169,108,0.08)] text-accent"
                              : "border-line text-muted hover:text-ink"
                          }`}
                        >
                          {c === "All" ? "All modules" : c.replace(" & Intelligence", "").replace(" & Content", "").replace(" & Clients", "").replace(" & Infrastructure", "")}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Scrollable module list */}
                  <div ref={paletteRef} onScroll={syncArrows} className="min-h-0 flex-1 overflow-y-auto px-5 pb-6 pt-1">
                    {GROUPS.filter((g) => filter === "All" || g.title === filter).map((g) => (
                      <div key={g.title} className="mb-5">
                        <p className="mb-2 text-[10.5px] font-semibold uppercase tracking-[0.14em]" style={{ color: g.tint }}>
                          {g.title}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {g.modules.map((m) => {
                            const used = picked.includes(m.id);
                            return (
                              <button
                                key={m.id}
                                draggable={!used}
                                onDragStart={(e) => e.dataTransfer.setData("text/module", m.id)}
                                onClick={() => (used ? remove(m.id) : add(m.id))}
                                title={m.blurb}
                                className={`cursor-grab rounded-full border px-3 py-1.5 text-[13px] font-medium transition-all active:cursor-grabbing ${
                                  used
                                    ? "border-accent bg-[rgba(206,169,108,0.08)] text-accent"
                                    : "border-line bg-paper2 text-ink hover:-translate-y-0.5 hover:border-accent hover:shadow-[0_8px_20px_-10px_rgba(206,169,108,0.4)]"
                                }`}
                              >
                                {used ? "✓ " : ""}{m.icon} {m.name}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Up / Down scroll arrows — appear only when there's more to see */}
                  <AnimatePresence>
                    {canUp && (
                      <motion.button
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        onClick={() => nudge(-1)}
                        aria-label="Scroll up"
                        className="absolute left-1/2 top-[68px] z-10 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border border-line bg-paper/90 text-[15px] text-ink shadow-[0_6px_16px_-6px_rgba(0,0,0,0.3)] backdrop-blur-sm"
                      >
                        ↑
                      </motion.button>
                    )}
                    {canDown && (
                      <motion.button
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        onClick={() => nudge(1)}
                        aria-label="Scroll down for more modules"
                        className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-line bg-paper/90 px-4 py-2 text-[12px] font-medium text-accent shadow-[0_6px_16px_-6px_rgba(0,0,0,0.3)] backdrop-blur-sm"
                      >
                        More ↓
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>

                <div className="order-1 flex shrink-0 flex-col p-5 sm:order-none sm:h-full sm:min-h-0 sm:shrink sm:p-6">
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragOver(true);
                    }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setDragOver(false);
                      const id = e.dataTransfer.getData("text/module");
                      if (id) add(id);
                    }}
                    className={`relative h-[17vh] min-h-[112px] shrink-0 overflow-y-auto rounded-2xl border-2 border-dashed p-4 transition-colors sm:h-auto sm:min-h-0 sm:flex-1 sm:p-5 ${
                      dragOver ? "border-accent bg-[rgba(206,169,108,0.05)]" : "border-line bg-paper2"
                    }`}
                    style={{
                      backgroundImage: "radial-gradient(circle, rgba(206,169,108,0.10) 1px, transparent 1px)",
                      backgroundSize: "22px 22px",
                    }}
                  >
                    {pickedModules.length === 0 ? (
                      <div className="flex h-full flex-col items-center justify-center text-center">
                        <span className="text-[26px] sm:text-[34px]">🧩</span>
                        <p className="mt-2 text-[14px] font-medium sm:mt-3 sm:text-[15px]">Your blueprint is empty</p>
                        <p className="mt-1 max-w-[300px] text-[12px] text-muted sm:text-[13px]">
                          Tap a module below to add it here.
                          <span className="hidden sm:inline"> Drag it onto the canvas, or just tap.</span>
                        </p>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center gap-y-4">
                        {pickedModules.map((m, i) => (
                          <div key={m.id} className="flex items-center">
                            <motion.div
                              layout
                              initial={{ opacity: 0, scale: 0.85, y: 8 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              transition={{ duration: 0.3, ease: EASE }}
                              className="group relative rounded-2xl border bg-paper px-4 py-3 shadow-[0_10px_26px_-14px_rgba(0,0,0,0.35)]"
                              style={{ borderColor: m.tint }}
                            >
                              <div className="text-[15px] font-semibold">
                                {m.icon} {m.name}
                              </div>
                              <div className="mt-0.5 max-w-[190px] text-[11.5px] leading-snug text-muted">{m.blurb}</div>
                              <button
                                onClick={() => remove(m.id)}
                                aria-label={`Remove ${m.name}`}
                                className="absolute -right-2 -top-2 hidden h-6 w-6 items-center justify-center rounded-full bg-black text-[11px] text-white group-hover:flex"
                              >
                                ✕
                              </button>
                            </motion.div>
                            {i < pickedModules.length - 1 && (
                              <span className="mx-2 select-none text-[16px] text-accent">→</span>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-3 sm:mt-4">
                    <p className="hidden text-[13px] text-muted sm:block">
                      {pickedModules.length === 0
                        ? "Tip: great systems start with 3–6 modules."
                        : `${pickedModules.length} module${pickedModules.length > 1 ? "s" : ""} — looking good.`}
                    </p>
                    <p className="text-[12.5px] text-muted sm:hidden">
                      {pickedModules.length === 0 ? "Pick 3–6 modules" : `${pickedModules.length} added`}
                    </p>
                    <button
                      onClick={() => pickedModules.length > 0 && setStep(2)}
                      disabled={pickedModules.length === 0}
                      className="rounded-full bg-accent px-5 py-2.5 text-[14px] font-medium text-on-accent transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-45 sm:px-6 sm:py-3 sm:text-[15px]"
                    >
                      Continue →
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2 — contact */}
            {step === 2 && (
              <form onSubmit={onSubmit} className="min-h-0 flex-1 overflow-y-auto p-6 sm:p-8">
                <div className="mb-6 flex flex-wrap gap-2">
                  {pickedModules.map((m) => (
                    <span key={m.id} className="rounded-full border border-line bg-paper2 px-3 py-1.5 text-[12.5px]">
                      {m.icon} {m.name}
                    </span>
                  ))}
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="rounded-full px-3 py-1.5 text-[12.5px] font-medium text-accent hover:underline"
                  >
                    ← edit
                  </button>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input required name="name" placeholder="Your name" className="w-full rounded-xl border border-line bg-paper2 px-4 py-3 text-[15px] outline-none transition-colors placeholder:text-muted focus:border-accent" />
                  <input required type="email" name="email" placeholder="Email" className="w-full rounded-xl border border-line bg-paper2 px-4 py-3 text-[15px] outline-none transition-colors placeholder:text-muted focus:border-accent" />
                  <input name="company" placeholder="Company (optional)" className="w-full rounded-xl border border-line bg-paper2 px-4 py-3 text-[15px] outline-none transition-colors placeholder:text-muted focus:border-accent" />
                  <select name="budget" defaultValue="" className="w-full rounded-xl border border-line bg-paper2 px-4 py-3 text-[15px] text-ink outline-none transition-colors focus:border-accent">
                    <option value="" disabled>Budget range (optional)</option>
                    <option>CHF 3–8k</option>
                    <option>CHF 8–15k</option>
                    <option>CHF 15k+</option>
                    <option>Not sure yet</option>
                  </select>
                </div>
                <textarea name="notes" rows={3} placeholder="What should this system do for you? (a sentence is enough)" className="mt-4 w-full resize-y rounded-xl border border-line bg-paper2 px-4 py-3 text-[15px] outline-none transition-colors placeholder:text-muted focus:border-accent" />
                {status === "error" && (
                  <p className="mt-3 text-[13.5px] text-[#c0392b]">Couldn&apos;t send — try again or email hello via the contact section.</p>
                )}
                <div className="mt-6 flex items-center justify-end gap-3">
                  <button type="button" onClick={() => setStep(1)} className="rounded-full border border-line px-5 py-3 text-[14px] font-medium text-muted transition-colors hover:text-ink">
                    Back
                  </button>
                  <button type="submit" disabled={status === "sending"} className="rounded-full bg-accent px-7 py-3 text-[15px] font-medium text-on-accent transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60">
                    {status === "sending" ? "Sending…" : "Send my system brief"}
                  </button>
                </div>
              </form>
            )}

            {/* Step 3 — done */}
            {step === 3 && (
              <div className="flex flex-col items-center px-8 py-16 text-center">
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="text-[44px]"
                >
                  🚀
                </motion.span>
                <h3 className="mt-4 text-[24px] font-semibold tracking-tight">Your blueprint is in.</h3>
                <p className="mt-2 max-w-[420px] text-[15px] leading-relaxed text-muted">
                  We&apos;ll review your {pickedModules.length}-module system and contact you soon regarding your
                  project — usually within one business day.
                </p>
                <button
                  onClick={() => setOpen(false)}
                  className="mt-8 rounded-full bg-accent px-7 py-3 text-[15px] font-medium text-on-accent transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Done
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Helper for buttons anywhere on the page. */
export function openBuilder(seed?: string) {
  window.dispatchEvent(new CustomEvent("open-builder", { detail: { seed } }));
}
