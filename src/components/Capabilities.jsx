import { useRef } from 'react';
import { capabilities } from '../data/site.js';
import { useScrollFrame, stickyProgress, clamp, isDesktop, prefersReducedMotion } from '../lib/motion.js';

export default function Capabilities() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  // Desktop: cards slide up one after another into a cascading row. Mobile: sticky stack.
  useScrollFrame(() => {
    const animate = isDesktop() && !prefersReducedMotion();
    const cp = animate ? stickyProgress(sectionRef.current) : 0;
    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      if (!animate) { card.style.transform = ''; return; }
      const local = clamp((cp - i * 0.22) / 0.4);
      const ease = 1 - Math.pow(1 - local, 3);
      card.style.transform = `translateY(${i * 7 + (1 - ease) * 110}vh)`;
    });
  });

  return (
    <section className="caps" id="capabilities" ref={sectionRef}>
      <div className="caps-sticky">
        <div className="wrap caps-head">
          <h2 className="t-mega">Capabilities.</h2>
          <p className="t-m">Creative-led, AI-accelerated.</p>
        </div>
        <div className="cards">
          {capabilities.map((c, i) => (
            <article key={c.title} className={`card c${i + 1}`} style={{ '--i': i }} ref={el => (cardRefs.current[i] = el)}>
              <h3>{c.title}</h3>
              <div className="img"><img className="ph" src={c.image} alt={c.alt} /></div>
              <ul>{c.items.map(item => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
