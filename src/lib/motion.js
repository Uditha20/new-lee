import { useEffect, useRef } from 'react';

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const isDesktop = () => window.innerWidth > 860;
export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 0 when a tall sticky section's top reaches the viewport top, 1 when its end reaches the bottom.
export const stickyProgress = el => {
  const r = el.getBoundingClientRect();
  return clamp(-r.top / (r.height - window.innerHeight));
};

// True when the element sits under a horizontal line `y` px from the top (used for the nav colour).
export const isUnderLine = (el, y = 72) => {
  const r = el.getBoundingClientRect();
  return r.top < y && r.bottom > y;
};

// Runs `callback` at most once per animation frame on scroll/resize, and once on mount.
export function useScrollFrame(callback) {
  const cb = useRef(callback);
  cb.current = callback;

  useEffect(() => {
    let raf = 0;
    const run = () => { raf = 0; cb.current(); };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(run); };
    run();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(raf);
    };
  }, []);
}

// Fades in every `.fu` element the first time it scrolls into view.
export function useRevealOnScroll() {
  useEffect(() => {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll('.fu').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}
