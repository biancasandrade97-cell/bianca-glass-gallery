import { BrandSymbol, SYMBOL_NAMES } from "@/components/scrapbook/BrandSymbol";
import type { Tone } from "@/data/types";

const TONES: Tone[] = ["bubblegum", "mint", "electric", "paper", "grape"];

const DISCIPLINES = [
  "Direção de Arte",
  "Direção Criativa",
  "Branding & Identidade Visual",
  "Creative Strategy",
  "Key Visual Design",
  "Campaign Design",
  "Generative AI & Prompt Engineering",
  "Storytelling Visual",
  "Motion Design",
  "Liderança & Gestão Criativa",
];

/** Small dark editorial band listing disciplines. */
export function Ticker() {
  const items = DISCIPLINES;
  const row = (hidden?: boolean) => (
    <ul className="flex shrink-0 items-center gap-5 pr-5" aria-hidden={hidden || undefined}>
      {items.map((label, i) => (
        <li key={label} className="flex items-center gap-5 font-display text-xl text-sun sm:text-2xl">
          {label}
          <BrandSymbol
            name={SYMBOL_NAMES[i % SYMBOL_NAMES.length]!}
            tone={TONES[i % TONES.length] ?? "paper"}
            rotate={i * 37}
            className="h-6 w-7 shrink-0"
          />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="-rotate-1 overflow-hidden border-y-2 border-ink bg-ink py-2">
      <div className="flex w-max animate-[marquee_38s_linear_infinite] motion-reduce:animate-none">
        {row()}
        {row(true)}
      </div>
    </div>
  );
}
