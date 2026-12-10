import { useState } from "react";
import { PACKAGES } from "../data/content.js";
import TiltCard from "./TiltCard.jsx";
import { Icon } from "./Icons.jsx";
import "./Packages.css";

/* Tell the contact form which plan was picked, so the visitor doesn't have to retype it. */
function choosePlan(tab, plan) {
  const name = plan.name.replace(/\.$/, "");
  const price = [plan.prefix, plan.price, plan.suffix].filter(Boolean).join(" ").replace(" /", "/");
  window.dispatchEvent(new CustomEvent("lh:plan", { detail: { tab: tab.id, name, label: `${name} (${price})` } }));
}

export default function Packages() {
  const [tab, setTab] = useState(PACKAGES.tabs[0].id);
  const current = PACKAGES.tabs.find((t) => t.id === tab);

  return (
    <section id="packages" className="sec sec--deep packages">
      <div className="glow glow--mint glow--tl" />
      <div className="glow glow--sand glow--br" />
      <div className="wrap">
        <header className="head">
          <div data-reveal>
            <span className="eyebrow"><i />Pricing</span>
            <h2 className="title title--xl">{PACKAGES.title}</h2>
          </div>
          <div className="seg glass" role="tablist" aria-label="Package type" data-reveal data-reveal-delay="0.1">
            {PACKAGES.tabs.map((t) => (
              <button key={t.id} role="tab" aria-selected={tab === t.id}
                      className={tab === t.id ? "on" : ""} onClick={() => setTab(t.id)}>
                {t.label}
              </button>
            ))}
            <span className="seg-pill" style={{ "--i": PACKAGES.tabs.findIndex((t) => t.id === tab) }} aria-hidden="true" />
          </div>
        </header>

        <div className="plans" role="tabpanel" key={tab}>
          {current.plans.map((p, i) => (
            <TiltCard key={i} className={`plan glass ${p.featured ? "plan--featured" : ""}`}
                      tone={p.featured ? "sand" : i % 2 ? "sage" : "mint"} max={6}
                      style={{ "--d": `${i * 0.07}s` }}>
              <div className="plan-top z2">
                <span className="plan-name">{p.name}</span>
                {p.badge && <span className="plan-badge">{p.badge}</span>}
              </div>
              <div className="plan-price z4">
                {p.prefix && <small>{p.prefix}</small>}
                <strong>{p.price}</strong>
                {p.suffix && <small>{p.suffix}</small>}
              </div>
              <p className="plan-desc z2">{p.desc}</p>
              <ul className="check-list z3">
                {p.features.map(([main, extra]) => (
                  <li key={main}><Icon.check /><span>{main}{extra && <em> {extra}</em>}</span></li>
                ))}
              </ul>
              <a className={`btn btn--block z4 ${p.featured ? "btn--sand" : "btn--ghost"}`} href="#enquiry"
                 onClick={() => choosePlan(current, p)}>
                {p.cta} <span className="ar">→</span>
              </a>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
