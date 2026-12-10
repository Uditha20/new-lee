import { useEffect, useRef } from "react";
import { WORK } from "../data/content.js";
import TiltCard from "./TiltCard.jsx";
import { Icon } from "./Icons.jsx";
import "./Work.css";

/* Desktop: vertical scroll drives a horizontal track (sticky).
   Mobile / reduced motion: plain swipeable carousel with scroll-snap. */
export default function Work() {
  const outerRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const outer = outerRef.current;
    const track = trackRef.current;
    if (!outer || !track) return;

    const mq = window.matchMedia("(min-width: 901px) and (prefers-reduced-motion: no-preference)");
    let raf = 0;
    let distance = 0;

    const measure = () => {
      if (!mq.matches) {
        outer.style.height = "";
        track.style.transform = "";
        return;
      }
      distance = Math.max(0, track.scrollWidth - window.innerWidth);
      outer.style.height = `${distance + window.innerHeight}px`;
      update();
    };
    const update = () => {
      if (!mq.matches) return;
      const r = outer.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight || 1)));
      track.style.transform = `translate3d(${-p * distance}px,0,0)`;
      outer.style.setProperty("--progress", p.toFixed(4));
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    mq.addEventListener?.("change", measure);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
      mq.removeEventListener?.("change", measure);
    };
  }, []);

  return (
    <section id="work" className="work sec--black">
      <div className="glow glow--sage glow--tl" />
      <div className="wrap work-intro">
        <span className="eyebrow" data-reveal><i />Selected work</span>
        <div className="head">
          <h2 className="title title--mega" data-reveal>Our <span className="grad">work.</span></h2>
          <p className="lede" data-reveal data-reveal-delay="0.1">{WORK.lede}</p>
        </div>
      </div>

      <div className="work-outer" ref={outerRef}>
        <div className="work-sticky">
          <div className="work-track" ref={trackRef}>
            {WORK.projects.map((p) => (
              <TiltCard key={p.name} as="a" href={WORK.more.href} target="_blank" rel="noreferrer"
                        className="proj glass" tone={p.tone} max={5}>
                <img className="proj-bg" src={p.image.src} alt={p.image.alt} loading="lazy" />
                <span className="proj-shade" />
                {p.shot && (
                  <span className="proj-shot z4">
                    <img src={p.shot.src} alt={p.shot.alt || p.name} loading="lazy"
                         onError={(e) => { e.currentTarget.parentElement.style.display = "none"; }} />
                  </span>
                )}
                <span className="proj-meta z3">
                  <small>{p.tag}</small>
                  <b>{p.name} <span>{p.text}</span></b>
                </span>
                <span className="proj-go z4"><Icon.arrowUpRight /></span>
              </TiltCard>
            ))}

            <TiltCard as="a" href={WORK.more.href} target="_blank" rel="noreferrer"
                      className="proj proj--more" tone="sand" max={5}>
              <small className="z2">{WORK.more.tag}</small>
              <b className="z3">{WORK.more.name} <span>{WORK.more.text}</span></b>
              <span className="btn btn--sand z4">{WORK.more.cta} <span className="ar">→</span></span>
            </TiltCard>
          </div>

          <div className="wrap work-progress" aria-hidden="true"><span /></div>
        </div>
      </div>
    </section>
  );
}
