import { Hero } from "@/components/hero";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { SystemsBoard } from "@/components/systems-board";
import { WorkGallery } from "@/components/work-gallery";
import { ContactForm } from "@/components/contact-form";
import { SystemBuilder } from "@/components/system-builder";
import { PartnersMarquee } from "@/components/partners-marquee";
import { systems, stats, clients, experience, events } from "@/lib/site-data";

function SectionLabel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`snum ${className}`}>{children}</p>
  );
}

export default function Home() {
  return (
    <main id="top">
      <Hero />
      <SystemBuilder />

      {/* ===== Built with — the full stack, servers & suppliers ===== */}
      <section aria-label="Technology stack" className="px-6 pb-20 pt-16">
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
            <SectionLabel>01 — AI Projects</SectionLabel>
            <h2 className="sec-title">
              10 Systems. <em>Built and run.</em>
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
            <SectionLabel>02 — Apps / Web</SectionLabel>
            <h2 className="sec-title">
              Client <em>portfolio.</em>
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
      <section id="proof" className="border-t border-line px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-[1120px]">
          <Reveal>
            <p className="snum">03 — Proof</p>
          </Reveal>
          <Stagger className="grid grid-cols-2 gap-px overflow-hidden rounded-[18px] border border-line bg-line lg:grid-cols-4">
            {stats.map((s) => (
              <StaggerItem key={s.l} className="bg-paper px-6 py-8">
                <div className="futura text-[clamp(32px,4.5vw,48px)] font-extrabold leading-none tracking-[-0.02em] text-accent">
                  {s.n}
                </div>
                <div className="mt-2.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-muted">{s.l}</div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.08}>
            <p className="mt-8 max-w-[860px] text-[15px] leading-relaxed text-muted">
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
              <SectionLabel>04 — About</SectionLabel>
              <h2 className="sec-title">
                Victor <em>Citroën</em>
              </h2>
              <p className="mt-1.5 text-[12px] font-semibold uppercase tracking-[0.2em] text-accent">
                AI Systems Builder &amp; Founder · Polypus Technologies, Zürich
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="mt-6 max-w-[620px] space-y-4 text-[15.5px] leading-relaxed text-muted">
                <p>
                  Ten-plus years building and shipping technology across Europe, LATAM and the US — a
                  software studio in Caracas, a funded game studio as COO, enterprise platforms, and
                  now a fleet of AI systems run from Zürich.
                </p>
                <p>
                  Hands-on with the whole stack: agents, automation, media pipelines, data products.
                  Technical enough to build it, commercial enough to ship it and make it pay.
                </p>
              </div>
              <p className="mt-6 text-[13.5px] text-muted">
                Dutch, Spanish &amp; English — native · Italian — professional · Portuguese —
                conversational · German — improving in Zürich
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://www.linkedin.com/in/victorcitroen/"
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-[14px] font-medium text-accent transition-colors hover:bg-[rgba(206,169,108,0.06)]"
                >
                  LinkedIn ↗
                </a>
                <a
                  href="/cv.pdf"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[14px] font-medium text-on-accent transition-colors hover:bg-[var(--accent-hover)]"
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
            <SectionLabel>05 — Record</SectionLabel>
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
              <span className="mr-2 text-[11px] font-bold uppercase tracking-[0.24em] text-accent">Named work</span>
              {clients.join("  ·  ")}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ===== Events ===== */}
      <section id="events" className="border-t border-line px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-[900px]">
          <Reveal>
            <SectionLabel>06 — Events</SectionLabel>
            <h2 className="sec-title">
              Out in <em>the field.</em>
            </h2>
            <p className="mt-4 max-w-[620px] text-[16px] leading-relaxed text-muted">
              Hackathons, talks and the rooms where the AI scene actually meets.
            </p>
          </Reveal>
          <Stagger className="mt-10 grid grid-cols-1 gap-5">
            {events.map((e) => (
              <StaggerItem key={e.title}>
                <div className="overflow-hidden rounded-[14px] border border-line bg-paper2 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.22)]">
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
            <SectionLabel className="center">07 — Contact</SectionLabel>
            <h2 className="sec-title">
              Something should <em>exist?</em>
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
