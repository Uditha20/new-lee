/* Scroll-reveal: any element with a data-reveal attribute fades/slides in
   once when it enters the viewport. Optional data-reveal-delay="0.1" (seconds).

   Safe to call more than once (React StrictMode runs effects twice in dev):
   each call keeps its own "watched" set, and cleanup undoes everything. */
export function initReveal(root = document) {
  if (!("IntersectionObserver" in window)) return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  const html = document.documentElement;
  const watched = new WeakSet();

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  const watch = (el) => {
    if (watched.has(el) || el.classList.contains("is-in")) return;
    watched.add(el);
    const d = el.getAttribute("data-reveal-delay");
    if (d) el.style.setProperty("--d", `${d}s`);
    io.observe(el); // fires right away for elements already on screen (the hero)
  };

  const scan = () => root.querySelectorAll("[data-reveal]").forEach(watch);

  // index.html already adds .js-reveal before first paint (no flash of
  // visible-then-hidden content); this is a fallback if that script is removed.
  html.classList.add("js-reveal");
  scan();

  // pick up elements rendered later (e.g. package tab switch)
  const mo = new MutationObserver(scan);
  mo.observe(root.body || root, { childList: true, subtree: true });

  return () => {
    io.disconnect();
    mo.disconnect();
    html.classList.remove("js-reveal");
  };
}
