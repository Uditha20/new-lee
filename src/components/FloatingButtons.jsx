import { useEffect, useState } from 'react';
import { contact, social, reelThumbs } from '../data/site.js';
import { useScrollFrame, prefersReducedMotion } from '../lib/motion.js';

export default function FloatingButtons() {
  const [show, setShow] = useState(false);
  const [thumb, setThumb] = useState(0);

  // Appear once the hero has scrolled away; hide again over the footer.
  useScrollFrame(() => {
    const hero = document.getElementById('hero');
    const footer = document.querySelector('footer');
    if (!hero || !footer) return;
    setShow(hero.getBoundingClientRect().bottom < innerHeight * 0.4 && footer.getBoundingClientRect().top > innerHeight * 0.7);
  });

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = setInterval(() => setThumb(t => (t + 1) % reelThumbs.length), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <a className={`reel-mini${show ? ' show' : ''}`} href={social.youtube} target="_blank" rel="noopener" aria-label="Play showreel">
        {reelThumbs.map((src, i) => <img key={src} className={`ph${i === thumb ? ' on' : ''}`} src={src} alt="" />)}
        <span>▶ Play showreel</span>
      </a>
      <a className={`wa${show ? ' show' : ''}`} href={contact.whatsapp} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z" /></svg>
        <b>Get a quote</b>
      </a>
    </>
  );
}
