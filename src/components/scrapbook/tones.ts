import type { Tone } from "@/data/types";

/** Single source for tone → fill/text pairs (contrast-checked). */
export const toneFill: Record<Tone, string> = {
  sun: "bg-sun text-ink",
  electric: "bg-electric text-ink",
  bubblegum: "bg-bubblegum text-ink",
  mint: "bg-mint text-ink",
  grape: "bg-grape text-on-accent",
  ink: "bg-ink text-sun",
  paper: "bg-card text-ink",
};

export const toneDot: Record<Tone, string> = {
  sun: "bg-sun",
  electric: "bg-electric",
  bubblegum: "bg-bubblegum",
  mint: "bg-mint",
  grape: "bg-grape",
  ink: "bg-ink",
  paper: "bg-card",
};

/** Graphic rule: rotations stay within ±4° so nothing feels random. */
export const clampRotation = (deg = 0) => Math.max(-4, Math.min(4, deg));
