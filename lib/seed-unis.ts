/* ===== Swiss universities & student orgs — outreach targets =====
   Curated + engine-scraped 2026-07-04 by Billi. Emails included only when
   found on the institution's own domain; where empty, use the contact form
   or Enrich — the primaryFocus note says which office to target. */

import type { EngineRow } from "@/lib/studio";
import type { SeedList } from "@/lib/seed-leads";

export const UNIS_LIST: SeedList = {
  id: "universities",
  title: "Universities & Student Orgs",
  pitch:
    "Get known where the builders are made: offer a hackathon (sponsor/mentor/judge) or a practitioner guest talk — \"shipping real AI systems\" beats theory. Route via the entrepreneurship office or student club named on each card, not the rectorate. Flagships: START Hack (Mar), HackZurich + Swiss {ai} Weeks (Sep).",
  leads: [
  {
    "name": "ETH Zürich",
    "website": "https://ethz.ch",
    "category": "Universities & Student Orgs",
    "location": "Zürich",
    "primaryFocus": "University. Target: Student Project House, AI Center + Entrepreneur Club events; hackathon sponsor/mentor or guest talk.",
    "phone": "+41446321111"
  },
  {
    "name": "EPFL",
    "website": "https://epfl.ch",
    "category": "Universities & Student Orgs",
    "location": "Lausanne",
    "primaryFocus": "University. Target: EPFL Innovation Park + AI Center; guest talk on shipping real AI systems.",
    "phone": "+41216933000"
  },
  {
    "name": "University of Zurich (UZH)",
    "website": "https://uzh.ch",
    "category": "Universities & Student Orgs",
    "location": "Zürich",
    "primaryFocus": "University. Target: UZH Innovation Hub + Dept. of Informatics; AI-builder guest lecture.",
    "email": "webredaktion@kommunikation.uzh.ch",
    "phone": "+41 44 634 11 11"
  },
  {
    "name": "University of St. Gallen (HSG)",
    "website": "https://unisg.ch",
    "category": "Universities & Student Orgs",
    "location": "St. Gallen",
    "primaryFocus": "University. Target: START Global roots here — entrepreneurship guest talks land well.",
    "phone": "+41 61 333 22 22"
  },
  {
    "name": "University of Basel",
    "website": "https://unibas.ch",
    "category": "Universities & Student Orgs",
    "location": "Basel",
    "primaryFocus": "University. Target: Innovation Office; life-science AI angle."
  },
  {
    "name": "University of Bern",
    "website": "https://unibe.ch",
    "category": "Universities & Student Orgs",
    "location": "Bern",
    "primaryFocus": "University. Target: Innovation Office / CS institute.",
    "phone": "+41 31 684 81 11 ("
  },
  {
    "name": "University of Geneva",
    "website": "https://unige.ch",
    "category": "Universities & Student Orgs",
    "location": "Geneva",
    "primaryFocus": "University. Target: Centre Universitaire d'Informatique; FR-language talk.",
    "phone": "+41 (0)22 379 71 11"
  },
  {
    "name": "University of Lausanne (UNIL)",
    "website": "https://unil.ch",
    "category": "Universities & Student Orgs",
    "location": "Lausanne",
    "primaryFocus": "University. Target: HEC Lausanne entrepreneurship track."
  },
  {
    "name": "University of Fribourg",
    "website": "https://unifr.ch",
    "category": "Universities & Student Orgs",
    "location": "Fribourg",
    "primaryFocus": "University. Bilingual DE/FR audience; CS dept."
  },
  {
    "name": "University of Neuchâtel",
    "website": "https://unine.ch",
    "category": "Universities & Student Orgs",
    "location": "Neuchâtel",
    "primaryFocus": "University. Smaller = easier access; CS + management depts."
  },
  {
    "name": "University of Lucerne",
    "website": "https://unilu.ch",
    "category": "Universities & Student Orgs",
    "location": "Lucerne",
    "primaryFocus": "University. Young university; open to practitioner formats.",
    "email": "weiterbildung@unilu.ch",
    "phone": "+41 41 229 50 00"
  },
  {
    "name": "USI Università della Svizzera italiana",
    "website": "https://usi.ch",
    "category": "Universities & Student Orgs",
    "location": "Lugano",
    "primaryFocus": "University. Target: USI Startup Centre; IT-language region, strong informatics faculty.",
    "phone": "+41586664000"
  },
  {
    "name": "ZHAW",
    "website": "https://zhaw.ch",
    "category": "Universities & Student Orgs",
    "location": "Winterthur/Zürich",
    "primaryFocus": "Applied Sciences. Very practice-oriented — ideal for a hands-on AI-systems workshop; Centre for AI.",
    "email": "info@zhaw.ch",
    "phone": "+41589347171"
  },
  {
    "name": "HSLU (Lucerne UAS)",
    "website": "https://hslu.ch",
    "category": "Universities & Student Orgs",
    "location": "Lucerne",
    "primaryFocus": "Applied Sciences. Target: Applied AI + Digital Business units; Hackathon culture (HackdaysLU).",
    "email": "info@hslu.ch",
    "phone": "+41-41-228-42-42"
  },
  {
    "name": "FHNW",
    "website": "https://fhnw.ch",
    "category": "Universities & Student Orgs",
    "location": "Basel/Brugg-Windisch",
    "primaryFocus": "Applied Sciences. Business + engineering schools both run student events.",
    "email": "kommunikation@fhnw.ch"
  },
  {
    "name": "BFH (Bern UAS)",
    "website": "https://bfh.ch",
    "category": "Universities & Student Orgs",
    "location": "Bern/Biel",
    "primaryFocus": "Applied Sciences. Engineering-heavy; hackathon partnerships."
  },
  {
    "name": "OST (Eastern Switzerland UAS)",
    "website": "https://ost.ch",
    "category": "Universities & Student Orgs",
    "location": "St. Gallen/Rapperswil",
    "primaryFocus": "Applied Sciences. Rapperswil = strong software-engineering campus.",
    "email": "info@ost.ch",
    "phone": "058 257 4930"
  },
  {
    "name": "HES-SO",
    "website": "https://hes-so.ch",
    "category": "Universities & Student Orgs",
    "location": "Western Switzerland",
    "primaryFocus": "Applied Sciences. Umbrella of FR-speaking UAS; one contact opens many schools.",
    "email": "master@hes-so.ch",
    "phone": "+41 21 320 11 11 -"
  },
  {
    "name": "SUPSI",
    "website": "https://supsi.ch",
    "category": "Universities & Student Orgs",
    "location": "Lugano/Manno",
    "primaryFocus": "Applied Sciences. Ticino applied AI (IDSIA heritage — Schmidhuber's old lab)."
  },
  {
    "name": "FHGR (Grisons UAS)",
    "website": "https://fhgr.ch",
    "category": "Universities & Student Orgs",
    "location": "Chur",
    "primaryFocus": "Applied Sciences. Digital business + computational science; small and approachable.",
    "email": "hochschule@fhgr.ch",
    "phone": "+41812862424"
  },
  {
    "name": "HWZ Zürich",
    "website": "https://fh-hwz.ch",
    "category": "Universities & Student Orgs",
    "location": "Zürich",
    "primaryFocus": "Applied Sciences. Part-time professionals — perfect audience for the agency offer itself.",
    "phone": "+41 43 322 26 00"
  },
  {
    "name": "ZHdK (Zurich University of the Arts)",
    "website": "https://zhdk.ch",
    "category": "Universities & Student Orgs",
    "location": "Zürich",
    "primaryFocus": "Arts. Creative-AI angle — the video engine IS the demo; guest talk on AI filmmaking.",
    "phone": "0564141457"
  },
  {
    "name": "EHL Hospitality Business School",
    "website": "https://ehl.edu",
    "category": "Universities & Student Orgs",
    "location": "Lausanne",
    "primaryFocus": "Hospitality. Events/hospitality tech angle — The Circle case study fits perfectly.",
    "phone": "+41 21 785 11 11"
  },
  {
    "name": "ETH Entrepreneur Club",
    "website": "https://entrepreneur-club.org",
    "category": "Universities & Student Orgs",
    "location": "Zürich",
    "primaryFocus": "Student Org. Runs START Hack-adjacent events; direct line to builders.",
    "email": "bucur.borcoman@entrepreneur-club.org"
  },
  {
    "name": "START Global (HSG)",
    "website": "https://startglobal.org",
    "category": "Universities & Student Orgs",
    "location": "St. Gallen",
    "primaryFocus": "Student Org. Runs START Summit + START Hack — flagship student startup events in Europe.",
    "email": "talent@startglobal.org",
    "phone": "022 14247 72"
  },
  {
    "name": "HackZurich",
    "website": "https://hackzurich.com",
    "category": "Universities & Student Orgs",
    "location": "Zürich",
    "primaryFocus": "Student Org. Europe's biggest hackathon — apply as mentor/partner/speaker."
  }
] as EngineRow[],
};
