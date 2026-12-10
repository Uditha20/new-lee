/* Line icons (24×24, stroke = currentColor). All original, no third-party logos. */
const S = ({ children, ...p }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
       strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>{children}</svg>
);

export const Icon = {
  grid: (p) => <S {...p}><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M17.5 14v7M14 17.5h7"/></S>,
  phoneVideo: (p) => <S {...p}><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M10.5 9.5v5l4-2.5z" fill="currentColor"/></S>,
  target: (p) => <S {...p}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></S>,
  sparkle: (p) => <S {...p}><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></S>,
  browser: (p) => <S {...p}><rect x="2.5" y="4" width="19" height="16" rx="2.5"/><path d="M2.5 8.5h19"/><circle cx="5.5" cy="6.3" r=".6" fill="currentColor"/><circle cx="7.8" cy="6.3" r=".6" fill="currentColor"/><path d="M9 13l-2 2 2 2M15 13l2 2-2 2"/></S>,
  chart: (p) => <S {...p}><path d="M3 20h18"/><path d="M4 16l5-5 4 3 7-8"/><path d="M15 6h5v5"/></S>,
  check: (p) => <S {...p}><circle cx="12" cy="12" r="9" opacity=".35"/><path d="M8 12.5l2.6 2.6L16 9.5"/></S>,
  arrow: (p) => <S {...p}><path d="M5 12h14M13 6l6 6-6 6"/></S>,
  arrowUpRight: (p) => <S {...p}><path d="M7 17L17 7M8 7h9v9"/></S>,
  play: (p) => <S {...p}><path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/></S>,
  sound: (p) => <S {...p}><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/></S>,
  mail: (p) => <S {...p}><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></S>,
  phone: (p) => <S {...p}><path d="M5 3.5h3.5l1.8 4.5-2.3 1.4a11 11 0 006.6 6.6l1.4-2.3 4.5 1.8V19a1.5 1.5 0 01-1.6 1.5A16.5 16.5 0 013.5 5.1 1.5 1.5 0 015 3.5z"/></S>,
  pin: (p) => <S {...p}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></S>,
  chat: (p) => <S {...p}><path d="M4 19.5l1.3-3.9A8 8 0 1112 20a8 8 0 01-4.1-1.1z"/><path d="M9 10.5h.01M12 10.5h.01M15 10.5h.01" strokeWidth="2.6"/></S>,
  close: (p) => <S {...p}><path d="M6 6l12 12M18 6L6 18"/></S>,
  menu: (p) => <S {...p}><path d="M4 8h16M4 16h16"/></S>,
};
