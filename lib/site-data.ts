export type SystemStatus = "LIVE" | "RESEARCH" | "SHIPPED";
export type System = {
  code: string;
  name: string;
  cat: string;
  status: SystemStatus;
  desc: string;
  lesson: string;
  img: string;
  video?: string;
  featured?: boolean;
  teaser: string;
  demo?: string;
};
export type Stat = { n: string; l: string };
export type Job = { role: string; org: string; meta: string };

/* The fleet. Codenamed on purpose — happy to walk through any architecture live. */
export const systems: System[] = [
  {
    code: "PYTHIA",
    teaser: "Three desks, one AI decision gate, zero human clicks. What it found out is the interesting part.",
    video: "/assets/sys-video/pythia.mp4?v=2",
    name: "Autonomous Trading Research",
    featured: true,
    img: "/assets/ai-pythia.jpg",
    cat: "Trading research",
    status: "LIVE",
    desc: "An autonomous trading-research firm — three execution desks, an AI decision gate, self-improvement loops, a weekly investor letter it writes itself.",
    lesson: "74 strategies and 250,000 trades proved the charts held no edge. A rigorous no is worth more than a lucky yes.",
  },
  {
    code: "SAGA",
    teaser: "A script goes in, a finished episode comes out. The middle is the secret.",
    video: "/assets/sys-video/saga.mp4?v=2",
    name: "AI Story-Video Engine",
    featured: true,
    img: "/assets/sys-saga.jpg",
    cat: "Media engine",
    status: "LIVE",
    desc: "An animated story-video engine — script to beats to bespoke frames to motion, assembled voice-locked, episode by episode.",
    lesson: "Retention is engineered per second, not hoped for.",
  },
  {
    code: "SENTINEL",
    teaser: "An AI that lives on my own machine and answers my messages. Ask me how it's caged.",
    video: "/assets/sys-video/sentinel.mp4?v=2",
    name: "Self-Hosted AI Agent",
    img: "/assets/ai-sentinel.jpg",
    cat: "Agents",
    status: "LIVE",
    desc: "A self-hosted autonomous agent on private infrastructure, behind a hardened loopback gateway, reachable from a chat app.",
    lesson: "An agent you can't audit is a liability. The gateway matters more than the model.",
  },
  {
    code: "HERMES",
    teaser: "Every domain, one inbox, no mail server owned. There's a trick to it.",
    video: "/assets/sys-video/hermes.mp4?v=2",
    name: "Multi-Domain Mail Platform",
    img: "/assets/sys-hermes.jpg",
    cat: "Infrastructure",
    status: "LIVE",
    desc: "A multi-domain mail platform — inbound routing, relay sending, one inbox for every property. No mail server owned.",
    lesson: "Own the stack; rent only the port you can't have.",
  },
  {
    code: "BEACON",
    teaser: "From first visit to signed quote on one surface. The concierge handles the night shift.",
    demo: "https://swads-version-3.vercel.app",
    video: "/assets/sys-video/beacon.mp4?v=2",
    name: "Marketing Site + AI CRM",
    img: "/assets/sys-beacon.jpg",
    cat: "Commerce systems",
    status: "LIVE",
    desc: "Marketing site, embedded CRM and an AI concierge for a Zürich wearable-media startup — one surface from first visit to signed quote.",
    lesson: "A form that fails silently costs real customers. Instrument every path.",
  },
  {
    code: "ATRIUM",
    teaser: "RSVP to wallet ticket in one flow. The door is the demo.",
    demo: "https://thecirclezurich.ch",
    video: "/assets/sys-video/atrium.mp4?v=2",
    name: "Event Guest & Ticketing System",
    img: "/assets/sys-atrium.jpg",
    cat: "Events",
    status: "LIVE",
    desc: "A luxury-event guest system — live RSVP, an organiser dashboard, native Apple & Google Wallet tickets at the door.",
    lesson: "The last ten percent — the ticket in the wallet — is the only part guests touch.",
  },
  {
    code: "PULSE",
    teaser: "Seven regions, one academic baseline, live market numbers. Watch it move.",
    demo: "https://ve-housing-tracker.vercel.app",
    video: "/assets/sys-video/pulse.mp4?v=2",
    name: "Housing-Market Tracker",
    img: "/assets/sys-pulse.jpg",
    cat: "Data products",
    status: "LIVE",
    desc: "A bilingual housing-market tracker — an academic pre-event baseline against a live scrape, across seven regions.",
    lesson: "A baseline turns news into measurement.",
  },
  {
    code: "QUARRY",
    teaser: "Point it at a question, get back a clean dataset. It just mapped every business worth contacting across Switzerland.",
    demo: "https://scrapper-engine-ruddy.vercel.app",
    video: "/assets/sys-video/quarry.mp4?v=2",
    name: "Scrapper Engine",
    img: "/assets/ai-quarry.jpg",
    cat: "Data tooling",
    status: "LIVE",
    desc: "AI data collection and enrichment across multiple APIs, with clean CSV and PDF exports.",
    lesson: "Data work is ten percent collection, ninety percent structure.",
  },
  {
    code: "ATELIER",
    teaser: "The catalogue writes itself. The taste doesn't.",
    demo: "https://soruel.com",
    video: "/assets/sys-video/atelier.mp4?v=2",
    name: "AI Commerce Engine",
    featured: true,
    img: "/assets/ai-atelier.jpg",
    cat: "Commerce systems",
    status: "LIVE",
    desc: "An AI commerce engine — catalogue, listing copy and storefront flows generated and orchestrated end to end.",
    lesson: "AI writes the catalogue. Taste is the moat.",
  },
  {
    code: "TICKER",
    teaser: "Signals in, history forever. Boring by design — that's why it survives.",
    video: "/assets/sys-video/ticker.mp4?v=2",
    name: "Market-Signal Pipeline",
    featured: true,
    img: "/assets/ai-ticker.jpg",
    cat: "Pipelines",
    status: "LIVE",
    desc: "A real-time market-signal pipeline — webhooks into a permanent, queryable log.",
    lesson: "Boring pipelines outlive clever strategies.",
  },
];

export const stats: Stat[] = [
  { n: "10", l: "Systems in operation" },
  { n: "30+", l: "Products shipped" },
  { n: "200+", l: "Dealerships on one platform" },
  { n: "3", l: "Continents" },
];

/* Named record — real engagements, real clients. */
export const clients: string[] = [
  "P100 · autonomous trading research, Zürich",
  "Polypustech · Venezuela Observatory — live tracking",
  "VW Service Xpress · 200+ dealerships, Mexico",
  "International Trucks — Uptime",
  "SAGE Jr. · GDPR-compliant AI support, Netherlands",
  "The Circle Zürich · Baur au Lac",
  "Varkalai · USD 500K-funded game studio",
  "ZanarPlus · healthcare, Colombia",
  "Trip Safety · United States",
  "GO Educational Tours",
  "Municipality of Lechería",
];

export const experience: Job[] = [
  { role: "Senior AI Technical Product Owner & CSM", org: "SF-ICT B.V. · Den Dungen, NL (remote)", meta: "May 2026 — present" },
  { role: "Founder & Principal", org: "Polypus Technologies · Zürich", meta: "Apr 2025 — present" },
  { role: "Co-Founder, IT Business Development & Head of Talent Acquisition", org: "369 Media · The Hague", meta: "Feb 2024 — Apr 2025" },
  { role: "Senior Technology Recruitment Consultant", org: "FRG Technology Consulting & Amoria Bond · Amsterdam", meta: "Feb 2023 — Jan 2024" },
  { role: "Chief Operating Officer (LATAM)", org: "Dekreed Interactive / Varkalai · Miami (remote)", meta: "Jan 2021 — Apr 2023" },
  { role: "Founder & Managing Director", org: "SeaiLab · Caracas", meta: "Sep 2018 — Dec 2021" },
  { role: "Fintech Business Development Executive", org: "DataSpartan Technologies · London", meta: "Aug 2017 — Jul 2018" },
];

export const stackAI: string[] = [
  "Claude", "Claude Code", "ChatGPT", "Gemini", "Antigravity", "Higgsfield",
  "ElevenLabs", "Hugging Face", "Whisper", "Ollama", "RAG pipelines", "Agentic workflows",
];
export const stackEng: string[] = [
  "Python", "TypeScript", "Next.js", "React", "Node.js", "Docker", "Linux / VPS",
  "n8n", "Supabase", "PostgreSQL", "Vercel", "Cloudflare", "ffmpeg", "Playwright",
  "Shopify", "REST / webhooks", "DNS · DKIM · SPF", "RLS & WAF", "age encryption", "GDPR by design",
];

export type WorkItem = { img: string; title: string; loc: string; ct: string; href?: string };
export const work: WorkItem[] = [
  { img: "/assets/p100.jpg", title: "P100", loc: "Zürich, Switzerland", ct: "Autonomous trading research · live ops" },
  { img: "/assets/polypustech.jpg", title: "Polypustech", loc: "Zürich, Switzerland", ct: "Data observatory · live tracking", href: "https://polypustech.com" },
  { img: "/assets/thecircle.jpg", title: "The Circle Zürich", loc: "Zürich, Switzerland", ct: "Luxury event · RSVP & guest CRM", href: "https://thecirclezurich.ch" },
  { img: "/assets/soruel.jpg", title: "Soruel", loc: "Miami, USA", ct: "Botanical hair-care e-commerce", href: "https://soruel.com" },
  { img: "/assets/hanaboua.jpg", title: "Hana Boua", loc: "Zürich ↔ Marrakech", ct: "Personal brand · skincare & events", href: "https://hanaboua.com" },
  { img: "/assets/servicexpress.jpg", title: "VW Service Xpress", loc: "Mexico", ct: "Service-ops · 200+ dealerships" },
  { img: "/assets/uptime.jpg", title: "International Trucks — Uptime", loc: "Mexico", ct: "Workforce compliance" },
  { img: "/assets/varkalai.jpg", title: "Varkalai — Cradle of Fate", loc: "USD 500K-funded", ct: "PC game · COO / Product Owner" },
  { img: "/assets/sheldon.jpg", title: "Sheldon", loc: "Argentina", ct: "AI commercial assistant" },
  { img: "/assets/tripsafety.jpg", title: "Trip Safety", loc: "United States", ct: "Student-safety platform" },
  { img: "/assets/goeducational.jpg", title: "GO Educational Tours", loc: "United States", ct: "Travel + trip builder" },
  { img: "/assets/zanarplus.jpg", title: "ZanarPlus", loc: "Colombia", ct: "Healthcare platform" },
  { img: "/assets/condesalud.jpg", title: "CondeSalud", loc: "Venezuela", ct: "Home healthcare" },
  { img: "/assets/home24.jpg", title: "Home24", loc: "Venezuela", ct: "Real-estate platform" },
  { img: "/assets/grau.jpg", title: "GRAÜ Inmobiliaria", loc: "Venezuela", ct: "Real-estate platform" },
  { img: "/assets/luxuryve.jpg", title: "Luxury Venezuela", loc: "Venezuela", ct: "Luxury real estate" },
  { img: "/assets/tradigi.jpg", title: "Tradigi", loc: "Venezuela", ct: "Crypto trading" },
  { img: "/assets/binnopay.jpg", title: "Binnopay", loc: "Venezuela", ct: "Crypto wallet & payments" },
  { img: "/assets/walletonia.jpg", title: "Walletonia", loc: "Venezuela", ct: "Gaming & crypto marketplace" },
  { img: "/assets/uven.jpg", title: "U-Ven", loc: "Venezuela", ct: "Rideshare app" },
  { img: "/assets/lecheria.jpg", title: "Lechería", loc: "Venezuela", ct: "Municipal / gov platform" },
  { img: "/assets/tomasreyna.jpg", title: "Dr. Tomás Reyna", loc: "Venezuela", ct: "Dental practice platform" },
  { img: "/assets/petitebreak.jpg", title: "PetiteBreak", loc: "Venezuela", ct: "Jewelry e-commerce" },
  { img: "/assets/twohi.jpg", title: "TWOHI", loc: "Venezuela", ct: "Multi-brand e-commerce" },
];

export type EventItem = {
  title: string;
  where: string;
  when: string;
  tag: string;
  desc: string;
  img?: string;
  imgAlt?: string;
};
export const events: EventItem[] = [
  {
    title: "Hack for the Futures",
    where: "London, UK",
    when: "June 2026",
    tag: "Hackathon · London Climate Action Week",
    desc: "Climate-action hackathon co-hosted with The Global Youth Coalition during London Climate Action Week. Teams spent the day building working prototypes across four tracks — climate finance & data, climate mitigation & energy, adaptation & resilience, and youth climate empowerment (ACE). I build and run the event's digital hub.",
    img: "/assets/events/hack-for-the-futures.jpg",
    imgAlt: "Hack for the Futures teams, mentors and judges at London Climate Action Week",
  },
  {
    title: "DMWF Europe — Digital Marketing World Forum",
    where: "RAI Amsterdam, NL",
    when: "Nov 25–26, 2025",
    tag: "Conference · MarTech & AI",
    desc: "Two days at Europe's definitive marketing-technology forum — 2,000+ senior marketers from the world's biggest brands comparing notes on AI, data, digital transformation and leadership. The conversations on what AI is actually changing in marketing are exactly what I turned into working systems: AI content engines, automation and data products that now run in production.",
    img: "/assets/events/dmwf-amsterdam.jpg",
    imgAlt: "Victor at DMWF Amsterdam, Day 2 — Digital Transformation & Leadership stage",
  },
];
