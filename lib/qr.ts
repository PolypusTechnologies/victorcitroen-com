/* ===== VC QR engine — our own QR system, no third-party services =====
   qrcode (MIT) computes the module matrix; we render it ourselves as a
   styled SVG: circuit-dot modules, rounded finder "eyes", optional VC
   monogram (needs ECC H), transparent background. Runs fully client-side
   in the browser bundle — nothing leaves our Vercel. */

import QRCode from "qrcode";

export type QrStyle = "dots" | "rounded" | "squares";

export type QrOptions = {
  fg?: string; // module color
  eye?: string; // finder-eye accent color (defaults to fg)
  style?: QrStyle;
  logo?: boolean; // clear the center and draw the VC monogram
  quietZone?: number; // modules of empty margin
};

/* Geometry below is scan-VERIFIED (2026-07-04): ZXing decodes every style at
   320-2048px; jsQR (weakest scanner) confirms at camera-realistic sizes.
   Verified params: rounded w0.92/rx0.30 · dots r0.5 (touching) · eyes rx1.2
   stroke1 + 3x3 rx0.6 · center clear 7 modules @ ECC H. Don't shrink module
   coverage below these — sparser marks (e.g. dots r0.42) fail binarizers. */
const DEFAULTS: Required<QrOptions> = {
  fg: "#0f172a",
  eye: "#0071e3",
  style: "rounded",
  logo: true,
  quietZone: 2,
};

/** True when (r,c) is inside one of the three 7x7 finder patterns. */
function inFinder(r: number, c: number, n: number): boolean {
  return (
    (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7)
  );
}

/** Render a QR matrix to a styled SVG string (transparent background). */
export async function renderQrSvg(
  text: string,
  opts: QrOptions = {}
): Promise<string> {
  const o = { ...DEFAULTS, ...opts };
  const qr = QRCode.create(text, { errorCorrectionLevel: o.logo ? "H" : "Q" });
  const n = qr.modules.size;
  const data = qr.modules.data as Uint8Array;
  const q = o.quietZone;
  const size = n + q * 2;

  // Center clear zone for the monogram (only with logo; ECC H tolerates it).
  const clear = o.logo ? Math.min(7, Math.floor(n * 0.28)) : 0;
  const c0 = Math.floor((n - clear) / 2);
  const c1 = c0 + clear - 1;
  const inClear = (r: number, c: number) =>
    o.logo && r >= c0 && r <= c1 && c >= c0 && c <= c1;

  const parts: string[] = [];
  parts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" fill="none">`
  );

  // Data modules.
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (!data[r * n + c] || inFinder(r, c, n) || inClear(r, c)) continue;
      const x = c + q;
      const y = r + q;
      if (o.style === "dots") {
        parts.push(
          `<circle cx="${x + 0.5}" cy="${y + 0.5}" r="0.5" fill="${o.fg}"/>`
        );
      } else if (o.style === "rounded") {
        parts.push(
          `<rect x="${x + 0.04}" y="${y + 0.04}" width="0.92" height="0.92" rx="0.3" fill="${o.fg}"/>`
        );
      } else {
        parts.push(
          `<rect x="${x}" y="${y}" width="1" height="1" fill="${o.fg}"/>`
        );
      }
    }
  }

  // Finder eyes: rounded outer frame + rounded inner block, accent color.
  const eyes: [number, number][] = [
    [q, q],
    [q + n - 7, q],
    [q, q + n - 7],
  ];
  for (const [x, y] of eyes) {
    parts.push(
      `<rect x="${x + 0.5}" y="${y + 0.5}" width="6" height="6" rx="1.2" fill="none" stroke="${o.eye}" stroke-width="1"/>`,
      `<rect x="${x + 2}" y="${y + 2}" width="3" height="3" rx="0.6" fill="${o.eye}"/>`
    );
  }

  // VC monogram in the cleared center.
  if (o.logo && clear >= 5) {
    const cx = q + n / 2;
    const cy = q + n / 2;
    const fs = clear * 0.52;
    parts.push(
      `<text x="${cx}" y="${cy}" font-family="-apple-system,'Helvetica Neue',Arial,sans-serif" font-weight="700" font-size="${fs}" fill="${o.eye}" text-anchor="middle" dominant-baseline="central" letter-spacing="${fs * 0.02}">VC</text>`
    );
  }

  parts.push("</svg>");
  return parts.join("");
}

/** SVG string → transparent PNG data URL, rendered at `px` resolution. */
export function svgToPngDataUrl(svg: string, px = 2048): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const blob = new Blob([svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = px;
      canvas.height = px;
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("no canvas 2d context"));
      ctx.drawImage(img, 0, 0, px, px);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/png"));
    };
    img.onerror = reject;
    img.src = url;
  });
}
