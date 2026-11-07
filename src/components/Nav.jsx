import { useState } from 'react';
import { navLinks, contact } from '../data/site.js';
import { useScrollFrame, isUnderLine } from '../lib/motion.js';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [overDark, setOverDark] = useState(true);

  // White bar over light sections, transparent over sections marked data-dark.
  useScrollFrame(() => {
    setOverDark([...document.querySelectorAll('[data-dark]')].some(el => isUnderLine(el)));
  });

  const classes = ['nav', (!overDark || open) && 'solid', open && 'open'].filter(Boolean).join(' ');

  return (
    <header className={classes}>
      <div className="wrap">
        <a href="#" className="logo">LeeHarvey</a>
        <ul>
          {navLinks.map(l => (
            <li key={l.href}><a href={l.href} onClick={() => setOpen(false)}>{l.label}</a></li>
          ))}
        </ul>
        <div className="nav-end">
          <a href={contact.whatsapp} target="_blank" rel="noopener" className="btn">Let's talk</a>
          <button className="btn menu-btn" onClick={() => setOpen(o => !o)} aria-expanded={open}>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
    </header>
  );
}
