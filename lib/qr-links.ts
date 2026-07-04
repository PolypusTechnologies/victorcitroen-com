/* ===== /q/<slug> short links — where our QR codes point =====
   Every physical QR encodes victorcitroen.com/q/<slug>; the route 307s to the
   destination with UTM tags, so scans are attributable per placement and a
   printed code's destination can be changed later WITHOUT reprinting. */

export const QR_LINKS: Record<string, string> = {
  card: "/?utm_source=qr&utm_medium=business-card&utm_campaign=victor-card",
  studio: "/studio",
  cv: "/?utm_source=qr&utm_medium=cv&utm_campaign=victor-cv",
  deck: "/?utm_source=qr&utm_medium=pitch-deck&utm_campaign=agency-offer",
  event: "/?utm_source=qr&utm_medium=event&utm_campaign=networking",
};

export const QR_BASE = "https://victorcitroen.com/q/";
