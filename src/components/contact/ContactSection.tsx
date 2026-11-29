import { ArrowUpRight } from "lucide-react";

import { site } from "@/config/site";
import { EditorialTag } from "@/components/scrapbook/EditorialTag";
import { DecorativeNote } from "@/components/scrapbook/DecorativeNote";
import { Sticker } from "@/components/scrapbook/Sticker";
import { Squiggle } from "@/components/scrapbook/Doodles";
import { BrandSymbol } from "@/components/scrapbook/BrandSymbol";
import { BrandIcon } from "@/components/scrapbook/BrandIcons";
import type { Tone } from "@/data/types";

const TILE_TONES: Tone[] = ["sun", "electric", "mint"];

export function ContactSection() {
  return (
    <div className="relative">
      <BrandSymbol name="espiral" tone="sun" rotate={-30} className="absolute -right-24 top-24 w-56 opacity-90 sm:w-72 lg:-right-20" />
      <BrandSymbol name="broto" tone="mint" rotate={18} className="absolute -left-12 bottom-24 hidden w-40 lg:block" />
      <section aria-labelledby="contato-title" className="relative mx-auto max-w-[1400px] px-4 pb-10 pt-10 sm:px-6 lg:px-10 lg:pt-16">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink pb-3">
          <span className="meta text-ink">03 — Contato</span>
          <span className="meta text-ink">{site.location}</span>
        </div>

        <div className="relative pt-12 lg:pt-20">
          <EditorialTag tone="sun" size="lg" rotate={-3} className="mb-6 shadow-[3px_3px_0_var(--ink)]">
            Novo projeto?
          </EditorialTag>
          <h1 id="contato-title" className="font-display text-[clamp(3rem,10vw,9.5rem)] !leading-[0.94] text-ink">
            <span className="block">Tem uma ideia?</span>
            <span className="block">
              Vamos <span className="highlight">criar algo</span>
            </span>
            <span className="block text-outline">juntos.</span>
          </h1>
          <div className="absolute right-2 top-[54%] hidden md:block lg:right-6">
            <BrandSymbol name="ziguezague" tone="bubblegum" rotate={-10} className="absolute -left-14 -top-10 w-36" />
            <div className="relative">
              <Sticker tone="electric" shape="burst" size="lg" rotate={4}>
                bora
                <br />
                conversar?
              </Sticker>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-10 border-t border-ink pt-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-ink-soft">
              Estou aberta a projetos e oportunidades em que criatividade, estratégia e cultura visual possam gerar
              impacto real para marcas e negócios. Me conte sua ideia — do branding à campanha, do key visual ao motion.
            </p>
            <p className="meta mt-6 text-ink">
              BIANCA ANDRADE · DIRETORA DE ARTE · SÃO PAULO, BRASIL
            </p>
          </div>

          <div className="lg:col-span-7">
            <DecorativeNote className="mb-6" arrow="right" rotate={-3}>
              me chama numa dessas
            </DecorativeNote>
            <p className="meta mb-4 text-ink">Links profissionais</p>
            <ul className="grid gap-4 sm:grid-cols-2">
              {site.socials.map((s, i) =>
                s.href ? (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center gap-4 rounded-xl border-2 border-ink px-5 py-4 shadow-[4px_4px_0_var(--ink)] transition-transform hover:-translate-y-1"
                      style={{
                        backgroundColor: `var(--${TILE_TONES[i % TILE_TONES.length]})`,
                        rotate: `${i % 2 ? 0.8 : -0.8}deg`,
                      }}
                    >
                      <BrandIcon name={s.icon} className="size-7 shrink-0 text-ink" />
                      <span className="font-mono text-[0.82rem] uppercase tracking-[0.06em] text-ink">{s.label}</span>
                      <ArrowUpRight
                        className="ml-auto size-4 text-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    </a>
                  </li>
                ) : (
                  <li key={s.label}>
                    <div
                      className="flex items-center gap-4 rounded-xl border-2 border-dashed border-ink/40 px-5 py-4"
                      aria-label={`${s.label}: contato ainda não adicionado`}
                    >
                      <BrandIcon name={s.icon} className="size-7 shrink-0 text-ink/35" />
                      <span className="font-mono text-[0.82rem] uppercase tracking-[0.06em] text-ink/45">{s.label}</span>
                      <EditorialTag tone="paper" size="sm" shape="pill" className="ml-auto border-dashed">
                        em breve
                      </EditorialTag>
                    </div>
                  </li>
                ),
              )}
            </ul>
            <Squiggle className="mt-6 h-3 w-56 text-sun-deep" />
          </div>
        </div>
      </section>
    </div>
  );
}
