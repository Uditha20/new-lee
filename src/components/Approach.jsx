import { useEffect, useRef } from "react";
import { APPROACH } from "../data/content.js";
import TiltCard from "./TiltCard.jsx";
import { Icon } from "./Icons.jsx";
import "./Approach.css";

/* Statement section: words light up as you scroll, then a 3D showreel card. */
export default function Approach() {
  const textRef = useRef(null);
  const words = APPROACH.body.split(" ");

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const spans = [...el.querySelectorAll(".w")];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      spans.forEach((s) => s.classList.add("on"));
      return;
    }
    let raf = 0;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const n = Math.round(p * spans.length);
      spans.forEach((s, i) => s.classList.toggle("on", i < n));
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <section id="approach" className="sec sec--deep approach">
      <div className="glow glow--sage glow--tr" />
      <div className="wrap">
        <span className="eyebrow" data-reveal><i />Our approach</span>
        <h2 className="title title--xl approach-title" data-reveal>
          {APPROACH.title[0]}<br />{APPROACH.title[1]} <span className="grad">{APPROACH.title[2]}</span>
        </h2>

        <div className="approach-grid">
          <p className="approach-text" ref={textRef}>
            <strong>{APPROACH.lead} </strong>
            {words.map((w, i) => <span className="w" key={i}>{w} </span>)}
          </p>

          <TiltCard className="approach-photo glass" tone="mint" max={7} data-reveal>
            <img src={APPROACH.image.src} alt={APPROACH.image.alt} loading="lazy" />
            <span className="approach-badge z4"><i />{APPROACH.badge}</span>
          </TiltCard>
        </div>

        <TiltCard as="a" href={APPROACH.showreel.href} target="_blank" rel="noreferrer"
                  className="showreel glass" tone="sand" max={4} data-reveal>
          <img src={APPROACH.showreel.image.src} alt={APPROACH.showreel.image.alt} loading="lazy" />
          <span className="showreel-play z4"><Icon.play /> {APPROACH.showreel.label}</span>
          <span className="showreel-cap z2">{APPROACH.showreel.caption}</span>
        </TiltCard>
      </div>
    </section>
  );
}
