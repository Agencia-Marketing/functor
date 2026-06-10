type P = { className?: string };
const base = "none";
const s = (p: P) => ({
  width: 28,
  height: 28,
  viewBox: "0 0 24 24",
  fill: base,
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: p.className,
});

export const IconStar = (p: P) => (
  <svg {...s(p)}><path d="M12 3l2.6 5.9 6.4.6-4.8 4.2 1.4 6.3L12 17.6 6.4 20.5l1.4-6.3L3 10l6.4-.6L12 3z" /></svg>
);
export const IconGrowth = (p: P) => (
  <svg {...s(p)}><path d="M3 17l5-5 4 3 6-7" /><path d="M14 8h4v4" /></svg>
);
export const IconBrand = (p: P) => (
  <svg {...s(p)}><path d="M12 2l8 4.5v9L12 20l-8-4.5v-9L12 2z" /><path d="M12 7l4 2.3v4.4L12 16l-4-2.3V9.3L12 7z" /></svg>
);
export const IconPlay = (p: P) => (
  <svg {...s(p)}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M10 9l5 3-5 3V9z" fill="currentColor" stroke="none" /></svg>
);
export const IconUGC = (p: P) => (
  <svg {...s(p)}><circle cx="12" cy="8" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></svg>
);
export const IconGlobe = (p: P) => (
  <svg {...s(p)}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg>
);
export const IconTarget = (p: P) => (
  <svg {...s(p)}><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3.5" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></svg>
);
export const IconAutomation = (p: P) => (
  <svg {...s(p)}><circle cx="6" cy="7" r="2" /><circle cx="6" cy="17" r="2" /><circle cx="18" cy="12" r="2" /><path d="M8 7h4a4 4 0 0 1 4 4M8 17h4a4 4 0 0 0 4-4" /></svg>
);
export const IconVideo = (p: P) => (
  <svg {...s(p)}><rect x="3" y="7" width="13" height="10" rx="2" /><path d="M16 10l5-3v10l-5-3" /></svg>
);
export const IconSpark = (p: P) => (
  <svg {...s(p)}><path d="M12 3v6M12 15v6M3 12h6M15 12h6" /><path d="M12 9l1.5 1.5L12 12l-1.5-1.5L12 9z" fill="currentColor" stroke="none" /></svg>
);
export const IconWindow = (p: P) => (
  <svg {...s(p)}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M7 6.5h.01M9.5 6.5h.01" /></svg>
);
export const IconLayers = (p: P) => (
  <svg {...s(p)}><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5" /></svg>
);
export const IconChat = (p: P) => (
  <svg {...s(p)}><path d="M21 12a8 8 0 0 1-11.5 7.2L3 21l1.8-6.5A8 8 0 1 1 21 12z" /></svg>
);
export const IconCart = (p: P) => (
  <svg {...s(p)}><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /><path d="M2 3h3l2.2 11a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 7H6" /></svg>
);
export const IconSearch = (p: P) => (
  <svg {...s(p)}><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
);
export const IconDisplay = (p: P) => (
  <svg {...s(p)}><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></svg>
);
export const IconFunnel = (p: P) => (
  <svg {...s(p)}><path d="M3 4h18l-7 8v6l-4 2v-8L3 4z" /></svg>
);
export const IconCube = (p: P) => (
  <svg {...s(p)}><path d="M12 2l8 4.5v9L12 20l-8-4.5v-9L12 2z" /><path d="M12 11l8-4.5M12 11v9M12 11L4 6.5" /></svg>
);
export const IconPen = (p: P) => (
  <svg {...s(p)}><path d="M4 20l4-1 9-9-3-3-9 9-1 4z" /><path d="M14 7l3 3" /></svg>
);
export const IconWhatsApp = (p: P) => (
  <svg {...s(p)}><path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 21l2.1-5.3A8.5 8.5 0 1 1 21 11.5z" /><path d="M9 9.2c0 3 2.4 5.4 5.4 5.4.5 0 1-.4 1-1 0-.3-.2-.6-.5-.8l-1.2-.5-.9.9c-1-.4-1.9-1.3-2.3-2.3l.9-.9-.5-1.2c-.2-.3-.5-.5-.8-.5-.6 0-1 .5-1 1z" /></svg>
);
export const IconMail = (p: P) => (
  <svg {...s(p)}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M4 7l8 6 8-6" /></svg>
);
export const IconArrow = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={p.className}><path d="M7 17L17 7M9 7h8v8" /></svg>
);
