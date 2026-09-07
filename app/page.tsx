import Link from "next/link";

// The front door for victorcitroen.com — two studios, one builder.
// Fully self-contained styling (prefixed #vcc-hub) so it never touches the
// shared design system in globals.css. The consultancy site lives at /systems.

const css = `
#vcc-hub{
  --bg:#0a0b0e;--card:#111318;--line:rgba(255,255,255,.09);
  --cream:#f4f2ec;--muted:#9b968b;--teal:#54cdba;--bronze:#c9a15f;
  min-height:100dvh;
  background:var(--bg);color:var(--cream);
  font-family:-apple-system,"Helvetica Neue","Segoe UI",Arial,sans-serif;-webkit-font-smoothing:antialiased;
  background-image:
    radial-gradient(820px 460px at 20% -10%,rgba(84,205,186,.10),transparent 60%),
    radial-gradient(820px 460px at 82% -8%,rgba(201,161,95,.10),transparent 60%);
  display:flex;flex-direction:column;
}
#vcc-hub *{box-sizing:border-box;margin:0;padding:0}
#vcc-hub .head{font-family:"Futura","Century Gothic",system-ui,sans-serif}
#vcc-hub .wrap{
  width:100%;max-width:1060px;margin:0 auto;
  min-height:100dvh;
  display:flex;flex-direction:column;justify-content:center;
  padding:clamp(20px,3.5vh,40px) 5vw;gap:clamp(16px,2.6vh,28px);
}
#vcc-hub .top{text-align:center}
#vcc-hub .eye{font-size:11px;letter-spacing:.34em;text-transform:uppercase;color:var(--bronze);font-weight:600}
#vcc-hub .top h1{font-size:clamp(27px,4.6vw,46px);font-weight:600;letter-spacing:-.015em;margin-top:11px;line-height:1.05}
#vcc-hub .top h1 em{font-style:italic;font-weight:400}
#vcc-hub .top p{font-size:clamp(12.5px,1.6vw,15px);color:var(--muted);margin-top:11px;max-width:48ch;margin-inline:auto;line-height:1.5}
#vcc-hub .grid{display:grid;grid-template-columns:1fr 1fr;gap:clamp(15px,2.2vw,24px)}
@media(max-width:760px){#vcc-hub .grid{grid-template-columns:1fr}}
#vcc-hub .card{
  position:relative;cursor:pointer;background:var(--card);border:1px solid var(--line);border-radius:22px;overflow:hidden;
  display:flex;flex-direction:column;
  box-shadow:0 34px 90px -44px rgba(0,0,0,.8);
  transition:transform .5s cubic-bezier(.2,.8,.2,1),box-shadow .5s,border-color .5s;
}
#vcc-hub .badge,#vcc-hub .live{pointer-events:none}
#vcc-hub .card:hover{transform:translateY(-6px);box-shadow:0 46px 100px -44px rgba(0,0,0,.92)}
#vcc-hub .card.left:hover{border-color:rgba(84,205,186,.5)}
#vcc-hub .card.right:hover{border-color:rgba(201,161,95,.5)}
#vcc-hub .thumb{position:relative;aspect-ratio:16/9;overflow:hidden;background:#05060a}
#vcc-hub .thumb video{width:100%;height:100%;object-fit:cover;display:block}
#vcc-hub .thumb::after{content:"";position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(180deg,transparent 58%,rgba(17,19,24,.72))}
#vcc-hub .badge{position:absolute;left:14px;top:14px;z-index:3;font-size:9.5px;letter-spacing:.2em;text-transform:uppercase;font-weight:700;
  padding:6px 12px;border-radius:99px;background:rgba(0,0,0,.5);backdrop-filter:blur(6px)}
#vcc-hub .left .badge{color:var(--teal);border:1px solid rgba(84,205,186,.42)}
#vcc-hub .right .badge{color:var(--bronze);border:1px solid rgba(201,161,95,.42)}
#vcc-hub .live{position:absolute;right:14px;top:14px;z-index:3;display:flex;align-items:center;gap:6px;
  font-size:9.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--cream);
  padding:6px 11px;border-radius:99px;background:rgba(0,0,0,.42);backdrop-filter:blur(6px)}
#vcc-hub .live .dot{width:6px;height:6px;border-radius:99px;background:#ff5a4d;animation:vcchubpulse 1.8s infinite}
#vcc-hub .body{padding:clamp(15px,1.9vw,21px);display:flex;flex-direction:column;gap:8px;flex:1}
#vcc-hub .body h2{font-size:clamp(20px,2.7vw,27px);font-weight:600;letter-spacing:-.01em;line-height:1.04}
#vcc-hub .body .sub{font-size:10.5px;letter-spacing:.15em;text-transform:uppercase;color:var(--muted)}
#vcc-hub .body p{font-size:12.5px;line-height:1.5;color:var(--muted)}
#vcc-hub .cta{position:relative;z-index:2;display:inline-flex;align-items:center;gap:9px;margin-top:auto;align-self:flex-start;
  padding:11px 20px;border-radius:99px;font-size:12.5px;font-weight:600;letter-spacing:.02em;
  text-decoration:none;transition:gap .3s,filter .3s}
#vcc-hub .cta.primary::after{content:"";position:absolute;inset:0;z-index:1}
#vcc-hub .left .cta{background:var(--teal);color:#062a25}
#vcc-hub .right .cta{background:var(--bronze);color:#2a1e08}
#vcc-hub .cta:hover{filter:brightness(1.07)}
#vcc-hub .card:hover .cta.primary{gap:14px}
#vcc-hub .mini{position:relative;z-index:2;font-size:11.5px;color:var(--muted);text-decoration:none;margin-top:9px;align-self:flex-start}
#vcc-hub .mini:hover{color:var(--cream)}
#vcc-hub .foot{text-align:center;font-size:11px;letter-spacing:.05em;color:var(--muted)}
@keyframes vcchubpulse{0%{box-shadow:0 0 0 0 rgba(255,90,77,.55)}70%{box-shadow:0 0 0 7px rgba(255,90,77,0)}100%{box-shadow:0 0 0 0 rgba(255,90,77,0)}}
`;

export default function Home() {
  return (
    <div id="vcc-hub">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="wrap">
        <div className="top">
          <div className="eye">Victor Citroen · Zürich</div>
          <h1 className="head">
            Two studios. <em>One builder.</em>
          </h1>
          <p>I build AI systems that run in the real world — and I turn them into cinematic film. Pick a door.</p>
        </div>

        <div className="grid">
          <div className="card left">
            <div className="thumb">
              <span className="badge">The AI Studio</span>
              <span className="live"><span className="dot" />On set</span>
              <video src="/assets/hub/studio.mp4" poster="/assets/hub/studio.jpg" autoPlay muted loop playsInline preload="auto" />
            </div>
            <div className="body">
              <h2 className="head">VCCMEDIA.CH</h2>
              <div className="sub">AI Commercials &amp; Ad Films</div>
              <p>Cinema-grade commercials and ad films — generated by AI, delivered in days.</p>
              <a className="cta primary" href="https://vccmedia.ch/" target="_blank" rel="noopener">Enter the Studio →</a>
            </div>
          </div>

          <div className="card right">
            <div className="thumb">
              <span className="badge">The Consultancy</span>
              <span className="live"><span className="dot" />Building</span>
              <video src="/assets/hub/builder.mp4" poster="/assets/hub/builder.jpg" autoPlay muted loop playsInline preload="auto" />
            </div>
            <div className="body">
              <h2 className="head">AI Project Development</h2>
              <div className="sub">Victor Citroen · AI Systems Builder</div>
              <p>Custom AI systems, agents and automation — built for your business, end to end.</p>
              <Link className="cta primary" href="/systems">Enter →</Link>
              <a className="mini" href="mailto:hello@victorcitroen.com?subject=Role">…or offer me a role ↗</a>
            </div>
          </div>
        </div>

        <div className="foot">Both under victorcitroen.com · hello@victorcitroen.com</div>
      </div>
    </div>
  );
}
