import Lenis from "lenis";

export const reducedMotion =
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const lenis = reducedMotion ? null : new Lenis({ autoRaf: true });

export function scrollToId(id: string) {
  const el = id === "home" ? document.body : document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(id === "home" ? 0 : el, { offset: id === "home" ? 0 : -24 });
  else if (id === "home") window.scrollTo({ top: 0 });
  else el.scrollIntoView();
}
