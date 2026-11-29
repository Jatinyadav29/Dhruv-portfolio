import type { SVGProps } from "react";

export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10.5V16" />
      <circle cx="8" cy="7.75" r="0.6" fill="currentColor" stroke="none" />
      <path d="M11.5 16v-5.5M11.5 13c0-1.6 1-2.6 2.3-2.6S16 11.2 16 12.7V16" />
    </svg>
  );
}

/** Hand-drawn curved arrow for the "Hire me" note. */
export function ScribbleArrow(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 80 70" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M8 4 C 4 26, 22 52, 72 62" />
      <path d="M2 14 L 8 4 L 15 12" />
    </svg>
  );
}
