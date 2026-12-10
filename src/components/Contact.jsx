import { useEffect, useRef, useState } from "react";
import { CONTACT, LINKS } from "../data/content.js";
import TiltCard from "./TiltCard.jsx";
import { Icon } from "./Icons.jsx";
import "./Contact.css";

/* NOTE for developers:
   handleSubmit currently opens WhatsApp with the enquiry pre-filled.
   Replace it with your API / form service call if you want enquiries stored. */
export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", need: "", message: "" });
  const [sent, setSent] = useState(false);
  const [plan, setPlan] = useState(null);
  const nameRef = useRef(null);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  // A "Choose plan" click in Packages pre-fills the enquiry
  useEffect(() => {
    const onPlan = (e) => {
      const { tab, name, label } = e.detail;
      setPlan(label);
      setSent(false);
      const need = name === "Business Growth" ? "Business Growth package"
        : tab === "personal" && /website|custom/i.test(name) ? "Website"
        : "";
      if (need) setForm((f) => ({ ...f, need }));
      // focus the first field once the smooth scroll has landed
      setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 700);
    };
    window.addEventListener("lh:plan", onPlan);
    return () => window.removeEventListener("lh:plan", onPlan);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = [
      `Hi LeeHarvey, I'm ${form.name}.`,
      plan && `I'd like the ${plan} plan.`,
      form.need && `I'm interested in: ${form.need}.`,
      form.message,
      `Email: ${form.email}`,
      form.phone && `Phone: ${form.phone}`,
    ].filter(Boolean).join("\n");
    window.open(`${LINKS.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setSent(true);
  };

  return (
    <section id="contact" className="sec sec--deep contact">
      <div className="glow glow--sand glow--tl" />
      <div className="wrap contact-grid">
        <div className="contact-info">
          <span className="eyebrow" data-reveal><i />Contact</span>
          <h2 className="title title--xl" data-reveal>
            {CONTACT.title}<br /><span className="grad">{CONTACT.titleAccent}</span>
          </h2>

          <ul className="contact-list">
            <li data-reveal>
              <span className="ci-icon"><Icon.mail /></span>
              <span><small>Email</small><a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></span>
            </li>
            <li data-reveal data-reveal-delay="0.05">
              <span className="ci-icon"><Icon.phone /></span>
              <span><small>Phone & WhatsApp</small><a href={LINKS.whatsapp} target="_blank" rel="noreferrer">{LINKS.phoneDisplay}</a></span>
            </li>
            <li data-reveal data-reveal-delay="0.1">
              <span className="ci-icon"><Icon.pin /></span>
              <span><small>Studio</small><b>{CONTACT.studio}</b></span>
            </li>
          </ul>
        </div>

        <TiltCard as="form" id="enquiry" className="contact-form glass" tone="mint" max={3} onSubmit={handleSubmit} data-reveal>
          {plan && (
            <div className="cf-plan" role="status">
              <span><small>Selected plan</small>{plan}</span>
              <button type="button" onClick={() => setPlan(null)} aria-label="Remove selected plan"><Icon.close /></button>
            </div>
          )}
          <div className="cf-row">
            <label className="field">
              <input ref={nameRef} required placeholder=" " value={form.name} onChange={set("name")} autoComplete="name" />
              <span>Full name</span>
            </label>
            <label className="field">
              <input required type="email" placeholder=" " value={form.email} onChange={set("email")} autoComplete="email" />
              <span>Email</span>
            </label>
          </div>
          <div className="cf-row">
            <label className="field">
              <input type="tel" placeholder=" " value={form.phone} onChange={set("phone")} autoComplete="tel" />
              <span>Phone</span>
            </label>
            <label className="field field--select">
              <select value={form.need} onChange={set("need")} required>
                <option value="" disabled>What do you need?</option>
                {CONTACT.needs.map((n) => <option key={n}>{n}</option>)}
              </select>
            </label>
          </div>
          <label className="field">
            <textarea rows="5" placeholder=" " value={form.message} onChange={set("message")} />
            <span>Tell us about your project</span>
          </label>
          <button className="btn btn--sand btn--block cf-send" type="submit">
            Send message <span className="ar">→</span>
          </button>
          <p className="cf-note" aria-live="polite">
            {sent
              ? "Your message is ready in WhatsApp. Just hit send there."
              : <>Opens WhatsApp with your message filled in. We reply within 24 hours.<br />
                  Prefer email? <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></>}
          </p>
        </TiltCard>
      </div>
    </section>
  );
}
