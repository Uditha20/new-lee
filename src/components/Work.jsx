import { useRef } from 'react';
import { projects, social } from '../data/site.js';
import { useScrollFrame, stickyProgress, isDesktop, prefersReducedMotion } from '../lib/motion.js';

export default function Work() {
  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  const barRef = useRef(null);

  // Desktop: vertical scroll drives the project cards sideways. Mobile: cards simply stack.
  useScrollFrame(() => {
    const track = trackRef.current;
    if (isDesktop() && !prefersReducedMotion()) {
      const p = stickyProgress(wrapRef.current);
      track.style.transform = `translateX(${-p * (track.scrollWidth - innerWidth)}px)`;
      barRef.current.style.setProperty('--w', p.toFixed(3));
    } else {
      track.style.transform = '';
    }
  });

  return (
    <section className="work" id="work" data-dark>
      <div className="wrap work-intro">
        <h2 className="t-mega fu">Our work.</h2>
      </div>
      <div className="track-wrap" ref={wrapRef}>
        <div className="track-sticky">
          <div className="track" ref={trackRef}>
            {projects.map(p => (
              <a key={p.title} className="proj" href={social.behance} target="_blank" rel="noopener">
                <img className="ph" src={p.image} alt={p.imageAlt} />
                <div className="shot"><img src={p.shot} alt={p.shotAlt} /></div>
                <div className="meta">
                  <small>{p.tag}</small>
                  <h3>{p.title} <span>{p.line}</span></h3>
                </div>
              </a>
            ))}
            <a className="proj end" href={social.behance} target="_blank" rel="noopener">
              <small className="label">Behance ↗</small>
              <h3>See every project. <span>Our full portfolio lives on Behance.</span></h3>
              <span className="btn white" style={{ alignSelf: 'flex-start' }}>View portfolio <span className="ar">→</span></span>
            </a>
          </div>
          <div className="progress"><i ref={barRef} /></div>
        </div>
      </div>
    </section>
  );
}
