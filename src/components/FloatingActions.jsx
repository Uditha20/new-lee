import { useEffect, useState } from "react";
import { LINKS, REEL_THUMBS, APPROACH } from "../data/content.js";
import { Icon } from "./Icons.jsx";
import "./FloatingActions.css";

/* Floating WhatsApp button + dismissible showreel mini-player.
   They appear after the hero and step aside wherever they would cover
   something that matters: the big showreel, the price cards, the contact
   form and the footer. Closing the mini-player is remembered for the visit. */
const REEL_KEY = "lh-reel-closed";
// Sections the floating pieces must not sit on top of
const HIDE_REEL = [".showreel", "#packages .plans", "#contact"];
const HIDE_ALL = ["#contact .contact-form", ".footer"];

const readClosed = () => {
  try { return sessionStorage.getItem(REEL_KEY) === "1"; } catch { return false; }
};

export default function FloatingActions() {
  const [visible, setVisible] = useState(false);
  const [reelHidden, setReelHidden] = useState(false);
  const [reelOpen, setReelOpen] = useState(() => !readClosed());
  const [thumb, setThumb] = useState(0);

  useEffect(() => {
    // true when the element covers the bottom strip of the screen (where the floating UI sits)
    const inBottomStrip = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return false;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      return r.top < vh - 24 && r.bottom > vh - 260;
    };
    let raf = 0;
    const update = () => {
      const pastHero = window.scrollY > window.innerHeight * 0.8;
      setVisible(pastHero && !HIDE_ALL.some(inBottomStrip));
      setReelHidden(HIDE_REEL.some(inBottomStrip));
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // cycle thumbnails only while the mini-player is actually on screen
  const reelShown = visible && reelOpen && !reelHidden;
  useEffect(() => {
    if (!reelShown) return;
    const t = setInterval(() => setThumb((i) => (i + 1) % REEL_THUMBS.length), 3200);
    return () => clearInterval(t);
  }, [reelShown]);

  const closeReel = () => {
    setReelOpen(false);
    try { sessionStorage.setItem(REEL_KEY, "1"); } catch { /* private mode */ }
  };

  return (
    <div className={`fab ${visible ? "is-visible" : ""}`}>
      <a className="fab-wa" href={LINKS.whatsapp} target="_blank" rel="noreferrer"
         aria-label="Get a quote on WhatsApp" tabIndex={visible ? 0 : -1}>
        <span className="fab-wa-dot"><Icon.chat /></span> <span className="fab-wa-text">Get a quote</span>
      </a>

      {reelOpen && (
        <div className={`fab-reel ${reelHidden ? "is-away" : ""}`}>
          <a href={APPROACH.showreel.href} target="_blank" rel="noreferrer" aria-label="Play showreel on YouTube"
             tabIndex={reelShown ? 0 : -1}>
            {REEL_THUMBS.map((src, i) => (
              <img key={src} src={src} alt="" className={i === thumb ? "on" : ""} loading="lazy" />
            ))}
            <span className="fab-reel-play"><Icon.play /> Play showreel</span>
          </a>
          <button className="fab-reel-x" onClick={closeReel} aria-label="Close showreel preview"
                  tabIndex={reelShown ? 0 : -1}>
            <Icon.close />
          </button>
        </div>
      )}
    </div>
  );
}
