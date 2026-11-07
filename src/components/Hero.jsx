import { useEffect, useRef, useState } from 'react';
import { contact, vsl } from '../data/site.js';
import { prefersReducedMotion } from '../lib/motion.js';

export default function Hero() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) videoRef.current?.pause();
  }, []);

  // Muted preview loops; clicking restarts it from the top with sound and controls.
  const play = () => {
    const v = videoRef.current;
    setPlaying(true);
    v.loop = false;
    v.muted = false;
    v.controls = true;
    v.currentTime = 0;
    v.play();
  };

  return (
    <section className="hero" id="hero" data-dark>
      <div className="wrap">
        <div className="hero-copy">
          <h1>Hello<i>.</i></h1>
          <p className="greet">If you can imagine it, we can make it.</p>
          <p className="hero-tag">A London creative agency making social content, short-form video, AI content and websites that turn followers into customers.</p>
          <div className="hero-ctas">
            <a href={contact.whatsapp} target="_blank" rel="noopener" className="btn sand">Book a free call <span className="ar">→</span></a>
            <a href="#packages" className="btn ghost">See packages</a>
          </div>
          <p className="hero-note">Free strategy call · Reply within 24 hours on WhatsApp</p>
        </div>

        <div>
          <div className="vsl-label">
            <span className="live"><i /> Watch first</span>
            <span>Why brands grow with LeeHarvey</span>
          </div>
          <div className={`vsl${playing ? ' playing' : ''}`}>
            <video ref={videoRef} autoPlay muted loop playsInline preload="metadata" poster={vsl.poster}>
              <source src={vsl.srcDesktop} type="video/mp4" media="(min-width: 861px)" />
              <source src={vsl.srcMobile} type="video/mp4" />
            </video>
            <button className="vsl-cover" onClick={play} aria-label="Play video with sound">
              <span className="ring">
                <svg width="30" height="34" viewBox="0 0 30 34" fill="#1c3029"><path d="M30 17 0 34V0z" /></svg>
              </span>
              <b>Watch the video</b>
              <small>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M11 5 6 9H2v6h4l5 4V5z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /></svg>
                Tap for sound
              </small>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
