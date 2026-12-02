import { Hero } from "@/components/hero";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { SystemsBoard } from "@/components/systems-board";
import { WorkGallery } from "@/components/work-gallery";
import { ContactForm } from "@/components/contact-form";
import { SystemBuilder } from "@/components/system-builder";
import { PartnersMarquee } from "@/components/partners-marquee";
import { systems, stats, clients, experience, events } from "@/lib/site-data";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.16em] text-accent">
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <main id="top">
      <Hero />
      <SystemBuilder />

      {/* ===== Built with — the full stack, servers & suppliers ===== */}
      <section aria-label="Technology stack" className="px-6 pb-20">
        <div className="mx-auto max-w-[1120px]">
          <Reveal>
            <p className="mb-1 text-center text-[12px] uppercase tracking-[0.16em] text-muted">
              Built with
            </p>
            <p className="mb-6 text-center text-[13px] text-muted/70">
              AI models · cloud &amp; servers · 3D rendering · data intelligence · markets &amp; quant
            </p>
            <PartnersMarquee />
          </Reveal>
        </div>
      </section>

      {/* ===== Systems — the fleet ===== */}
      <section id="systems" className="border-t border-line px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-[1120px]">
          <Reveal className="max-w-[760px]">
            <SectionLabel>AI Projects</SectionLabel>
            <h2 className="tracking-tighter2 text-[clamp(34px,5vw,56px)] font-semibold leading-[1.05]">
              10 Systems.
            </h2>
            <p className="mt-5 text-[17px] leading-relaxed text-muted">
              Built, shipped and operated end to end — codenamed because several run live. Tap any
              system for the film and the <span className="italic text-bronze">lesson</span> it
              taught me — or test one live below. Happy to walk through any architecture in person.
            </p>
          </Reveal>

          <SystemsBoard items={systems} />
        </div>
      </section>

      {/* ===== Work — the portfolio, image-first ===== */}
      <section id="work" className="border-t border-line bg-paper2 px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-[1120px]">
          <Reveal className="max-w-[760px]">
            <SectionLabel>Apps / Web</SectionLabel>
            <h2 className="tracking-tighter2 text-[clamp(34px,5vw,56px)] font-semibold leading-[1.05]">
              Client Portfolio.
            </h2>
            <p className="mt-5 text-[17px] leading-relaxed text-muted">
              Delivered through <b className="font-semibold text-ink">SeaiLab</b> and{" "}
              <b className="font-semibold text-ink">VCC</b> — automotive, fintech, real estate,
              healthcare, travel, government and e-commerce. Swipe through.
            </p>
          </Reveal>
        </div>
        <div className="mx-auto max-w-[1120px]">
          <Reveal delay={0.06}>
            <WorkGallery />
          </Reveal>
        </div>
      </section>

      {/* ===== Proof — the dark "pro" moment ===== */}
      <section id="proof" className="bg-[#1d1d1f] px-6 py-24 text-[#f5f5f7] sm:py-28">
        <div className="mx-auto max-w-[1120px]">
          <Reveal>
            <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.16em] text-[#2997ff]">
              Proof
            </p>
          </Reveal>
          <Stagger className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#3a3a3c] bg-[#3a3a3c] lg:grid-cols-4">
            {stats.map((s) => (
              <StaggerItem key={s.l} className="bg-[#262628] px-6 py-8">
                <div className="text-[clamp(32px,4.5vw,48px)] font-semibold leading-none tracking-tight">
                  {s.n}
                </div>
                <div className="mt-2.5 text-[12px] uppercase tracking-wider text-[#a1a1a6]">{s.l}</div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.08}>
            <p className="mt-8 max-w-[860px] text-[15px] leading-relaxed text-[#d2d2d7]">
              On the record: a Volkswagen service-operations platform across 200+ dealerships, a
              GDPR-compliant AI support system delivered in the Netherlands, and a luxury event
              ticketed end to end at Baur au Lac, Zürich.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ===== About ===== */}
      <section id="about" className="border-t border-line px-6 py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-12 md:grid-cols-[260px_1fr]">
          <Reveal>
            <div className="mx-auto h-56 w-56 overflow-hidden rounded-full border border-line shadow-[0_20px_44px_-22px_rgba(0,0,0,0.4)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/founder.jpg"
                alt="Victor Citroën"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <SectionLabel>About</SectionLabel>
              <h2 className="tracking-tighter2 text-[clamp(30px,4.2vw,46px)] font-semibold">
                Victor Citroën
              </h2>
              <p className="mt-1.5 text-[15px] font-medium tracking-wide text-accent">
                Forward Deployed AI Engineer · LLM Systems &amp; Product · Zürich
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="mt-6 max-w-[620px] space-y-4 text-[15.5px] leading-relaxed text-muted">
                <p>
                  Almost ten years across fintech, enterprise software and AI products in Europe, LATAM
                  and the US. Most recently I designed and shipped a production LLM system: a two-model
                  gateway (local Ollama + Anthropic Claude) with confidence-scored routing, PII
                  redaction and GDPR-grade audit logging.
                </p>
                <p>
                  Before that I sold knowledge-graph AI to tier-1 banks in London, co-founded a
                  software studio that served 40+ clients in 10+ countries (including a platform
                  across 200+ Volkswagen Mexico dealerships), and led product and technology as
                  co-founder of a USD 500K-funded PC game.
                </p>
                <p>
                  Today I build daily with Claude Code, MCP and multi-agent workflows, shipping in days
                  what used to take a team weeks. I'm technical enough to build it and commercial enough
                  to ship it.
                </p>
              </div>
              <p className="mt-6 text-[13.5px] text-muted">
                Dutch, Spanish &amp; English — native · Italian B2 · Portuguese B1 · German A2
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://www.linkedin.com/in/victorcitroen/"
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-[14px] font-medium text-accent transition-colors hover:bg-[rgba(0,113,227,0.06)]"
                >
                  LinkedIn ↗
                </a>
                <a
                  href="/cv.pdf"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Download CV
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Record ===== */}
      <section id="record" className="border-t border-line bg-paper2 px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-[900px]">
          <Reveal>
            <SectionLabel>Record</SectionLabel>
          </Reveal>
          <Stagger className="mt-4">
            {experience.map((j) => (
              <StaggerItem key={j.role}>
                <div className="grid grid-cols-1 gap-1 border-b border-line py-6 transition-[padding] duration-300 hover:pl-2.5 sm:grid-cols-[1fr_auto] sm:gap-6">
                  <div>
                    <div className="text-[17px] font-semibold tracking-tight">{j.role}</div>
                    <div className="mt-0.5 text-[14px] text-muted">{j.org}</div>
                  </div>
                  <div className="text-[13px] text-muted sm:self-center sm:text-right">{j.meta}</div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.08}>
            <p className="mt-10 text-[14px] leading-[1.9] text-muted">
              <span className="mr-2 font-semibold uppercase tracking-wider text-accent text-[11px]">Named work</span>
              {clients.join("  ·  ")}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ===== Events ===== */}
      <section id="events" className="border-t border-line px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-[900px]">
          <Reveal>
            <SectionLabel>Events</SectionLabel>
            <h2 className="tracking-tighter2 text-[clamp(30px,4.2vw,46px)] font-semibold leading-[1.08]">
              Out in the field.
            </h2>
            <p className="mt-4 max-w-[620px] text-[16px] leading-relaxed text-muted">
              Hackathons, talks and the rooms where the AI scene actually meets.
            </p>
          </Reveal>
          <Stagger className="mt-10 grid grid-cols-1 gap-5">
            {events.map((e) => (
              <StaggerItem key={e.title}>
                <div className="overflow-hidden rounded-3xl border border-line bg-paper2 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.22)]">
                  {e.img && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={e.img}
                      alt={e.imgAlt || e.title}
                      loading="lazy"
                      className="aspect-[21/9] w-full object-cover object-[50%_35%]"
                    />
                  )}
                  <div className="flex flex-col gap-3 p-7 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">{e.tag}</span>
                      <h3 className="mt-1.5 text-[20px] font-semibold tracking-tight">{e.title}</h3>
                      <p className="mt-2 max-w-[520px] text-[14.5px] leading-relaxed text-muted">{e.desc}</p>
                    </div>
                    <div className="shrink-0 text-[13px] text-muted sm:text-right">
                      <div>{e.where}</div>
                      <div className="mt-0.5">{e.when}</div>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ===== Contact ===== */}
      <section id="contact" className="border-t border-line px-6 py-28 sm:py-36">
        <div className="mx-auto max-w-[820px] text-center">
          <Reveal>
            <SectionLabel>Contact</SectionLabel>
            <h2 className="tracking-tighter2 text-[clamp(30px,4.6vw,52px)] font-semibold leading-[1.08]">
              Something should exist?
            </h2>
            <p className="mx-auto mt-5 max-w-[520px] text-[16.5px] leading-relaxed text-muted">
              Open to consulting engagements and senior AI roles in Zürich and across Switzerland.
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="mt-10">
              <ContactForm />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[14px] text-muted">
              <a href="mailto:hello@victorcitroen.com" className="transition-colors hover:text-ink">hello@victorcitroen.com</a>
              <a href="tel:+41798310369" className="transition-colors hover:text-ink">+41 79 831 0369</a>
              <span>Zürich, Switzerland</span>
              <a href="https://www.linkedin.com/in/victorcitroen/" target="_blank" rel="noopener" className="transition-colors hover:text-ink">/in/victorcitroen ↗</a>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-line px-6 py-9">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-x-6 gap-y-3 text-[13px] text-muted">
          <span>© 2026 Victor Citroën — Zürich, Switzerland</span>
          <div className="flex items-center gap-6">
            <a href="/privacy" className="transition-colors hover:text-ink">Privacy</a>
            <a href="#top" className="transition-colors hover:text-ink">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
