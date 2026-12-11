import type { BrandFont, BrandSwatch } from "@/data/types";
import { cn } from "@/lib/utils";

/** Luminância relativa simples para escolher texto claro ou escuro sobre a cor. */
function isDark(hex: string) {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  return 0.2126 * (r ?? 0) + 0.7152 * (g ?? 0) + 0.0722 * (b ?? 0) < 0.55;
}

/** Folha de marca no estilo "ficha técnica": paleta à esquerda, tipografia à direita. */
export function CaseBrandSheet({ palette, fonts, compact = false }: { palette: BrandSwatch[]; fonts: BrandFont[]; compact?: boolean }) {
  if (compact) return (
    <figure className="mx-auto w-full max-w-3xl rounded-2xl border border-border px-4 py-5 sm:px-7 sm:py-6">
      <ul className="grid grid-cols-3 gap-x-3 gap-y-4 sm:grid-cols-6 sm:gap-x-4 sm:gap-y-5">
        {palette.map(swatch => (
          <li key={swatch.hex} className="min-w-0">
            <span aria-hidden className="block h-12 rounded-lg ring-1 ring-inset ring-border sm:h-14" style={{backgroundColor: swatch.hex}} />
            <span className="mt-1.5 block text-[11px] font-medium leading-tight">{swatch.name}</span>
            <span className="block font-mono text-[10px] leading-tight text-muted-foreground">{swatch.hex.toUpperCase()}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
  const lead = palette[0]?.hex ?? "#111111";
  const hasFonts = fonts.length > 0;
  return (
    <figure className={cn("glass grid gap-10 rounded-[24px] border border-border p-6 sm:p-10", hasFonts && "md:grid-cols-2")}>
      <div>
        <p className="meta mb-5 text-muted-foreground">Paleta</p>
        <ul className={cn("grid gap-3", hasFonts ? "grid-cols-3 sm:grid-cols-4" : "grid-cols-2 sm:grid-cols-3 md:grid-cols-5")}>
          {palette.map((swatch) => (
            <li key={swatch.hex}>
              <span className="block aspect-square rounded-2xl ring-1 ring-inset ring-border" style={{ backgroundColor: swatch.hex }} aria-hidden />
              <span className="mt-2 block text-sm font-medium">{swatch.name}</span>
              <span className="meta block text-muted-foreground">{swatch.hex.toUpperCase()}</span>
            </li>
          ))}
        </ul>
      </div>
      {hasFonts && (
      <div>
        <p className="meta mb-5 text-muted-foreground">Tipografia</p>
        <div className="flex flex-col gap-6">
          {fonts.map((font, i) => (
            <div key={font.name}>
              <div
                className={cn("grid min-h-24 place-items-center rounded-2xl px-6 py-5 text-center", i === 0 ? "font-display text-3xl sm:text-4xl" : "text-base font-light")}
                style={{ backgroundColor: lead, color: isDark(lead) ? "#FFFFFF" : "#111111" }}
              >
                {font.sample}
              </div>
              <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
                <span className="text-lg font-semibold">{font.name}</span>
                <span className="text-sm text-muted-foreground">{font.role}</span>
                {font.styles && <span className="meta text-muted-foreground">{font.styles}</span>}
              </p>
            </div>
          ))}
        </div>
      </div>
      )}
    </figure>
  );
}
