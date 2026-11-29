import { ArrowUpRight } from "lucide-react";

import { site } from "@/config/site";
import { EditorialTag } from "@/components/scrapbook/EditorialTag";
import { DecorativeNote } from "@/components/scrapbook/DecorativeNote";
import { Sticker } from "@/components/scrapbook/Sticker";
import { BrandSymbol } from "@/components/scrapbook/BrandSymbol";
import { BrandIcon } from "@/components/scrapbook/BrandIcons";
import { Reveal } from "@/components/motion/Reveal";
import { toneFill } from "@/components/scrapbook/tones";
import type { Tone } from "@/data/types";
import { cn } from "@/lib/utils";

const TILE_TONES: Tone[] = ["sun", "electric", "mint"];

export function ContactSection() {
  return (
    <div className="relative">
      <BrandSymbol name="espiral" tone="sun" className="absolute -right-24 top-24 w-56 opacity-80 sm:w-72 lg:-right-20" />
      <BrandSymbol name="broto" tone="mint" className="absolute -left-12 bottom-24 hidden w-40 lg:block" />
      <section aria-labelledby="contato-title" className="relative mx-auto max-w-[1400px] px-4 pb-10 pt-10 sm:px-6 lg:px-10 lg:pt-16">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <span className="meta text-sun">[ 03 ] Contato</span>
            <span className="meta text-muted-foreground">{site.location}</span>
          </div>
          <div className="relative pt-12 lg:pt-20">
            <EditorialTag tone="sun" solid size="lg" className="mb-6">Novo projeto?</EditorialTag>
            <h1 id="contato-title" className="font-display text-[clamp(3rem,10vw,9.5rem)] !leading-[0.94]">
              <span className="block">Tem uma ideia?</span>
              <span className="block">Vamos <span className="highlight">criar algo</span></span>
              <span className="block text-outline">juntos.</span>
            </h1>
            <div className="absolute right-2 top-[54%] hidden md:block lg:right-6">
              <BrandSymbol name="ziguezague" tone="bubblegum" className="absolute -left-14 -top-10 w-36" />
              <Sticker tone="electric" size="lg">bora<br />conversar?</Sticker>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="glass mt-14 grid gap-10 rounded-[32px] p-6 shadow-lift sm:p-8 lg:grid-cols-12 lg:p-10">
            <div className="lg:col-span-5">
              <p className="text-lg font-light leading-relaxed text-muted-foreground">Estou aberta a projetos e oportunidades em que criatividade, estratégia e cultura visual possam gerar impacto real para marcas e negócios. Me conte sua ideia — do branding à campanha, do key visual ao motion.</p>
              <p className="meta mt-6 text-sun">BIANCA ANDRADE · DIRETORA DE ARTE · SÃO PAULO, BRASIL</p>
            </div>
            <div className="lg:col-span-7">
              <DecorativeNote className="mb-6" arrow="right">me chama numa dessas</DecorativeNote>
              <p className="meta mb-4 text-muted-foreground">Links profissionais</p>
              <ul className="grid gap-4 sm:grid-cols-2">
                {site.socials.map((s, i) => s.href ? (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="group glass flex items-center gap-4 rounded-3xl p-4 transition-all hover:-translate-y-1 hover:shadow-lift">
                      <span className={cn("grid size-12 shrink-0 place-items-center rounded-2xl", toneFill[TILE_TONES[i % TILE_TONES.length]!])}><BrandIcon name={s.icon} className="size-6" /></span>
                      <span className="font-mono text-[0.78rem] uppercase tracking-[0.06em]">{s.label}</span>
                      <ArrowUpRight className="ml-auto size-4 text-sun transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                    </a>
                  </li>
                ) : (
                  <li key={s.label}>
                    <div className="glass flex items-center gap-4 rounded-3xl border-dashed p-4 opacity-60" aria-label={`${s.label}: contato ainda não adicionado`}>
                      <BrandIcon name={s.icon} className="size-7 shrink-0" />
                      <span className="font-mono text-[0.82rem] uppercase tracking-[0.06em]">{s.label}</span>
                      <EditorialTag tone="paper" size="sm" className="ml-auto border-dashed">em breve</EditorialTag>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
