import { SERVICES } from "../data/content.js";
import TiltCard from "./TiltCard.jsx";
import { Icon } from "./Icons.jsx";
import "./Services.css";

export default function Services() {
  return (
    <section id="solutions" className="sec sec--ink services">
      <div className="glow glow--sage glow--tl" />
      <div className="glow glow--sand glow--br" />
      <div className="floor" aria-hidden="true" />
      <div className="wrap">
        <header className="head">
          <div data-reveal>
            <span className="eyebrow"><i />Services</span>
            <h2 className="title">{SERVICES.title} <span className="grad">{SERVICES.titleAccent}</span></h2>
          </div>
          <p className="lede" data-reveal data-reveal-delay="0.1">{SERVICES.lede}</p>
        </header>

        <div className="svc-grid">
          {SERVICES.items.map((s, i) => {
            const Ico = Icon[s.icon];
            return (
              <TiltCard key={s.title} as="a" href="#packages" className="svc glass" tone={s.tone}
                        data-reveal data-reveal-delay={(i % 3) * 0.08}>
                <span className="svc-num z1" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className="svc-icon z4" aria-hidden="true"><Ico /></span>
                <h3 className="z3">{s.title}</h3>
                <p className="z2">{s.text}</p>
                <ul className="tag-list z2">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                <span className="svc-go z3">Explore <b>→</b></span>
              </TiltCard>
            );
          })}
        </div>

        <div className="svc-cta" data-reveal>
          <p><strong>{SERVICES.cta.text}</strong> {SERVICES.cta.sub}</p>
          <a className="btn btn--sand" href={SERVICES.cta.href}>{SERVICES.cta.label} <span className="ar">→</span></a>
        </div>
      </div>
    </section>
  );
}
