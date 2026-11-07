import { useRef, useState } from 'react';
import { statement, social } from '../data/site.js';
import { useScrollFrame, clamp, prefersReducedMotion } from '../lib/motion.js';

const words = statement.scrub.split(' ');

export default function Statement() {
  const scrubRef = useRef(null);
  const reelRef = useRef(null);
  const [lit, setLit] = useState(0);

  useScrollFrame(() => {
    // Words darken one by one as the paragraph scrolls through the viewport.
    const r = scrubRef.current.getBoundingClientRect();
    const p = prefersReducedMotion() ? 1 : clamp((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35));
    setLit(Math.round(p * words.length));

    // Showreel image eases from zoomed-in to normal as it enters.
    const m = reelRef.current.getBoundingClientRect();
    reelRef.current.style.setProperty('--m', clamp(1 - m.top / innerHeight).toFixed(3));
  });

  return (
    <section className="sec statement" id="approach">
      <div className="wrap">
        <h2 className="fu">We make brands<br />impossible to <span className="accent">scroll past.</span></h2>

        <div className="statement-2">
          <div className="scrub" ref={scrubRef}>
            <p>
              {words.map((w, i) => (
                <span key={i} className={`w${i < lit ? ' on' : ''}`}>{w}{i < words.length - 1 ? ' ' : ''}</span>
              ))}
            </p>
          </div>
          <div className="person fu">
            <span className="badge">Your trusted creative partner</span>
            <img src={statement.partnerImage} alt="Creative working at a laptop in a bright studio" />
          </div>
        </div>

        <a href={social.youtube} target="_blank" rel="noopener" className="showreel fu" ref={reelRef}>
          <img className="ph" src={statement.showreelImage} alt="Video editor working across two monitors" />
          <span className="btn play">▶ Play showreel</span>
          <span className="cap">Showreel 2026 · Video, social & AI content</span>
        </a>
      </div>
    </section>
  );
}
