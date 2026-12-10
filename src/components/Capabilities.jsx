import { CAPABILITIES } from "../data/content.js";
import TiltCard from "./TiltCard.jsx";
import { Icon } from "./Icons.jsx";
import "./Capabilities.css";

export default function Capabilities() {
  return (
    <section id="capabilities" className="sec sec--deep caps">
      <div className="glow glow--sand glow--tr" />
      <div className="floor" aria-hidden="true" />
      <div className="wrap">
        <header className="head">
          <div data-reveal>
            <span className="eyebrow"><i />How we work</span>
            <h2 className="title title--xl">{CAPABILITIES.title}</h2>
          </div>
          <p className="lede caps-lede" data-reveal data-reveal-delay="0.1">{CAPABILITIES.lede}</p>
        </header>

        <div className="caps-grid">
          {CAPABILITIES.items.map((c, i) => (
            <TiltCard key={c.name} className="cap glass" tone={c.tone} max={8}
                      data-reveal data-reveal-delay={i * 0.1}>
              <div className="cap-top z3">
                <span className="cap-num">0{i + 1}</span>
                <h3>{c.name}</h3>
              </div>
              <div className="cap-img z2">
                <img src={c.image.src} alt={c.image.alt} loading="lazy" />
              </div>
              <ul className="check-list z3">
                {c.points.map((p) => <li key={p}><Icon.check />{p}</li>)}
              </ul>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
