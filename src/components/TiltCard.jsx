import { useEffect, useRef } from "react";

/* ==========================================================
   <TiltCard> — reusable 3D tilt surface
   - Tilts toward the pointer (max `max` degrees), with glare + glowing edge
   - Children can float at different depths using .z1 – .z4 classes
   - Disabled automatically on touch devices and for reduced motion
   Usage:
     <TiltCard as="a" href="#x" tone="sand" className="glass my-card">…</TiltCard>
   ========================================================== */

const active = new Set();
let scrollBound = false;

function resetCard(el) {
  el.classList.remove("is-tilting");
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
}

function bindScrollReset() {
  if (scrollBound) return;
  scrollBound = true;
  window.addEventListener("scroll", () => active.forEach(resetCard), { passive: true });
}

export default function TiltCard({ as: Tag = "div", tone = "mint", max = 10, className = "", children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const canTilt =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canTilt) return;

    bindScrollReset();
    active.add(el);
    let raf = 0;

    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.classList.add("is-tilting");
        el.style.setProperty("--ry", `${((x - 0.5) * 2 * max).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${((0.5 - y) * 2 * max).toFixed(2)}deg`);
        el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      });
    };
    const leave = () => { cancelAnimationFrame(raf); resetCard(el); };

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      resetCard(el);
      active.delete(el);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [max]);

  return (
    <Tag ref={ref} className={`tilt ${className}`} data-tone={tone} {...rest}>
      {children}
    </Tag>
  );
}
