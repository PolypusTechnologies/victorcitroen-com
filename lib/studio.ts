/* ===== Client Studio — shared types + client-side helpers =====
   Victor's private client-hunting & deal command center.
   All persistence is localStorage (low-security convenience tool). */

export const STUDIO_PASSCODE =
  process.env.NEXT_PUBLIC_STUDIO_PASSCODE || "VC-Studio-2026";

export const PIPELINE_KEY = "vc_studio_pipeline";
export const UNLOCK_KEY = "vc_studio_unlock";

/* ---- Engine result shape (from POST /api/engine/harvest) ---- */
export type EngineRow = {
  name?: string;
  website?: string;
  category?: string;
  email?: string;
  emails?: string[];
  phone?: string;
  phones?: string[];
  linkedin?: string;
  primaryFocus?: string;
  location?: string;
  source?: string;
};

export type HarvestResponse = { rows?: EngineRow[]; error?: string };

/* ---- Enrichment shapes ---- */
export type ScrapeResponse = {
  emails?: string[];
  phones?: string[];
  error?: string;
  [k: string]: unknown;
};
export type Person = {
  name?: string;
  firstName?: string;
  lastName?: string;
  position?: string;
  title?: string;
  email?: string;
  linkedin?: string;
  [k: string]: unknown;
};
export type PeopleResponse = {
  people?: Person[];
  error?: string;
  [k: string]: unknown;
};

/* ---- Pipeline ---- */
export const STAGES = ["New", "Contacted", "Talking", "Won", "Passed"] as const;
export type Stage = (typeof STAGES)[number];

export type Prospect = {
  id: string;
  name: string;
  website?: string;
  category?: string;
  email?: string;
  emails?: string[];
  phone?: string;
  phones?: string[];
  linkedin?: string;
  primaryFocus?: string;
  location?: string;
  source?: string;
  stage: Stage;
  notes: string;
  savedAt: number;
  updatedAt: number;
};

export function rowId(row: EngineRow): string {
  const key = (row.website || row.linkedin || row.name || "").toLowerCase();
  return key || `row-${Math.random().toString(36).slice(2, 10)}`;
}

export function rowToProspect(row: EngineRow): Prospect {
  const now = Date.now();
  return {
    id: rowId(row),
    name: row.name || row.website || "Unknown company",
    website: row.website,
    category: row.category,
    email: row.email || row.emails?.[0],
    emails: row.emails,
    phone: row.phone || row.phones?.[0],
    phones: row.phones,
    linkedin: row.linkedin,
    primaryFocus: row.primaryFocus,
    location: row.location,
    source: row.source,
    stage: "New",
    notes: "",
    savedAt: now,
    updatedAt: now,
  };
}

/* ---- localStorage pipeline persistence (guarded, browser-only) ---- */
export function loadPipeline(): Prospect[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(PIPELINE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Prospect[]) : [];
  } catch {
    return [];
  }
}

export function savePipeline(list: Prospect[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PIPELINE_KEY, JSON.stringify(list));
  } catch {
    /* quota / private mode — ignore */
  }
}

/* ---- Personalized mailto draft ---- */
export function draftMailto(p: {
  name: string;
  email?: string;
  primaryFocus?: string;
}): string {
  const to = p.email || "";
  const subject = `Victor Citroën × ${p.name} — a quick idea`;
  const focus = p.primaryFocus
    ? ` I had a look at what you're doing around ${p.primaryFocus.toLowerCase()}`
    : " I came across your work";
  const body =
    `Hi ${p.name} team,\n\n` +
    `I'm Victor Citroën, an AI systems builder based in Zürich.${focus} and think there's a sharp opportunity to help.\n\n` +
    `I build and ship AI systems end to end — agents, automation, media and data products. Would a 20-minute call make sense to explore where it could move the needle for you?\n\n` +
    `Best,\nVictor Citroën\nAI Systems Builder & Founder · Zürich\nhttps://victorcitroen.com`;
  return `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

/* ---- CSV export (client-side blob download) ---- */
export function exportPipelineCsv(list: Prospect[]) {
  if (typeof window === "undefined") return;
  const cols = [
    "name",
    "stage",
    "category",
    "location",
    "email",
    "phone",
    "website",
    "linkedin",
    "primaryFocus",
    "source",
    "notes",
    "savedAt",
  ] as const;
  const esc = (v: unknown) => {
    const s = v == null ? "" : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const header = cols.join(",");
  const rows = list.map((p) =>
    cols
      .map((c) =>
        c === "savedAt" ? esc(new Date(p.savedAt).toISOString()) : esc(p[c])
      )
      .join(",")
  );
  const csv = [header, ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `vc-studio-pipeline-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

/* ---- domain extraction for people/scrape enrich ---- */
export function toDomain(input: string): string {
  let s = input.trim();
  if (!s) return "";
  try {
    if (!/^https?:\/\//i.test(s)) s = "https://" + s;
    return new URL(s).hostname.replace(/^www\./, "");
  } catch {
    return input.trim().replace(/^www\./, "");
  }
}
