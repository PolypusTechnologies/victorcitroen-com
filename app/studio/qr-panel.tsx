"use client";

/* ===== QR Studio — generate our own styled QR codes, fully client-side =====
   Targets the /q/<slug> short links (editable destinations + UTM attribution)
   or any custom URL. Rendering via lib/qr.ts — nothing leaves our Vercel. */

import { useEffect, useState } from "react";
import { renderQrSvg, svgToPngDataUrl, type QrStyle } from "@/lib/qr";
import { QR_LINKS, QR_BASE } from "@/lib/qr-links";

const STYLES: [QrStyle, string][] = [
  ["dots", "Dots"],
  ["rounded", "Rounded"],
  ["squares", "Squares"],
];

const COLORS: { hex: string; label: string; note?: string }[] = [
  { hex: "#0f172a", label: "Ink" },
  { hex: "#0071e3", label: "Blue" },
  { hex: "#ffffff", label: "White", note: "for dark surfaces" },
];

const SLUGS = Object.keys(QR_LINKS);

function triggerDownload(href: string, filename: string) {
  const a = document.createElement("a");
  a.href = href;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export function QrPanel() {
  // Target: a /q/ slug, or null = custom URL.
  const [slug, setSlug] = useState<string | null>("card");
  const [customUrl, setCustomUrl] = useState("");
  const [style, setStyle] = useState<QrStyle>("dots");
  const [fg, setFg] = useState("#0f172a");
  const [logo, setLogo] = useState(true);
  const [svg, setSvg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);

  const target = slug ? QR_BASE + slug : customUrl.trim();
  const onDark = fg === "#ffffff";
  const eye = onDark ? "#ffffff" : "#0071e3";
  const fileBase = `vc-qr-${slug ?? "custom"}`;

  // Live preview — re-render on any option change.
  useEffect(() => {
    let cancelled = false;
    if (!target) {
      setSvg(null);
      return;
    }
    renderQrSvg(target, { fg, eye, style, logo })
      .then((s) => {
        if (!cancelled) setSvg(s);
      })
      .catch(() => {
        if (!cancelled) setSvg(null);
      });
    return () => {
      cancelled = true;
    };
  }, [target, fg, eye, style, logo]);

  async function copyLink() {
    if (!target) return;
    try {
      await navigator.clipboard.writeText(target);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable — ignore */
    }
  }

  function downloadSvg() {
    if (!svg) return;
    const url = URL.createObjectURL(
      new Blob([svg], { type: "image/svg+xml" })
    );
    triggerDownload(url, `${fileBase}.svg`);
    URL.revokeObjectURL(url);
  }

  async function downloadPng() {
    if (!svg || busy) return;
    setBusy(true);
    try {
      const dataUrl = await svgToPngDataUrl(svg, 2048);
      triggerDownload(dataUrl, `${fileBase}.png`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-3xl border border-line bg-paper2 p-6 sm:p-8">
      <SectionLabel>QR Studio</SectionLabel>
      <h2 className="mt-1 text-[22px] font-semibold tracking-tight">
        Our own styled QR codes
      </h2>
      <p className="mt-1.5 text-[14px] text-muted">
        Codes point to /q/&lt;slug&gt; — destinations stay editable after
        printing, and every scan carries UTM tags.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
        {/* Options */}
        <div>
          {/* Target */}
          <p className="mb-2 text-[12px] uppercase tracking-wider text-muted">
            Target
          </p>
          <div className="flex flex-wrap gap-2">
            {SLUGS.map((s) => (
              <Chip key={s} active={slug === s} onClick={() => setSlug(s)}>
                {QR_BASE.replace("https://", "")}
                {s}
              </Chip>
            ))}
          </div>
          <input
            value={customUrl}
            onChange={(e) => {
              setCustomUrl(e.target.value);
              setSlug(null);
            }}
            onFocus={() => {
              if (customUrl.trim()) setSlug(null);
            }}
            placeholder="…or any custom URL"
            className="mt-3 w-full max-w-[420px] rounded-xl border border-line bg-paper px-4 py-2.5 text-[15px] text-ink outline-none transition-colors placeholder:text-muted focus:border-accent"
          />
          {slug && (
            <p className="mt-2 text-[12.5px] text-muted">
              {QR_BASE}
              {slug} → {QR_LINKS[slug]}
            </p>
          )}

          {/* Style */}
          <p className="mb-2 mt-6 text-[12px] uppercase tracking-wider text-muted">
            Module style
          </p>
          <div className="flex flex-wrap gap-2">
            {STYLES.map(([id, label]) => (
              <Chip key={id} active={style === id} onClick={() => setStyle(id)}>
                {label}
              </Chip>
            ))}
          </div>

          {/* Color */}
          <p className="mb-2 mt-6 text-[12px] uppercase tracking-wider text-muted">
            Color
          </p>
          <div className="flex flex-wrap gap-2">
            {COLORS.map((c) => (
              <Chip
                key={c.hex}
                active={fg === c.hex}
                onClick={() => setFg(c.hex)}
              >
                <span
                  className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full border border-line align-middle"
                  style={{ backgroundColor: c.hex }}
                />
                {c.label}
                {c.note && (
                  <span className="ml-1 text-[11px] opacity-70">
                    · {c.note}
                  </span>
                )}
              </Chip>
            ))}
          </div>

          {/* Logo */}
          <label className="mt-6 flex cursor-pointer select-none items-center gap-2 text-[14px] text-muted">
            <input
              type="checkbox"
              checked={logo}
              onChange={(e) => setLogo(e.target.checked)}
              className="h-4 w-4 accent-[var(--accent)]"
            />
            VC monogram in the center
          </label>

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={downloadSvg}
              disabled={!svg}
              className="rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-on-accent transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
            >
              Download SVG
            </button>
            <button
              onClick={downloadPng}
              disabled={!svg || busy}
              className="rounded-full border border-line px-6 py-3 text-[15px] font-medium text-ink transition-colors hover:border-accent disabled:opacity-60"
            >
              {busy ? "Rendering…" : "Download PNG 2048px"}
            </button>
            <button
              onClick={copyLink}
              disabled={!target}
              className="rounded-full border border-line px-4 py-2 text-[13px] font-medium text-muted transition-colors hover:text-ink disabled:opacity-60"
            >
              {copied ? "Copied ✓" : "Copy short link"}
            </button>
          </div>
        </div>

        {/* Live preview on a checkered backdrop (shows the transparency) */}
        <div>
          <p className="mb-2 text-[12px] uppercase tracking-wider text-muted">
            Preview
          </p>
          <div
            className="flex aspect-square w-full max-w-[320px] items-center justify-center rounded-2xl border border-line p-5"
            style={{
              backgroundColor: onDark ? "#0f172a" : "#ffffff",
              backgroundImage: onDark
                ? "conic-gradient(#1e293b 0 25%, transparent 0 50%, #1e293b 0 75%, transparent 0)"
                : "conic-gradient(#eef1f5 0 25%, transparent 0 50%, #eef1f5 0 75%, transparent 0)",
              backgroundSize: "18px 18px",
            }}
          >
            {svg ? (
              <div
                className="h-full w-full [&_svg]:h-full [&_svg]:w-full"
                // Safe: the SVG string is generated locally by lib/qr.ts from
                // our own template — no user HTML ever enters it.
                dangerouslySetInnerHTML={{ __html: svg }}
              />
            ) : (
              <p className="px-4 text-center text-[13px] text-muted">
                Enter a URL to preview the code.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* Local copies of the Studio design-language helpers (studio.tsx keeps
   them private) — classes match studio.tsx exactly. */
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
