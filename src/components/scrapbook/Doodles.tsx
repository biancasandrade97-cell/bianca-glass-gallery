import type { SVGProps } from "react";

/** Hand-drawn marks. They inherit color via currentColor and are always decorative. */
type P = SVGProps<SVGSVGElement>;
const base = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const DrawnArrow = (p: P) => (
  <svg viewBox="0 0 120 60" strokeWidth={2.5} {...base} {...p}>
    <path d="M4 40 C 30 8, 70 6, 108 28" />
    <path d="M94 16 L 110 29 L 92 38" />
  </svg>
);

export const DrawnArrowDown = (p: P) => (
  <svg viewBox="0 0 40 90" strokeWidth={2.5} {...base} {...p}>
    <path d="M20 4 C 8 30, 32 50, 19 82" />
    <path d="M8 70 L 19 84 L 30 71" />
  </svg>
);

export const Scribble = (p: P) => (
  <svg viewBox="0 0 160 40" strokeWidth={3} {...base} {...p}>
    <path d="M4 26 C 18 6, 26 34, 40 18 S 62 6, 72 24 S 96 36, 108 16 S 134 8, 156 22" />
  </svg>
);

export const Squiggle = (p: P) => (
  <svg viewBox="0 0 200 16" strokeWidth={3} {...base} {...p}>
    <path d="M2 10 Q 12 2 22 10 T 42 10 T 62 10 T 82 10 T 102 10 T 122 10 T 142 10 T 162 10 T 182 10 T 198 8" />
  </svg>
);

export const Asterisk = (p: P) => (
  <svg viewBox="0 0 40 40" strokeWidth={4} {...base} {...p}>
    <path d="M20 3 V37 M5 11 L35 29 M35 11 L5 29" />
  </svg>
);

export const Loop = (p: P) => (
  <svg viewBox="0 0 120 80" strokeWidth={2.5} {...base} {...p}>
    <path d="M10 60 C 40 70, 90 62, 106 40 C 120 20, 80 6, 58 22 C 38 38, 64 62, 112 50" />
  </svg>
);

export const CircleMark = (p: P) => (
  <svg viewBox="0 0 200 90" strokeWidth={2.5} {...base} {...p}>
    <path d="M150 12 C 110 2, 30 6, 12 34 C -4 62, 70 86, 140 78 C 190 72, 204 40, 170 20 C 150 8, 110 6, 84 10" />
  </svg>
);
