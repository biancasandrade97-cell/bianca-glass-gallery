import type { Tone } from "@/data/types";
import { BrandSymbol } from "@/components/scrapbook/BrandSymbol";
import type { SymbolName } from "@/components/scrapbook/symbol-paths";

const ITEMS: { name: SymbolName; tone: Tone; className: string; rotate?: number; delay: string; dur: string }[] = [
  { name: "ziguezague", tone: "bubblegum", className: "left-[3%] top-[6%] w-16 lg:w-24", rotate: -12, delay: "0s", dur: "14s" },
  { name: "folhagem", tone: "mint", className: "left-[48%] top-[3%] w-14 lg:w-20", delay: "-3s", dur: "12s" },
  { name: "espiral", tone: "sun", className: "-right-10 top-[18%] w-40 lg:w-64 opacity-80", rotate: 10, delay: "-6s", dur: "22s" },
  { name: "onda-bloco", tone: "grape", className: "-left-8 top-[38%] w-32 lg:w-48", rotate: -8, delay: "-2s", dur: "18s" },
  { name: "arco", tone: "electric", className: "right-[6%] top-[46%] w-28 lg:w-40", delay: "-8s", dur: "16s" },
  { name: "broto", tone: "red", className: "left-[8%] top-[62%] w-14 lg:w-20", rotate: 14, delay: "-5s", dur: "13s" },
  { name: "serpente", tone: "bubblegum", className: "right-[12%] top-[72%] w-28 lg:w-36", delay: "-1s", dur: "17s" },
  { name: "traco", tone: "sun", className: "left-[44%] top-[84%] w-12 lg:w-16", rotate: -20, delay: "-4s", dur: "11s" },
  { name: "pedra", tone: "mint", className: "-left-6 top-[90%] w-20 lg:w-28", delay: "-7s", dur: "20s" },
];

/** Brand symbols drifting slowly behind the home content. */
export function FloatingSymbols() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {ITEMS.map((item) => (
        <div
          key={item.name + item.className}
          className={`symbol-drift absolute ${item.className}`}
          style={{ animationDelay: item.delay, animationDuration: item.dur }}
        >
          <BrandSymbol name={item.name} tone={item.tone} rotate={item.rotate ?? 0} className="h-auto w-full" />
        </div>
      ))}
    </div>
  );
}
