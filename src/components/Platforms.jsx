import { PLATFORMS } from "../data/content.js";
import TiltCard from "./TiltCard.jsx";
import "./Platforms.css";

const TONES = ["mint", "sand", "sage", "mint", "sand", "sage", "mint", "sand"];

export default function Platforms() {
  return (
    <section className="sec sec--ink platforms">
      <div className="glow glow--mint glow--bl" />
      <div className="wrap">
        <header className="head">
          <div data-reveal>
            <span className="eyebrow"><i />Platforms</span>
            <h2 className="title">{PLATFORMS.title[0]}<br /><span className="grad">{PLATFORMS.title[1]}</span></h2>
          </div>
          <p className="lede" data-reveal data-reveal-delay="0.1">{PLATFORMS.lede}</p>
        </header>

        <ul className="pf-grid">
          {PLATFORMS.items.map((p, i) => (
            <li key={p.name} data-reveal data-reveal-delay={(i % 4) * 0.06}>
              <TiltCard className="pf-tile glass" tone={TONES[i]} max={14}>
                <span className="pf-mark z4" aria-hidden="true">{p.mark}</span>
                <span className="pf-name z2">{p.name}</span>
              </TiltCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
