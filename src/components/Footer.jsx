import { useState } from "react";
import { FOOTER, LINKS } from "../data/content.js";
import { Icon } from "./Icons.jsx";
import "./Footer.css";

const ext = (href) => href.startsWith("http");

/* NOTE for developers: the newsletter form only shows a thank-you state.
   Connect handleSubscribe to your mailing list (Mailchimp, Brevo, etc.). */
export default function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const handleSubscribe = (e) => { e.preventDefault(); setDone(true); };

  return (
    <footer className="footer sec--black">
      <div className="glow glow--sage glow--tl" />
      <div className="floor" aria-hidden="true" />
      <div className="wrap">
        <h2 className="footer-title" data-reveal>{FOOTER.title}<span className="dot">.</span></h2>

        <div className="footer-grid">
          <ul className="footer-nav">
            {FOOTER.nav.map((n) => <li key={n.href}><a href={n.href}>{n.label}.</a></li>)}
          </ul>
          <ul className="footer-social">
            {FOOTER.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} {...(ext(s.href) ? { target: "_blank", rel: "noreferrer" } : {})}>{s.label}</a>
              </li>
            ))}
          </ul>
          <div className="footer-news">
            <h3>{FOOTER.newsletter.title}</h3>
            <form className="news-form" onSubmit={handleSubscribe}>
              <label className="sr-only" htmlFor="news-email">Email address</label>
              <input id="news-email" type="email" required placeholder="Email address"
                     value={email} onChange={(e) => setEmail(e.target.value)} disabled={done} />
              <button type="submit" aria-label="Subscribe" disabled={done}><Icon.arrow /></button>
            </form>
            <p className="footer-muted">{done ? "You're in — see you next month." : FOOTER.newsletter.note}</p>
            <address className="footer-muted">
              {FOOTER.addressLines.map((l) => <span key={l}>{l}<br /></span>)}
              <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a> · <a href={LINKS.whatsapp} target="_blank" rel="noreferrer">{LINKS.phoneDisplay}</a>
            </address>
          </div>
        </div>

        <div className="footer-bottom">
          <a className="footer-logo" href="#hero">LeeHarvey<span className="dot">.</span></a>
          <span>{FOOTER.copyright}</span>
          {/* TODO(dev): point these to the real policy pages */}
          <span><a href="#privacy">Privacy.</a> <a href="#legal">Legal notices.</a></span>
        </div>
      </div>
    </footer>
  );
}
