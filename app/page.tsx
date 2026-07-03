import { Hero } from "@/components/hero";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { SystemsBoard } from "@/components/systems-board";
import { ContactForm } from "@/components/contact-form";
import { LogoMarquee } from "@/components/logo-marquee";
import { systems, stats, clients, experience } from "@/lib/site-data";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-tele mb-5 text-[12px] uppercase text-signal">{children}</p>
  );
}

export default function Home() {
  return (
    <main id="top">
      <Hero />

      {/* ===== Systems — the fleet ===== */}
      <section id="systems" className="border-t border-line px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-[1100px]">
          <Reveal className="max-w-[720px]">
            <Eyebrow>Systems</Eyebrow>
            <h2 className="font-display text-[clamp(34px,5vw,60px)] font-bold uppercase leading-[1.02] text-ice">
              Ten systems.
              <br />
              Ten lessons.
            </h2>
            <p className="mt-6 text-[16px] leading-relaxed text-slate">
              Built, shipped and operated end to end — codenamed because several run live.
              The <span className="italic text-brass">brass line</span> under each one is what it
              taught me. Happy to walk through any architecture in person.
            </p>
          </Reveal>

          <SystemsBoard items={systems} />
        </div>
      </section>

      {/* ===== Proof ===== */}
      <section id="proof" className="border-t border-line bg-panel px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[1100px]">
          <Reveal>
            <Eyebrow>Proof</Eyebrow>
          </Reveal>
          <Stagger className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line lg:grid-cols-4">
            {stats.map((s) => (
              <StaggerItem key={s.l} className="bg-void px-6 py-8">
                <div className="font-display text-[clamp(34px,4.5vw,52px)] font-bold leading-none text-ice">
                  {s.n}
                </div>
                <div className="font-tele mt-3 text-[11px] uppercase text-slate">{s.l}</div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.08}>
            <p className="mt-8 max-w-[860px] text-[14.5px] leading-relaxed text-slate">
              On the record: a Volkswagen service-operations platform across 200+ dealerships, a
              GDPR-compliant AI support system delivered in the Netherlands, and a luxury event
              ticketed end to end at Baur au Lac, Zürich.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mt-10">
              <LogoMarquee />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== About ===== */}
      <section id="about" className="border-t border-line px-6 py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1100px] grid-cols-1 items-center gap-12 md:grid-cols-[240px_1fr]">
          <Reveal>
            <div className="h-56 w-56 overflow-hidden rounded-lg border border-line grayscale">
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
              <Eyebrow>About</Eyebrow>
              <h2 className="font-display text-[clamp(28px,3.6vw,44px)] font-bold uppercase leading-[1.05] text-ice">
                Victor Citroën
              </h2>
              <p className="font-tele mt-2 text-[12px] uppercase text-signal">
                AI Systems Builder &amp; Founder · Polypus Technologies, Zürich
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="mt-6 max-w-[600px] space-y-4 text-[15.5px] leading-relaxed text-slate">
                <p>
                  Eight years building and shipping technology across Europe, LATAM and the US —
                  a software studio in Caracas, a funded game studio as COO, enterprise platforms,
                  and now a fleet of AI systems run from Zürich.
                </p>
                <p>
                  Hands-on with the whole stack: agents, automation, media pipelines, data products.
                  Technical enough to build it, commercial enough to ship it and make it pay.
                </p>
              </div>
              <p className="font-tele mt-6 text-[12px] uppercase text-slate">
                NL · ES · EN native — IT professional — PT conversational — DE improving in Zürich
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://www.linkedin.com/in/victorcitroen/"
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-2.5 text-[14px] text-ice transition-colors hover:border-signal hover:text-signal"
                >
                  LinkedIn ↗
                </a>
                <a
                  href="/cv.pdf"
                  className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-2.5 text-[14px] text-ice transition-colors hover:border-signal hover:text-signal"
                >
                  CV
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Record ===== */}
      <section id="record" className="border-t border-line px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-[1100px]">
          <Reveal>
            <Eyebrow>Record</Eyebrow>
          </Reveal>
          <Stagger>
            {experience.map((j) => (
              <StaggerItem key={j.role}>
                <div className="grid grid-cols-1 gap-1 border-b border-line py-5 transition-colors hover:bg-panel sm:grid-cols-[1fr_auto] sm:gap-6 sm:px-3">
                  <div>
                    <div className="text-[16.5px] font-medium text-ice">{j.role}</div>
                    <div className="mt-0.5 text-[13.5px] text-slate">{j.org}</div>
                  </div>
                  <div className="font-tele text-[12px] uppercase text-slate sm:self-center">{j.meta}</div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.08}>
            <p className="mt-10 max-w-[900px] text-[13.5px] leading-[1.9] text-slate">
              <span className="font-tele mr-2 text-[11px] uppercase text-signal">Named work</span>
              {clients.join("  ·  ")}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ===== Contact ===== */}
      <section id="contact" className="border-t border-line bg-panel px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-[820px] text-center">
          <Reveal>
            <Eyebrow>Contact</Eyebrow>
            <h2 className="font-display text-[clamp(30px,4.6vw,54px)] font-bold uppercase leading-[1.05] text-ice">
              Something should exist?
            </h2>
            <p className="mx-auto mt-5 max-w-[520px] text-[16px] leading-relaxed text-slate">
              Open to consulting engagements and senior AI roles in Zürich and across Switzerland.
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="mt-10">
              <ContactForm />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="font-tele mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[12.5px] uppercase text-slate">
              <a href="mailto:hello@victorcitroen.com" className="transition-colors hover:text-ice">hello@victorcitroen.com</a>
              <a href="tel:+41798310369" className="transition-colors hover:text-ice">+41 79 831 0369</a>
              <span>Zürich</span>
              <a href="https://www.linkedin.com/in/victorcitroen/" target="_blank" rel="noopener" className="transition-colors hover:text-ice">/in/victorcitroen ↗</a>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-line px-6 py-8">
        <div className="font-tele mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-x-6 gap-y-3 text-[11.5px] uppercase text-slate">
          <span>© 2026 Victor Citroën — Zürich</span>
          <div className="flex items-center gap-6">
            <a href="/privacy" className="transition-colors hover:text-ice">Privacy</a>
            <a href="#top" className="transition-colors hover:text-ice">Top ↑</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
