import type { Tone } from "@/data/types";

/** Single source for tone → fill/text pairs (WCAG-AA foregrounds). */
export const toneFill: Record<Tone, string> = {
  sun: "bg-sun text-on-accent",
  electric: "bg-electric text-on-accent",
  bubblegum: "bg-bubblegum text-on-accent",
  mint: "bg-mint text-on-accent",
  grape: "bg-grape text-paper",
  ink: "bg-ink text-sun",
  paper: "bg-paper text-on-accent",
  red: "bg-red text-on-accent",
};

export const toneDot: Record<Tone, string> = {
  sun: "bg-sun",
  electric: "bg-electric",
  bubblegum: "bg-bubblegum",
  mint: "bg-mint",
  grape: "bg-grape",
  ink: "bg-sun",
  paper: "bg-paper",
  red: "bg-red",
};

export const toneRing: Record<Tone, string> = {
  sun: "border-sun",
  electric: "border-electric",
  bubblegum: "border-bubblegum",
  mint: "border-mint",
  grape: "border-grape",
  ink: "border-sun",
  paper: "border-paper",
  red: "border-red",
};

/** Kept for API compatibility; the new visual system does not rotate ornaments. */
export const clampRotation = (deg = 0) => Math.max(-4, Math.min(4, deg));
