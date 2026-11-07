import { useEffect, useRef, useState } from 'react';
import { services } from '../data/site.js';
import { isDesktop } from '../lib/motion.js';

export default function Services() {
  const peekRef = useRef(null);
  const [preview, setPreview] = useState(null);

  // Preload previews on desktop so the hover image never flashes empty.
  useEffect(() => {
    if (isDesktop()) services.forEach(s => { new Image().src = s.image; });
  }, []);

  const followCursor = e => {
    peekRef.current.style.left = `${e.clientX}px`;
    peekRef.current.style.top = `${e.clientY}px`;
  };

  return (
    <section className="sec solutions" id="solutions">
      <div className="wrap">
        <h2 className="t-xl fu">What we make.</h2>
        <ul className="sol">
          {services.map((s, i) => (
            <li key={s.title}>
              <a href="#packages" onMouseEnter={() => setPreview(s.image)} onMouseLeave={() => setPreview(null)} onMouseMove={followCursor}>
                <span className="n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="go">→</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className={`peek${preview ? ' on' : ''}`} ref={peekRef}>
        {preview && <img className="ph" src={preview} alt="" />}
      </div>
    </section>
  );
}
