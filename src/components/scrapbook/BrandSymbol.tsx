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
  red: "text-red",
};

export const SYMBOL_NAMES = Object.keys(SYMBOL_PATHS) as SymbolName[];

interface BrandSymbolProps {
  name: SymbolName;
  tone?: Tone;
  rotate?: number;
  flip?: boolean;
  className?: string;
}

/** Exact brand shapes, flat color, colored aura and a gentle floating motion. */
export function BrandSymbol({ name, tone = "sun", rotate = 0, flip, className }: BrandSymbolProps) {
  const s = SYMBOL_PATHS[name];
  return (
    <svg
      viewBox={s.viewBox}
      aria-hidden
      focusable="false"
      className={cn("symbol-float pointer-events-none select-none", toneText[tone], className)}
      style={{ rotate: rotate ? `${rotate}deg` : undefined, scale: flip ? "-1 1" : undefined }}
    >
      {s.d.map((d, i) => (
        <path key={i} d={d} fill="currentColor" />
      ))}
    </svg>
  );
}
