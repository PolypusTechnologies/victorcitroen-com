"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  STAGES,
  type Stage,
  type Prospect,
  type EngineRow,
  type HarvestResponse,
  type ScrapeResponse,
  type PeopleResponse,
  type Person,
  loadPipeline,
  savePipeline,
  rowToProspect,
  rowId,
  draftMailto,
  exportPipelineCsv,
  toDomain,
} from "@/lib/studio";
import { SEED_LISTS, SEED_LISTS_META } from "@/lib/seed-leads";
import { UNIS_LIST } from "@/lib/seed-unis";
import { SEED_EVENTS, SEED_EVENTS_META, type StudioEvent } from "@/lib/seed-events";
import { QrPanel } from "./qr-panel";

const ALL_LISTS = [...SEED_LISTS, UNIS_LIST];

const EASE = [0.22, 1, 0.36, 1] as const;

const SECTORS = [
  "Events",
  "Venues",
  "Brands",
  "Real Estate",
  "Fintech",
  "Agencies",
  "Tech/AI",
  "Healthcare",
] as const;

const CITIES = [
  "Zürich",
  "Geneva",
  "Basel",
  "Lausanne",
  "Bern",
  "Lugano",
  "Zug",
  "St. Gallen",
] as const;

type Tab = "hunt" | "lists" | "events" | "pipeline" | "enrich" | "qr";

/* ============================ Root ============================ */
export function Studio({ onLock }: { onLock: () => void }) {
  const [tab, setTab] = useState<Tab>("hunt");
  const [pipeline, setPipeline] = useState<Prospect[]>([]);
  const [detailId, setDetailId] = useState<string | null>(null);

  // Load once after mount (browser only), then persist on change.
  useEffect(() => {
    setPipeline(loadPipeline());
  }, []);
  useEffect(() => {
    savePipeline(pipeline);
  }, [pipeline]);

  const savedIds = useMemo(
    () => new Set(pipeline.map((p) => p.id)),
    [pipeline]
  );

  const saveProspect = useCallback((row: EngineRow) => {
    const prospect = rowToProspect(row);
    setPipeline((prev) =>
      prev.some((p) => p.id === prospect.id) ? prev : [prospect, ...prev]
    );
  }, []);

  const updateProspect = useCallback((id: string, patch: Partial<Prospect>) => {
    setPipeline((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, ...patch, updatedAt: Date.now() } : p
      )
    );
  }, []);

  const removeProspect = useCallback((id: string) => {
    setPipeline((prev) => prev.filter((p) => p.id !== id));
    setDetailId((d) => (d === id ? null : d));
  }, []);

  const detail = pipeline.find((p) => p.id === detailId) || null;

  return (
    <main className="relative min-h-screen">
      <div className="vc-aurora vc-aurora-a pointer-events-none fixed opacity-30" aria-hidden />

      <div className="relative mx-auto max-w-[1120px] px-6 pb-28 pt-10 sm:pt-14">
        <Overview pipeline={pipeline} onLock={onLock} />

        {/* Tabs */}
        <div className="mt-10 flex flex-wrap items-center gap-2">
          {(
            [
              ["hunt", "Hunt"],
              ["lists", `Target Lists · ${ALL_LISTS.reduce((n, l) => n + l.leads.length, 0)}`],
              ["events", `Events · ${SEED_EVENTS.length}`],
              ["pipeline", `Pipeline${pipeline.length ? ` · ${pipeline.length}` : ""}`],
              ["enrich", "Enrich"],
              ["qr", "QR Studio"],
            ] as [Tab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`rounded-full px-5 py-2 text-[14px] font-medium transition-colors ${
                tab === id
                  ? "bg-black text-white"
                  : "border border-line text-muted hover:text-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              {tab === "hunt" && (
                <HuntPanel savedIds={savedIds} onSave={saveProspect} />
              )}
              {tab === "lists" && (
                <TargetListsPanel savedIds={savedIds} onSave={saveProspect} />
              )}
              {tab === "events" && <EventsPanel />}
              {tab === "pipeline" && (
                <PipelinePanel
                  pipeline={pipeline}
                  onOpen={setDetailId}
                  onMove={(id, stage) => updateProspect(id, { stage })}
                />
              )}
              {tab === "enrich" && <EnrichPanel />}
              {tab === "qr" && <QrPanel />}
            </motion.div>
          </AnimatePresence>
        </div>

        <Footer />
      </div>

      <AnimatePresence>
        {detail && (
          <ProspectDetail
            key={detail.id}
            prospect={detail}
            onClose={() => setDetailId(null)}
            onUpdate={updateProspect}
            onDelete={removeProspect}
          />
        )}
      </AnimatePresence>
    </main>
  );
}

/* ============================ Overview ============================ */
function Overview({
  pipeline,
  onLock,
}: {
  pipeline: Prospect[];
  onLock: () => void;
}) {
  const [greeting, setGreeting] = useState("Welcome");
  const [dateStr, setDateStr] = useState("");

  useEffect(() => {
    const h = new Date().getHours();
    setGreeting(h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening");
    setDateStr(
      new Date().toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    );
  }, []);

  const counts = useMemo(() => {
    const c: Record<Stage, number> = {
      New: 0,
      Contacted: 0,
      Talking: 0,
      Won: 0,
      Passed: 0,
    };
    for (const p of pipeline) c[p.stage]++;
    return c;
  }, [pipeline]);

  const pulse = `${pipeline.length} in pipeline · ${counts.Contacted} contacted · ${counts.Talking} in conversation · ${counts.Won} won`;

  return (
    <motion.header
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-accent">
            Client Studio
          </p>
          <h1 className="tracking-tighter2 mt-3 text-[clamp(30px,4.6vw,46px)] font-semibold leading-[1.05]">
            {greeting}, Victor.
          </h1>
          <p className="mt-2 text-[15px] text-muted">
            {dateStr && <span>{dateStr} · </span>}
            <span className="italic text-bronze">
              The systems run. Now go find who needs them.
            </span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="/"
            className="rounded-full border border-line px-4 py-2 text-[13px] font-medium text-muted transition-colors hover:text-ink"
          >
            ← Site
          </a>
          <button
            onClick={onLock}
            className="rounded-full border border-line px-4 py-2 text-[13px] font-medium text-muted transition-colors hover:text-ink"
          >
            Lock
          </button>
        </div>
      </div>

      <p className="mt-6 text-[14px] text-muted">
        <span className="mr-2 inline-block h-2 w-2 rounded-full bg-accent align-middle vc-dot" />
        {pulse}
      </p>

      {/* Quick stats */}
      <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-5">
        {STAGES.map((s) => (
          <div key={s} className="bg-paper2 px-5 py-5">
            <div className="text-[26px] font-semibold leading-none tracking-tight">
              {counts[s]}
            </div>
            <div className="mt-2 text-[11px] uppercase tracking-wider text-muted">
              {s}
            </div>
          </div>
        ))}
      </div>
    </motion.header>
  );
}

/* ============================ Hunt ============================ */
function HuntPanel({
  savedIds,
  onSave,
}: {
  savedIds: Set<string>;
  onSave: (row: EngineRow) => void;
}) {
  const [queries, setQueries] = useState("");
  const [sector, setSector] = useState<string | null>(null);
  const [location, setLocation] = useState("Zürich");
  const [deep, setDeep] = useState(false);
  const [status, setStatus] = useState<"idle" | "running" | "done" | "error">(
    "idle"
  );
  const [message, setMessage] = useState("");
  const [rows, setRows] = useState<EngineRow[]>([]);

  async function run() {
    const lines = queries
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const finalQueries =
      lines.length > 0
        ? lines
        : sector
        ? [`${sector} companies${location ? ` in ${location}` : ""}`]
        : [];

    if (finalQueries.length === 0) {
      setStatus("error");
      setMessage("Add at least one query, or pick a sector.");
      return;
    }

    setStatus("running");
    setMessage(
      `Harvesting ${finalQueries.length} ${
        finalQueries.length === 1 ? "query" : "queries"
      }${deep ? " · deep scan" : ""}…`
    );
    setRows([]);

    try {
      const res = await fetch("/api/engine/harvest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          queries: finalQueries,
          category: sector || undefined,
          location: location || undefined,
          deep,
        }),
      });
      const data: HarvestResponse = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setMessage(
          data.error ||
            `Engine returned ${res.status}. It may need ENGINE_TOKEN configured.`
        );
        return;
      }
      const found = Array.isArray(data.rows) ? data.rows : [];
      setRows(found);
      setStatus("done");
      setMessage(
        found.length
          ? `${found.length} ${found.length === 1 ? "prospect" : "prospects"} found.`
          : "No prospects found — try a broader query."
      );
    } catch {
      setStatus("error");
      setMessage("Couldn't reach the engine proxy. Try again.");
    }
  }

  return (
    <div>
      <div className="rounded-3xl border border-line bg-paper2 p-6 sm:p-8">
        <SectionLabel>Hunt</SectionLabel>
        <h2 className="mt-1 text-[22px] font-semibold tracking-tight">
          Find your next clients
        </h2>
        <p className="mt-1.5 text-[14px] text-muted">
          One search per line, or pick a sector. Powered by the Scrapper Engine.
        </p>

        <textarea
          value={queries}
          onChange={(e) => setQueries(e.target.value)}
          rows={3}
          placeholder={"luxury event agencies\nboutique real estate developers\nfintech startups hiring"}
          className="mt-5 w-full resize-y rounded-xl border border-line bg-paper px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-muted focus:border-accent"
        />

        {/* Sector chips */}
        <div className="mt-4">
          <p className="mb-2 text-[12px] uppercase tracking-wider text-muted">
            Sector
          </p>
          <div className="flex flex-wrap gap-2">
            {SECTORS.map((s) => (
              <Chip
                key={s}
                active={sector === s}
                onClick={() => setSector((cur) => (cur === s ? null : s))}
              >
                {s}
              </Chip>
            ))}
          </div>
        </div>

        {/* Location */}
        <div className="mt-4">
          <p className="mb-2 text-[12px] uppercase tracking-wider text-muted">
            Location
          </p>
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="City or region"
            className="w-full max-w-[280px] rounded-xl border border-line bg-paper px-4 py-2.5 text-[15px] text-ink outline-none transition-colors placeholder:text-muted focus:border-accent"
          />
          <div className="mt-2 flex flex-wrap gap-2">
            {CITIES.map((c) => (
              <Chip
                key={c}
                active={location === c}
                onClick={() => setLocation(c)}
              >
                {c}
              </Chip>
            ))}
          </div>
        </div>

        {/* Deep + run */}
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button
            onClick={run}
            disabled={status === "running"}
            className="rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-on-accent transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
          >
            {status === "running" ? "Harvesting…" : "Run hunt"}
          </button>
          <label className="flex cursor-pointer select-none items-center gap-2 text-[14px] text-muted">
            <input
              type="checkbox"
              checked={deep}
              onChange={(e) => setDeep(e.target.checked)}
              className="h-4 w-4 accent-[var(--accent)]"
            />
            Deep scan (slower, richer)
          </label>
        </div>

        {status !== "idle" && (
          <p
            className={`mt-4 flex items-center gap-2 text-[14px] ${
              status === "error" ? "text-[#c0392b]" : "text-muted"
            }`}
          >
            {status === "running" && (
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-line border-t-accent" />
            )}
            {message}
          </p>
        )}
      </div>

      {/* Results */}
      {rows.length > 0 && (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {rows.map((row, i) => {
            const id = rowId(row);
            const saved = savedIds.has(id);
            return (
              <ResultCard
                key={`${id}-${i}`}
                row={row}
                saved={saved}
                onSave={() => onSave(row)}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

function ResultCard({
  row,
  saved,
  onSave,
}: {
  row: EngineRow;
  saved: boolean;
  onSave: () => void;
}) {
  const email = row.email || row.emails?.[0];
  const phone = row.phone || row.phones?.[0];
  const name = row.name || row.website || "Unknown company";
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="flex flex-col rounded-2xl border border-line bg-paper2 p-5 transition-shadow hover:shadow-[0_18px_44px_-30px_rgba(0,0,0,0.35)]"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-[17px] font-semibold tracking-tight">{name}</h3>
          <p className="mt-0.5 text-[13px] text-muted">
            {[row.category, row.location].filter(Boolean).join(" · ") || "—"}
          </p>
        </div>
        {row.source && (
          <span className="shrink-0 rounded-full bg-paper px-2.5 py-1 text-[10px] uppercase tracking-wider text-muted">
            {row.source}
          </span>
        )}
      </div>

      {row.primaryFocus && (
        <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
          {row.primaryFocus}
        </p>
      )}

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px]">
        {email && (
          <a href={`mailto:${email}`} className="text-accent hover:underline">
            {email}
          </a>
        )}
        {phone && (
          <a href={`tel:${phone}`} className="text-muted hover:text-ink">
            {phone}
          </a>
        )}
        {row.website && (
          <a
            href={row.website.startsWith("http") ? row.website : `https://${row.website}`}
            target="_blank"
            rel="noopener"
            className="text-muted hover:text-ink"
          >
            Website ↗
          </a>
        )}
        {row.linkedin && (
          <a
            href={row.linkedin.startsWith("http") ? row.linkedin : `https://${row.linkedin}`}
            target="_blank"
            rel="noopener"
            className="text-muted hover:text-ink"
          >
            LinkedIn ↗
          </a>
        )}
      </div>

      <div className="mt-5 flex flex-wrap gap-2 pt-1">
        <button
          onClick={onSave}
          disabled={saved}
          className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
            saved
              ? "border border-line text-muted"
              : "bg-black text-white hover:opacity-90"
          }`}
        >
          {saved ? "Saved ✓" : "Save to pipeline"}
        </button>
        <a
          href={draftMailto({ name, email, primaryFocus: row.primaryFocus })}
          className="rounded-full border border-line px-4 py-2 text-[13px] font-medium text-accent transition-colors hover:bg-[rgba(206,169,108,0.06)]"
        >
          Draft email
        </a>
      </div>
    </motion.div>
  );
}

/* ============================ Target Lists ============================ */
function TargetListsPanel({
  savedIds,
  onSave,
}: {
  savedIds: Set<string>;
  onSave: (row: EngineRow) => void;
}) {
  const [activeList, setActiveList] = useState<string | null>(null);

  const lists = activeList
    ? ALL_LISTS.filter((l) => l.id === activeList)
    : ALL_LISTS;

  return (
    <div>
      <div className="rounded-3xl border border-line bg-paper2 p-6 sm:p-8">
        <SectionLabel>Target Lists</SectionLabel>
        <h2 className="mt-1 text-[22px] font-semibold tracking-tight">
          {SEED_LISTS_META.title}
        </h2>
        <p className="mt-1.5 max-w-[640px] text-[14px] text-muted">
          {SEED_LISTS_META.blurb}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          <Chip active={activeList === null} onClick={() => setActiveList(null)}>
            All · {ALL_LISTS.reduce((n, l) => n + l.leads.length, 0)}
          </Chip>
          {ALL_LISTS.map((l) => (
            <Chip
              key={l.id}
              active={activeList === l.id}
              onClick={() => setActiveList((cur) => (cur === l.id ? null : l.id))}
            >
              {l.title} · {l.leads.length}
            </Chip>
          ))}
        </div>
      </div>

      {lists.map((list) => {
        const unsaved = list.leads.filter((r) => !savedIds.has(rowId(r)));
        return (
          <section key={list.id} className="mt-8">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h3 className="text-[18px] font-semibold tracking-tight">
                  {list.title}
                </h3>
                <p className="mt-0.5 max-w-[560px] text-[13.5px] text-muted">
                  {list.pitch}
                </p>
              </div>
              <button
                onClick={() => unsaved.forEach(onSave)}
                disabled={unsaved.length === 0}
                className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                  unsaved.length === 0
                    ? "border border-line text-muted"
                    : "bg-black text-white hover:opacity-90"
                }`}
              >
                {unsaved.length === 0
                  ? "All in pipeline ✓"
                  : `Save all ${unsaved.length} to pipeline`}
              </button>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {list.leads.map((row, i) => {
                const id = rowId(row);
                return (
                  <ResultCard
                    key={`${id}-${i}`}
                    row={row}
                    saved={savedIds.has(id)}
                    onSave={() => onSave(row)}
                  />
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}

/* ============================ Events ============================ */
const PRIORITY_STYLE: Record<StudioEvent["priority"], string> = {
  "must-go": "bg-[rgba(206,169,108,0.1)] text-accent",
  "worth it": "bg-paper text-ink",
  optional: "bg-paper text-muted",
};

type EventKind = "all" | StudioEvent["kind"];
type EventSort = "date" | "distance";

function EventsPanel() {
  const [kind, setKind] = useState<EventKind>("all");
  const [city, setCity] = useState<string | null>(null);
  const [sort, setSort] = useState<EventSort>("date");

  // City chips ordered by distance from Zürich, derived from the data.
  const cities = useMemo(() => {
    const seen = new Map<string, number>();
    for (const e of SEED_EVENTS) {
      const cur = seen.get(e.cityKey);
      if (cur === undefined || e.distanceKm < cur) seen.set(e.cityKey, e.distanceKm);
    }
    return [...seen.entries()].sort((a, b) => a[1] - b[1]).map(([c]) => c);
  }, []);

  const filtered = SEED_EVENTS.filter(
    (e) => (kind === "all" || e.kind === kind) && (!city || e.cityKey === city)
  );

  const byDate = (a: StudioEvent, b: StudioEvent) =>
    (a.date || "9999").localeCompare(b.date || "9999");
  const byDistance = (a: StudioEvent, b: StudioEvent) =>
    a.distanceKm - b.distanceKm || byDate(a, b);
  const cmp = sort === "distance" ? byDistance : byDate;

  const confirmed = filtered.filter((e) => e.dateConfirmed).sort(cmp);
  const tbc = filtered.filter((e) => !e.dateConfirmed).sort(cmp);

  const counts = (k: EventKind) =>
    k === "all" ? SEED_EVENTS.length : SEED_EVENTS.filter((e) => e.kind === k).length;

  return (
    <div>
      <div className="rounded-3xl border border-line bg-paper2 p-6 sm:p-8">
        <SectionLabel>Events</SectionLabel>
        <h2 className="mt-1 text-[22px] font-semibold tracking-tight">
          {SEED_EVENTS_META.title}
        </h2>
        <p className="mt-1.5 max-w-[640px] text-[14px] text-muted">
          {SEED_EVENTS_META.blurb}
        </p>

        {/* Type filter */}
        <div className="mt-5">
          <p className="mb-2 text-[12px] uppercase tracking-wider text-muted">Type</p>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["all", "All"],
                ["hackathon", "Hackathons"],
                ["conference", "Conferences"],
                ["festival", "Festivals"],
              ] as [EventKind, string][]
            ).map(([k, label]) => (
              <Chip key={k} active={kind === k} onClick={() => setKind(k)}>
                {label} · {counts(k)}
              </Chip>
            ))}
          </div>
        </div>

        {/* City filter */}
        <div className="mt-4">
          <p className="mb-2 text-[12px] uppercase tracking-wider text-muted">
            City <span className="normal-case">(ordered by distance from Zürich)</span>
          </p>
          <div className="flex flex-wrap gap-2">
            <Chip active={city === null} onClick={() => setCity(null)}>
              Anywhere
            </Chip>
            {cities.map((c) => (
              <Chip
                key={c}
                active={city === c}
                onClick={() => setCity((cur) => (cur === c ? null : c))}
              >
                {c}
              </Chip>
            ))}
          </div>
        </div>

        {/* Sort */}
        <div className="mt-4">
          <p className="mb-2 text-[12px] uppercase tracking-wider text-muted">Sort</p>
          <div className="flex flex-wrap gap-2">
            <Chip active={sort === "date"} onClick={() => setSort("date")}>
              By date
            </Chip>
            <Chip active={sort === "distance"} onClick={() => setSort("distance")}>
              Nearest first
            </Chip>
          </div>
        </div>
      </div>

      {filtered.length === 0 && (
        <div className="mt-8 rounded-3xl border border-dashed border-line bg-paper2 p-10 text-center">
          <p className="text-[15px] font-medium">Nothing matches those filters.</p>
          <p className="mt-1 text-[13.5px] text-muted">Try another type or city.</p>
        </div>
      )}

      <EventSection title="Confirmed — next up" events={confirmed} />
      <EventSection title="Date TBC — verify before planning" events={tbc} />
    </div>
  );
}

function EventSection({
  title,
  events,
}: {
  title: string;
  events: StudioEvent[];
}) {
  if (events.length === 0) return null;
  return (
    <section className="mt-8">
      <h3 className="mb-4 text-[18px] font-semibold tracking-tight">{title}</h3>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {events.map((ev) => (
          <div
            key={ev.id}
            className="flex flex-col rounded-2xl border border-line bg-paper2 p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="text-[16.5px] font-semibold tracking-tight">
                  {ev.name}
                </h4>
                <p className="mt-0.5 text-[13px] text-muted">
                  {ev.dateLabel} · {ev.city}
                </p>
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${PRIORITY_STYLE[ev.priority]}`}
              >
                {ev.priority}
              </span>
            </div>
            <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
              {ev.why}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px]">
              <span className="rounded-full bg-paper px-2.5 py-1 text-[10px] uppercase tracking-wider text-muted">
                {ev.kind}
              </span>
              <span className="rounded-full bg-paper px-2.5 py-1 text-[10px] uppercase tracking-wider text-muted">
                {ev.category}
              </span>
              {ev.distanceKm > 0 && (
                <span className="text-[12px] text-muted">
                  ~{ev.distanceKm} km from ZH
                </span>
              )}
              {ev.url && (
                <a
                  href={ev.url}
                  target="_blank"
                  rel="noopener"
                  className="text-accent hover:underline"
                >
                  Event site ↗
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============================ Pipeline ============================ */
function PipelinePanel({
  pipeline,
  onOpen,
  onMove,
}: {
  pipeline: Prospect[];
  onOpen: (id: string) => void;
  onMove: (id: string, stage: Stage) => void;
}) {
  if (pipeline.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-line bg-paper2 p-12 text-center">
        <p className="text-[16px] font-medium">Your pipeline is empty.</p>
        <p className="mt-1.5 text-[14px] text-muted">
          Run a hunt and save prospects to start tracking deals.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <SectionLabel>Pipeline</SectionLabel>
        <button
          onClick={() => exportPipelineCsv(pipeline)}
          className="rounded-full border border-line px-4 py-2 text-[13px] font-medium text-muted transition-colors hover:text-ink"
        >
          Export CSV
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {STAGES.map((stage) => {
          const inStage = pipeline.filter((p) => p.stage === stage);
          return (
            <div key={stage} className="rounded-2xl border border-line bg-paper2 p-3">
              <div className="mb-3 flex items-center justify-between px-1">
                <span className="text-[13px] font-semibold">{stage}</span>
                <span className="text-[12px] text-muted">{inStage.length}</span>
              </div>
              <div className="space-y-2.5">
                {inStage.map((p) => (
                  <PipelineCard
                    key={p.id}
                    prospect={p}
                    onOpen={() => onOpen(p.id)}
                    onMove={onMove}
                  />
                ))}
                {inStage.length === 0 && (
                  <p className="px-1 py-4 text-center text-[12px] text-muted/70">
                    —
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PipelineCard({
  prospect,
  onOpen,
  onMove,
}: {
  prospect: Prospect;
  onOpen: () => void;
  onMove: (id: string, stage: Stage) => void;
}) {
  const idx = STAGES.indexOf(prospect.stage);
  const prev = idx > 0 ? STAGES[idx - 1] : null;
  const next = idx < STAGES.length - 1 ? STAGES[idx + 1] : null;
  return (
    <div className="rounded-xl border border-line bg-paper p-3">
      <button onClick={onOpen} className="block w-full text-left">
        <p className="text-[14px] font-semibold leading-tight tracking-tight">
          {prospect.name}
        </p>
        <p className="mt-0.5 truncate text-[12px] text-muted">
          {[prospect.category, prospect.location].filter(Boolean).join(" · ") ||
            "—"}
        </p>
      </button>
      <div className="mt-2.5 flex items-center justify-between">
        <div className="flex gap-1">
          {prev && (
            <button
              title={`Move to ${prev}`}
              onClick={() => onMove(prospect.id, prev)}
              className="rounded-md border border-line px-1.5 py-0.5 text-[11px] text-muted transition-colors hover:text-ink"
            >
              ←
            </button>
          )}
          {next && (
            <button
              title={`Move to ${next}`}
              onClick={() => onMove(prospect.id, next)}
              className="rounded-md border border-line px-1.5 py-0.5 text-[11px] text-muted transition-colors hover:text-ink"
            >
              →
            </button>
          )}
        </div>
        <button
          onClick={onOpen}
          className="text-[11px] font-medium text-accent hover:underline"
        >
          Open
        </button>
      </div>
    </div>
  );
}

/* ============================ Prospect detail modal ============================ */
function ProspectDetail({
  prospect,
  onClose,
  onUpdate,
  onDelete,
}: {
  prospect: Prospect;
  onClose: () => void;
  onUpdate: (id: string, patch: Partial<Prospect>) => void;
  onDelete: (id: string) => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const email = prospect.email || prospect.emails?.[0];
  const phone = prospect.phone || prospect.phones?.[0];
  const domain = toDomain(prospect.website || prospect.linkedin || "");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/30 backdrop-blur-sm sm:items-center"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.35, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-[560px] overflow-y-auto rounded-t-3xl border border-line bg-paper2 p-6 sm:rounded-3xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-[22px] font-semibold tracking-tight">
              {prospect.name}
            </h3>
            <p className="mt-0.5 text-[13px] text-muted">
              {[prospect.category, prospect.location]
                .filter(Boolean)
                .join(" · ") || "—"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full border border-line px-3 py-1.5 text-[13px] text-muted transition-colors hover:text-ink"
          >
            Close
          </button>
        </div>

        {prospect.primaryFocus && (
          <p className="mt-4 text-[14px] leading-relaxed text-muted">
            {prospect.primaryFocus}
          </p>
        )}

        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[13.5px]">
          {email && (
            <a href={`mailto:${email}`} className="text-accent hover:underline">
              {email}
            </a>
          )}
          {phone && (
            <a href={`tel:${phone}`} className="text-muted hover:text-ink">
              {phone}
            </a>
          )}
          {prospect.website && (
            <a
              href={
                prospect.website.startsWith("http")
                  ? prospect.website
                  : `https://${prospect.website}`
              }
              target="_blank"
              rel="noopener"
              className="text-muted hover:text-ink"
            >
              Website ↗
            </a>
          )}
          {prospect.linkedin && (
            <a
              href={
                prospect.linkedin.startsWith("http")
                  ? prospect.linkedin
                  : `https://${prospect.linkedin}`
              }
              target="_blank"
              rel="noopener"
              className="text-muted hover:text-ink"
            >
              LinkedIn ↗
            </a>
          )}
        </div>

        {/* Stage */}
        <div className="mt-6">
          <p className="mb-2 text-[12px] uppercase tracking-wider text-muted">
            Stage
          </p>
          <div className="flex flex-wrap gap-2">
            {STAGES.map((s) => (
              <Chip
                key={s}
                active={prospect.stage === s}
                onClick={() => onUpdate(prospect.id, { stage: s })}
              >
                {s}
              </Chip>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div className="mt-6">
          <p className="mb-2 text-[12px] uppercase tracking-wider text-muted">
            Notes
          </p>
          <textarea
            value={prospect.notes}
            onChange={(e) => onUpdate(prospect.id, { notes: e.target.value })}
            rows={3}
            placeholder="Context, next step, who to reach…"
            className="w-full resize-y rounded-xl border border-line bg-paper px-4 py-3 text-[14px] text-ink outline-none transition-colors placeholder:text-muted focus:border-accent"
          />
        </div>

        {/* Enrich */}
        <div className="mt-6">
          <p className="mb-2 text-[12px] uppercase tracking-wider text-muted">
            Enrich
          </p>
          <EnrichRunner url={prospect.website || prospect.linkedin || domain} />
        </div>

        {/* Meta + actions */}
        <div className="mt-7 flex items-center justify-between border-t border-line pt-4">
          <span className="text-[12px] text-muted">
            Saved {new Date(prospect.savedAt).toLocaleDateString("en-GB")}
          </span>
          <button
            onClick={() => onDelete(prospect.id)}
            className="rounded-full px-4 py-2 text-[13px] font-medium text-[#c0392b] transition-colors hover:bg-[rgba(192,57,43,0.08)]"
          >
            Delete
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ============================ Enrich ============================ */
function EnrichPanel() {
  const [url, setUrl] = useState("");
  const [runUrl, setRunUrl] = useState<string | null>(null);

  return (
    <div className="rounded-3xl border border-line bg-paper2 p-6 sm:p-8">
      <SectionLabel>Enrich</SectionLabel>
      <h2 className="mt-1 text-[22px] font-semibold tracking-tight">
        Pull emails, phones &amp; decision-makers
      </h2>
      <p className="mt-1.5 text-[14px] text-muted">
        Paste any company URL or domain. Names come from Hunter — it&apos;ll say
        so if that key isn&apos;t configured.
      </p>

      <div className="mt-5 flex flex-wrap gap-3">
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && url.trim() && setRunUrl(url.trim())}
          placeholder="acme.com or https://acme.com"
          className="min-w-[240px] flex-1 rounded-xl border border-line bg-paper px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-muted focus:border-accent"
        />
        <button
          onClick={() => url.trim() && setRunUrl(url.trim())}
          className="rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-on-accent transition-colors hover:bg-[var(--accent-hover)]"
        >
          Enrich
        </button>
      </div>

      {runUrl && (
        <div className="mt-6">
          <EnrichRunner key={runUrl} url={runUrl} auto />
        </div>
      )}
    </div>
  );
}

/* Runs scrape (emails/phones) + people (decision-makers) against a URL/domain.
   `auto` runs immediately on mount; otherwise a button triggers it. */
function EnrichRunner({ url, auto = false }: { url: string; auto?: boolean }) {
  const [status, setStatus] = useState<"idle" | "running" | "done" | "error">(
    "idle"
  );
  const [scrape, setScrape] = useState<ScrapeResponse | null>(null);
  const [people, setPeople] = useState<Person[]>([]);
  const [peopleNote, setPeopleNote] = useState<string>("");
  const [error, setError] = useState("");

  const domain = toDomain(url);

  const run = useCallback(async () => {
    if (!url) {
      setStatus("error");
      setError("No URL or domain to enrich.");
      return;
    }
    setStatus("running");
    setError("");
    setScrape(null);
    setPeople([]);
    setPeopleNote("");

    const scrapeP = fetch(`/api/engine/scrape?url=${encodeURIComponent(url)}`)
      .then(async (r) => ({ ok: r.ok, data: (await r.json()) as ScrapeResponse }))
      .catch(() => null);
    const peopleP = domain
      ? fetch(`/api/engine/people?domain=${encodeURIComponent(domain)}`)
          .then(async (r) => ({ ok: r.ok, data: (await r.json()) as PeopleResponse }))
          .catch(() => null)
      : Promise.resolve(null);

    const [sRes, pRes] = await Promise.all([scrapeP, peopleP]);

    if (sRes) {
      if (sRes.ok) setScrape(sRes.data);
      else if (!error) setError(sRes.data?.error || "Scrape failed.");
    }
    if (pRes) {
      if (pRes.ok && Array.isArray(pRes.data.people)) {
        setPeople(pRes.data.people);
        if (pRes.data.people.length === 0) setPeopleNote("No named contacts found.");
      } else {
        setPeopleNote(
          pRes.data?.error ||
            "Decision-maker lookup not configured (Hunter key missing)."
        );
      }
    }

    setStatus(sRes && !sRes.ok && !pRes ? "error" : "done");
  }, [url, domain, error]);

  useEffect(() => {
    if (auto) run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto]);

  const emails = scrape?.emails ?? [];
  const phones = scrape?.phones ?? [];

  return (
    <div>
      {!auto && (
        <button
          onClick={run}
          disabled={status === "running"}
          className="rounded-full border border-line px-4 py-2 text-[13px] font-medium text-accent transition-colors hover:bg-[rgba(206,169,108,0.06)] disabled:opacity-60"
        >
          {status === "running" ? "Enriching…" : "Run enrichment"}
        </button>
      )}

      {status === "running" && (
        <p className="mt-3 flex items-center gap-2 text-[13.5px] text-muted">
          <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-line border-t-accent" />
          Scanning {domain || url}…
        </p>
      )}

      {error && status !== "running" && (
        <p className="mt-3 text-[13.5px] text-[#c0392b]">{error}</p>
      )}

      {status === "done" && (
        <div className="mt-4 space-y-4">
          <EnrichList label="Emails" items={emails} kind="email" />
          <EnrichList label="Phones" items={phones} kind="phone" />
          <div>
            <p className="mb-1.5 text-[12px] uppercase tracking-wider text-muted">
              Decision-makers
            </p>
            {people.length > 0 ? (
              <ul className="space-y-1.5">
                {people.map((person, i) => {
                  const nm =
                    person.name ||
                    [person.firstName, person.lastName].filter(Boolean).join(" ") ||
                    "Contact";
                  const role = person.position || person.title;
                  return (
                    <li key={i} className="text-[13.5px]">
                      <span className="font-medium">{nm}</span>
                      {role && <span className="text-muted"> · {role}</span>}
                      {person.email && (
                        <>
                          {" "}
                          <a
                            href={`mailto:${person.email}`}
                            className="text-accent hover:underline"
                          >
                            {person.email}
                          </a>
                        </>
                      )}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="text-[13px] text-muted">{peopleNote || "—"}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function EnrichList({
  label,
  items,
  kind,
}: {
  label: string;
  items: string[];
  kind: "email" | "phone";
}) {
  return (
    <div>
      <p className="mb-1.5 text-[12px] uppercase tracking-wider text-muted">
        {label}
      </p>
      {items.length > 0 ? (
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[13.5px]">
          {items.map((v, i) => (
            <a
              key={i}
              href={kind === "email" ? `mailto:${v}` : `tel:${v}`}
              className={kind === "email" ? "text-accent hover:underline" : "text-muted hover:text-ink"}
            >
              {v}
            </a>
          ))}
        </div>
      ) : (
        <p className="text-[13px] text-muted">—</p>
      )}
    </div>
  );
}

/* ============================ Shared bits ============================ */
function Chip({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
        active
          ? "border-accent bg-[rgba(206,169,108,0.08)] text-accent"
          : "border-line text-muted hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-accent">
      {children}
    </p>
  );
}

function Footer() {
  return (
    <div className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 text-[12.5px] text-muted">
      <span>Client Studio · private to Victor Citroën · Zürich</span>
      <a
        href="https://scrapper-engine-ruddy.vercel.app"
        target="_blank"
        rel="noopener"
        className="transition-colors hover:text-ink"
      >
        Powered by Scrapper Engine ↗
      </a>
    </div>
  );
}
