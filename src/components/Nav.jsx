import { useEffect, useState } from "react";
import { NAV, LINKS } from "../data/content.js";
import { Icon } from "./Icons.jsx";
import "./Nav.css";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    // scroll-spy: the active link is the section that crosses the line 40% down
    // the screen. Measured on every scroll, so jumps and fast scrolls never leave
    // a stale highlight (an IntersectionObserver can miss sections it skips over).
    const ids = NAV.map((n) => n.href.slice(1));
    let raf = 0;
    const update = () => {
      setScrolled(window.scrollY > 24);
      const line = window.innerHeight * 0.4;
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) current = id;
      }
      setActive(current);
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

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <div className="nav-bar">
        <a className="nav-logo" href="#hero" aria-label="LeeHarvey home">
          LeeHarvey<span className="dot">.</span>
        </a>

        <nav aria-label="Main">
          <ul className="nav-links">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className={active === n.href.slice(1) ? "is-active" : ""}
                   aria-current={active === n.href.slice(1) ? "location" : undefined}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-end">
          <a className="btn btn--sand nav-cta" href={LINKS.whatsapp} target="_blank" rel="noreferrer">
            Let's talk
          </a>
          <button className="nav-burger" aria-label={open ? "Close menu" : "Open menu"}
                  aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? <Icon.close /> : <Icon.menu />}
          </button>
        </div>
      </div>

      <div className="nav-sheet" hidden={!open}>
        <ul>
          {NAV.map((n, i) => (
            <li key={n.href} style={{ "--i": i }}>
              <a href={n.href} onClick={() => setOpen(false)}>{n.label}<span className="dot">.</span></a>
            </li>
          ))}
        </ul>
        <a className="btn btn--sand btn--block" href={LINKS.whatsapp} target="_blank" rel="noreferrer">
          Book a free call <span className="ar">→</span>
        </a>
      </div>
    </header>
  );
}
