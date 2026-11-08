import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/smooth-scroll";
import { AutoplayRescue } from "@/components/autoplay-rescue";
import { SiteNav } from "@/components/site-nav";
import { jsonLd } from "@/lib/jsonld";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  style: ["normal", "italic"],
  display: "swap",
});

const TITLE = "Victor Citroën — AI Systems Builder & Founder · Zürich";
const DESC =
  "AI Systems Builder & Founder in Zürich. A fleet of AI systems — agents, automation, media engines, data products, trading research — built, shipped and operated end to end. 30+ products delivered across three continents.";

export const metadata: Metadata = {
  metadataBase: new URL("https://victorcitroen.com"),
  title: TITLE,
  description: DESC,
  keywords: [
    "AI specialist", "AI specialist Zürich", "AI specialist Switzerland", "AI systems builder", "AI consultant Zürich", "AI consultant Switzerland", "custom AI systems", "build AI system", "AI agency Zürich", "AI automation agency Switzerland", "hire AI developer Zürich",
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
  themeColor: "#08090b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`h-full antialiased ${inter.variable} ${instrument.variable}`}>
      <body className="min-h-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll />
        <AutoplayRescue />
        <SiteNav />
        {children}
      </body>
    </html>
  );
}
