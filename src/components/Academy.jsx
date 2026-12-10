import { ACADEMY } from "../data/content.js";
import TiltCard from "./TiltCard.jsx";
import { Icon } from "./Icons.jsx";
import "./Academy.css";

export default function Academy() {
  return (
    <section id="academy" className="sec sec--ink academy">
      <div className="glow glow--sage glow--br" />
      <div className="wrap">
        <header className="head">
          <div data-reveal>
            <span className="eyebrow"><i />Free learning</span>
            <h2 className="title">Growth <span className="grad">Academy.</span></h2>
          </div>
          <p className="lede" data-reveal data-reveal-delay="0.1">{ACADEMY.lede}</p>
        </header>

        <div className="ac-grid">
          {ACADEMY.items.map((a, i) => (
            <TiltCard key={a.name} as="a" href={a.href} target="_blank" rel="noreferrer"
                      className={`ac glass ${a.big ? "ac--big" : ""}`} tone={a.tone} max={7}
                      data-reveal data-reveal-delay={i * 0.08}>
              <span className="ac-img z1">
                <img src={a.image.src} alt={a.image.alt} loading="lazy" />
                {a.big && <span className="ac-play"><Icon.play /></span>}
              </span>
              <span className="ac-body z3">
                <small>{a.platform}</small>
                <b>{a.name} <span>{a.text}</span></b>
              </span>
              <span className="ac-go z4"><Icon.arrowUpRight /></span>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
