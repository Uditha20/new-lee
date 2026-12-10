import { useRef, useState } from "react";
import { HERO } from "../data/content.js";
import TiltCard from "./TiltCard.jsx";
import { Icon } from "./Icons.jsx";
import "./Hero.css";

export default function Hero() {
  const videoRef = useRef(null);
  const [withSound, setWithSound] = useState(false);

  const playWithSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = false;
    v.currentTime = 0;
    v.controls = true;
    v.play();
    setWithSound(true);
  };

  return (
    <section id="hero" className="hero sec sec--black">
      <div className="glow glow--sage glow--tl" />
      <div className="glow glow--sand glow--br" />
      <div className="floor" aria-hidden="true" />

      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="eyebrow" data-reveal><i />London creative agency</span>
          <h1 className="hero-title" data-reveal data-reveal-delay="0.05">
            {HERO.title}<span className="dot">.</span>
          </h1>
          <p className="hero-greet" data-reveal data-reveal-delay="0.1">
            {HERO.greet[0]}<br /><span className="grad">{HERO.greet[1]}</span>
          </p>
          <p className="hero-tag" data-reveal data-reveal-delay="0.15">{HERO.tag}</p>
          <div className="hero-ctas" data-reveal data-reveal-delay="0.2">
            <a className="btn btn--sand" href={HERO.primary.href} target="_blank" rel="noreferrer">
              {HERO.primary.label} <span className="ar">→</span>
            </a>
            <a className="btn btn--ghost" href={HERO.secondary.href}>{HERO.secondary.label}</a>
          </div>
          <p className="hero-note" data-reveal data-reveal-delay="0.25"><Icon.chat /> {HERO.note}</p>
        </div>

        <div className="hero-media" data-reveal data-reveal-delay="0.15">
          <div className="hero-media-label">
            <span className="live"><i />{HERO.video.label}</span>
            <span>{HERO.video.caption}</span>
          </div>

          <TiltCard className="hero-frame glass" tone="sand" max={6}>
            <video
              ref={videoRef}
              src={HERO.video.src}
              poster={HERO.video.poster}
              autoPlay muted loop playsInline preload="metadata"
            />
            {!withSound && (
              <>
                <button className="hero-play z4" onClick={playWithSound} aria-label="Watch the video with sound">
                  <span className="hero-play-btn"><Icon.play /></span>
                  <span className="hero-play-text">Watch the video</span>
                </button>
                <span className="hero-sound z2"><Icon.sound /> Tap for sound</span>
              </>
            )}
          </TiltCard>

          <div className="hero-chip hero-chip--a glass" aria-hidden="true">
            <b>Free</b> strategy call
          </div>
          <div className="hero-chip hero-chip--b glass" aria-hidden="true">
            <span className="pulse-dot" /> Reply within 24h
          </div>
        </div>
      </div>

      <a className="hero-scroll" href="#approach" aria-label="Scroll to next section"><span /></a>
    </section>
  );
}
