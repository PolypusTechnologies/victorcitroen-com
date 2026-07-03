import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/smooth-scroll";
import { SiteNav } from "@/components/site-nav";
import { jsonLd } from "@/lib/jsonld";

const display = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-display",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});
const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const TITLE = "Victor Citroën — AI Systems Builder & Founder · Zürich";
const DESC =
  "AI Systems Builder & Founder in Zürich. A fleet of AI systems — agents, automation, media engines, data products, trading research — built, shipped and operated end to end. 30+ products delivered across three continents.";

export const metadata: Metadata = {
  metadataBase: new URL("https://victorcitroen.com"),
  title: TITLE,
  description: DESC,
  keywords: [
    "AI systems builder", "AI consultant Zürich", "AI specialist Zürich", "AI consultant Switzerland",
    "AI product lead", "AI delivery lead", "AI agents", "agentic systems", "Palantir Foundry consultant",
    "Palantir AIP", "GenAI consultant", "LLM integration", "RAG", "GDPR-compliant AI deployment",
    "AI strategy", "workflow automation", "fractional AI lead", "enterprise AI",
    "AI Deployment Manager", "GenAI Delivery Strategist", "AI Engagement Lead", "AI Product Lead",
  ],
  authors: [{ name: "Victor Citroën" }],
  alternates: { canonical: "/" },
  manifest: "/site.webmanifest",
  verification: { google: "BrtQuhh76iHBF8-ufBQjnzWDC_2ha82xl5aLGvWt040" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en",
    siteName: "Victor Citroën",
    url: "https://victorcitroen.com/",
    title: TITLE,
    description:
      "A fleet of AI systems built, shipped and operated end to end — and the lesson each one taught. Based in Zürich.",
    images: [
      { url: "/assets/og.jpg", width: 1200, height: 630, alt: "Victor Citroën — AI Systems Builder & Founder, Zürich." },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: "A fleet of AI systems, built and operated end to end. Zürich.",
    images: ["/assets/og.jpg"],
  },
  other: {
    "geo.region": "CH-ZH",
    "geo.placename": "Zürich, Switzerland",
  },
};

export const viewport: Viewport = {
  themeColor: "#090d15",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`h-full antialiased ${display.variable} ${mono.variable} ${body.variable}`}
    >
      <body className="min-h-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll />
        <SiteNav />
        {children}
      </body>
    </html>
  );
}
