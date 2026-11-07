import { contact, enquiryTopics } from '../data/site.js';

export default function Contact() {
  // TODO(developer): send the form to your email service (e.g. Formspree, EmailJS or your own API).
  const handleSubmit = e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    console.info('Enquiry form submitted (not yet connected):', data);
  };

  return (
    <section className="sec contact" id="contact">
      <div className="wrap grid">
        <div>
          <h2 className="t-xl fu">Have a project? <span>We're here to help.</span></h2>
          <div className="details fu">
            <div><span>Email</span><a href={`mailto:${contact.email}`}>{contact.email}</a></div>
            <div><span>Phone & WhatsApp</span><a href={contact.whatsapp} target="_blank" rel="noopener">{contact.phone}</a></div>
            <div><span>Studio</span><p>{contact.address.join(' ')}</p></div>
          </div>
        </div>
        <form className="cf fu" onSubmit={handleSubmit}>
          <input name="name" placeholder="Full name" aria-label="Full name" required />
          <input name="email" type="email" placeholder="Email" aria-label="Email" required />
          <input name="phone" placeholder="Phone" aria-label="Phone" />
          <select name="topic" aria-label="Subject" defaultValue="">
            <option value="" disabled>What do you need?</option>
            {enquiryTopics.map(t => <option key={t}>{t}</option>)}
          </select>
          <textarea name="message" className="full" placeholder="Tell us about your project" aria-label="Message" />
          <button className="btn sand full">Send message <span className="ar">→</span></button>
        </form>
      </div>
    </section>
  );
}
