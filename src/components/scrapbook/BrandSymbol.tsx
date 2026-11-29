import type { Tone } from "@/data/types";
import { cn } from "@/lib/utils";
import { SYMBOL_PATHS, type SymbolName } from "./symbol-paths";

const toneText: Record<Tone, string> = {
  sun: "text-sun",
  electric: "text-electric",
  bubblegum: "text-bubblegum",
  mint: "text-mint",
  grape: "text-grape",
  ink: "text-ink",
  paper: "text-paper",
};

export const SYMBOL_NAMES = Object.keys(SYMBOL_PATHS) as SymbolName[];

interface BrandSymbolProps {
  name: SymbolName;
  tone?: Tone;
  rotate?: number;
  flip?: boolean;
  className?: string;
}

/**
 * Organic cut-out shapes from Bianca's design system.
 * Brand rules: flat fill, no outline/shadow, one tone per shape, 3–6 per composition,
 * they may rotate freely and bleed off edges but never touch text.
 */
export function BrandSymbol({ name, tone = "sun", rotate = 0, flip, className }: BrandSymbolProps) {
  const s = SYMBOL_PATHS[name];
  return (
    <svg
      viewBox={s.viewBox}
      aria-hidden
      focusable="false"
      className={cn("pointer-events-none select-none", toneText[tone], className)}
      style={{ rotate: rotate ? `${rotate}deg` : undefined, scale: flip ? "-1 1" : undefined }}
    >
      {s.d.map((d, i) => (
        <path key={i} d={d} fill="currentColor" />
      ))}
    </svg>
  );
}
