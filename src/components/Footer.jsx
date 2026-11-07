import { contact, social, logoImage } from '../data/site.js';

const siteLinks = [
  ['Work.', '#work'], ['Services.', '#solutions'], ['Approach.', '#capabilities'], ['Pricing.', '#packages'], ['Academy.', '#academy'],
];
const externalLinks = [
  ['YouTube.', social.youtube], ['TikTok.', social.tiktok], ['Facebook.', social.facebook],
  ['Behance.', social.behance], ['WhatsApp.', contact.whatsapp],
];

export default function Footer() {
  // TODO(developer): connect the newsletter form to your mailing list (e.g. Mailchimp, Brevo).
  const subscribe = e => e.preventDefault();

  return (
    <footer data-dark>
      <div className="wrap">
        <div className="bye">Cheers<i>.</i></div>
        <div className="f-grid">
          <ul className="f-big">
            {siteLinks.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}
          </ul>
          <ul className="f-small">
            <li><a href="#contact">Contact us.</a></li>
            {externalLinks.map(([label, href]) => (
              <li key={label}><a href={href} target="_blank" rel="noopener">{label}</a></li>
            ))}
          </ul>
          <div className="f-news">
            <h3 className="t-m">Get LeeHarvey in your inbox.</h3>
            <form onSubmit={subscribe}>
              <input type="email" placeholder="Email address" aria-label="Email address" />
              <button aria-label="Subscribe">→</button>
            </form>
            <small>We respect your inbox. Trends, tips and new work, once a month.</small>
            <p className="addr">
              {contact.address[0]}<br />{contact.address[1]}<br />{contact.email} · {contact.phone}
            </p>
          </div>
        </div>
        <div className="f-bottom">
          <img src={logoImage} alt="LeeHarvey Creative Agency" />
          <span>Copyright © {new Date().getFullYear()} LeeHarvey Creative Agency. All rights reserved.</span>
          <span>Privacy. Legal notices.</span>
        </div>
      </div>
    </footer>
  );
}
