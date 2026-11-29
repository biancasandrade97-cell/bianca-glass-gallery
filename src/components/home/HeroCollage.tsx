import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import editorial from "@/assets/projects/editorial.jpg";
import solar from "@/assets/projects/solar.jpg";
import festival from "@/assets/projects/festival.jpg";
import { site } from "@/config/site";
import { CATEGORIES } from "@/data/categories";
import { EditorialTag } from "@/components/scrapbook/EditorialTag";
import { Sticker } from "@/components/scrapbook/Sticker";
import { Tape } from "@/components/scrapbook/Tape";
import { DecorativeNote } from "@/components/scrapbook/DecorativeNote";
import { CircleMark, DrawnArrowDown, Scribble } from "@/components/scrapbook/Doodles";
import { BrandSymbol } from "@/components/scrapbook/BrandSymbol";

function Cutout({ src, alt, className, rotate, w, h }: { src: string; alt: string; className: string; rotate: number; w: number; h: number }) {
  return (
    <figure className={`absolute ${className}`} style={{ rotate: `${rotate}deg` }}>
      <div className="relative rounded-md bg-card p-2 pb-8 shadow-lift ring-1 ring-ink/10">
        <img src={src} alt={alt} width={w} height={h} className="aspect-[4/5] w-full rounded-sm object-cover" />
      </div>
    </figure>
  );
}

export function HeroCollage() {
  return (
    <section aria-labelledby="hero-title" className="relative mx-auto max-w-[1400px] px-4 pb-16 pt-6 sm:px-6 lg:px-10 lg:pt-10">
      {/* Editorial masthead strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink pb-3">
        <span className="meta text-ink">{site.brand} — Portfólio</span>
        <span className="meta hidden text-ink sm:inline">{site.role}</span>
        <span className="meta text-ink">{site.location}</span>
      </div>

      <div className="relative grid gap-10 pt-10 lg:grid-cols-12 lg:gap-6 lg:pt-14">
        {/* Concept phrase — the protagonist */}
        <div className="relative z-10 lg:col-span-8">
          <h1 id="hero-title" className="font-display text-[clamp(3.1rem,9vw,9rem)] !leading-[0.94] text-ink lg:whitespace-nowrap">
            <span className="block">Ideias que</span>
            <span className="block">
              ganham{" "}
              <span className="relative inline-block -rotate-2 rounded-md bg-sun px-[0.12em] shadow-[3px_3px_0_var(--ink)] sm:shadow-[6px_6px_0_var(--ink)]">
                forma.
              </span>
            </span>
            <span className="mt-[0.08em] block">
              Design <span className="text-outline">que cria</span>
            </span>
            <span className="relative inline-block">
              conexões.
              <CircleMark className="pointer-events-none absolute -inset-x-[6%] -inset-y-[18%] h-[136%] w-[112%] text-bubblegum" />
            </span>
          </h1>
          <BrandSymbol name="espiral" tone="electric" className="absolute -top-6 right-2 w-12 animate-[spin_24s_linear_infinite] sm:w-16 lg:right-6" />
        </div>

        {/* Collage */}
        <div className="relative h-[340px] sm:h-[420px] lg:col-span-4 lg:h-auto lg:min-h-[560px]" aria-label="Colagem com trabalhos demonstrativos" role="img">
          <Cutout src={editorial} alt="" w={1024} h={1280} rotate={4} className="right-2 top-0 w-[48%] lg:right-0 lg:w-[70%]" />
          <Cutout src={festival} alt="" w={1280} h={960} rotate={-5} className="bottom-2 left-0 w-[46%] lg:bottom-16 lg:left-0 lg:w-[62%]" />
          <Cutout src={solar} alt="" w={1280} h={960} rotate={2} className="bottom-0 right-[30%] hidden w-[38%] sm:block lg:bottom-0 lg:right-2 lg:w-[46%]" />
          <BrandSymbol name="ziguezague" tone="bubblegum" rotate={-14} className="absolute -top-4 left-[30%] w-28 lg:-left-10 lg:top-[2%] lg:w-36" />
          <Tape className="right-[18%] top-[-10px] lg:right-[22%]" rotate={-9} />
          <Tape className="bottom-[44%] left-[8%] lg:bottom-[52%]" rotate={12} />
          <div className="absolute left-[38%] top-[8%] z-10 lg:left-[2%] lg:top-[10%]">
            <Sticker tone="sun" shape="burst" size="md" rotate={-3}>
              feito com
              <br />
              intenção
            </Sticker>
          </div>
          <BrandSymbol name="pedra" tone="electric" rotate={20} className="absolute bottom-[36%] right-[2%] z-10 w-14 lg:right-[-5%] lg:w-16" />
          <BrandSymbol name="traco" tone="mint" rotate={-10} className="absolute bottom-[6%] left-[42%] z-10 w-24 lg:bottom-[44%] lg:left-[50%]" />
          <DecorativeNote className="absolute bottom-[-18px] left-[40%] z-10 hidden lg:inline-flex" rotate={-4}>
            processo &gt; resultado ;)
          </DecorativeNote>
        </div>
      </div>

      {/* Actions */}
      <div className="relative mt-12 grid gap-8 border-t border-ink pt-8 lg:mt-16 lg:grid-cols-12">
        <div className="flex flex-wrap content-start gap-2 lg:col-span-9">
          {CATEGORIES.map((c, i) => (
            <EditorialTag key={c.id} tone={c.tone} rotate={i % 2 ? 2 : -2} shape="cut">
              {c.label}
            </EditorialTag>
          ))}
        </div>
        <div className="flex items-start justify-between gap-6 lg:col-span-3 lg:flex-col lg:items-end">
          <Link
            to="/cases"
            className="group inline-flex items-center gap-3 rounded-full border-2 border-ink bg-sun px-6 py-3.5 font-mono text-sm font-bold uppercase tracking-wider text-ink shadow-[4px_4px_0_var(--ink)] transition-all hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--ink)]"
          >
            Explorar projetos
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
          <a href="#sobre" className="group flex items-center gap-2 text-ink" aria-label="Rolar para a seção Sobre">
            <span className="meta">Role</span>
            <DrawnArrowDown className="h-12 w-6 animate-float" />
          </a>
        </div>
        <Scribble className="pointer-events-none absolute -top-5 right-[30%] hidden h-8 w-40 text-sun-deep lg:block" />
      </div>
    </section>
  );
}
