import { useState } from 'react';
import { packages } from '../data/site.js';

function Plan({ plan }) {
  return (
    <div className={['plan', plan.variant].filter(Boolean).join(' ')}>
      <div className="top">
        <span className="label">{plan.name}</span>
        {plan.badge && <span className="pop">{plan.badge}</span>}
      </div>
      <div className="price">
        {plan.prefix && <small>{plan.prefix}</small>}
        {plan.price}
        {plan.unit && <small> {plan.unit}</small>}
      </div>
      <p>{plan.desc}</p>
      <ul>
        {plan.features.map(f => {
          const [text, note] = Array.isArray(f) ? f : [f];
          return <li key={text}>{text}{note && <> <em>{note}</em></>}</li>;
        })}
      </ul>
      <a href="#contact" className="btn">{plan.cta ?? 'Choose plan'}</a>
    </div>
  );
}

export default function Packages() {
  const [tab, setTab] = useState('business');

  return (
    <section className="sec packages" id="packages">
      <div className="wrap">
        <div className="head">
          <h2 className="t-xl fu">Packages.</h2>
          <div className="seg fu" role="tablist">
            {Object.entries(packages).map(([key, group]) => (
              <button key={key} role="tab" aria-selected={tab === key} className={tab === key ? 'on' : ''} onClick={() => setTab(key)}>
                {group.label}
              </button>
            ))}
          </div>
        </div>
        <div className="plans">
          {packages[tab].plans.map(plan => <Plan key={plan.name} plan={plan} />)}
        </div>
      </div>
    </section>
  );
}
