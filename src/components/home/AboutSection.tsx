import portrait from "@/assets/brand/bianca-andrade-perfil-2.png.asset.json";
import { site } from "@/config/site";
import { BrandIcon, type BrandIconName } from "@/components/scrapbook/BrandIcons";
import { BrandSymbol } from "@/components/scrapbook/BrandSymbol";
import { ClientLogo, type ClientName } from "@/components/scrapbook/ClientLogos";
import { EditorialTag } from "@/components/scrapbook/EditorialTag";
import { DecorativeNote } from "@/components/scrapbook/DecorativeNote";
import { SectionHeading } from "@/components/scrapbook/SectionHeading";
import { Sticker } from "@/components/scrapbook/Sticker";
import { Tape } from "@/components/scrapbook/Tape";
import { clampRotation, toneFill } from "@/components/scrapbook/tones";
import { cn } from "@/lib/utils";
import type { Tone } from "@/data/types";

/* Fonte: perfil público do LinkedIn (linkedin.com/in/biandrade). */
const SKILLS: { label: string; tone: Tone }[] = [
  { label: "Direção de Arte", tone: "sun" },
  { label: "Direção Criativa", tone: "paper" },
  { label: "Branding & Identidade Visual", tone: "paper" },
  { label: "Creative Strategy", tone: "paper" },
  { label: "Key Visual Design", tone: "sun" },
  { label: "Campaign Design", tone: "paper" },
  { label: "Generative AI & Prompt Engineering", tone: "paper" },
  { label: "Storytelling Visual", tone: "paper" },
  { label: "Motion Design", tone: "sun" },
  { label: "Liderança & Gestão Criativa", tone: "paper" },
];

const BRANDS: ClientName[] = ["mercado-pago", "boticario", "samsung", "ifood", "heineken", "dasa", "santander", "bmg", "v4-company"];

/* Canais de contato: LinkedIn + WhatsApp vêm de site.socials; e-mail de site.email. */
const CONTACT_TONES: Tone[] = ["electric", "mint", "sun"];

const CONTACTS: { label: string; href: string; icon: BrandIconName }[] = [
  ...site.socials.filter((s) => s.href),
  ...(site.email ? [{ label: "E-mail", href: `mailto:${site.email}`, icon: "email" as BrandIconName }] : []),
];

const FACTS = [
  { value: "10+", label: "anos de experiência" },
  { value: "SP", label: site.location },
];

export function AboutSection() {
  return (
    <div className="relative">
      <BrandSymbol name="arco" tone="sun" rotate={-24} className="absolute -right-12 top-6 hidden w-44 lg:block" />
      <BrandSymbol name="onda-bloco" tone="bubblegum" rotate={12} className="absolute -left-16 bottom-10 hidden w-40 xl:block" />
      <section id="sobre" aria-labelledby="sobre-title" className="relative mx-auto max-w-[1400px] scroll-mt-20 px-4 pb-10 pt-20 sm:px-6 lg:px-10 lg:pb-14 lg:pt-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="relative mx-auto w-full max-w-sm self-start lg:col-span-4 lg:mx-0">
            <BrandSymbol name="broto" tone="mint" rotate={-12} className="absolute -bottom-10 -left-8 z-0 w-32" />
            <figure className="relative z-10 rotate-[-2deg] rounded-md bg-card p-3 pb-12 shadow-lift ring-1 ring-ink/10">
              <Tape className="-top-3 left-1/2 -translate-x-1/2" rotate={-4} />
              <img
                src={portrait.url}
                alt="Retrato de Bianca Andrade sorrindo por cima do ombro, com tatuagem de naja no braço, sobre fundo ilustrado em amarelo com formas coloridas"
                width={1795}
                height={1920}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full rounded-sm object-cover object-[40%_center]"
              />
              <figcaption className="absolute bottom-3 left-4 font-hand text-2xl text-ink-soft">oi, eu sou a bia!</figcaption>
            </figure>
            <div className="absolute -bottom-6 -right-4 z-20">
              <Sticker tone="bubblegum" size="sm" rotate={4}>
                olá!
              </Sticker>
            </div>
          </div>

          <div className="lg:col-span-8">
            <SectionHeading
              number="01"
              kicker="Sobre"
              id="sobre-title"
              title={
                <>
                  Um caderno de ideias <span className="highlight">em movimento</span>.
                </>
              }
            />
            <div className="mt-8 grid gap-8 md:grid-cols-8">
              <div className="flex h-full flex-col justify-between gap-6 text-lg leading-[1.7] text-ink-soft md:col-span-5">
                <p>
                  Sou <strong className="font-semibold text-ink">Diretora de Arte</strong> e atuo na interseção entre
                  criatividade, estratégia e negócio. Desenvolvo projetos de branding, campanhas digitais, identidades
                  visuais, key visuals e conteúdos para marcas.
                </p>
                <p>
                  Meu trabalho começa no entendimento do problema: transformo objetivos de negócio e comunicação em
                  conceitos visuais relevantes, consistentes e capazes de ganhar escala em diferentes canais — do
                  briefing à direção visual, apresentação, produção e entrega final.
                </p>
                <p>
                  Também venho incorporando IA generativa ao processo criativo — pesquisa, conceitos, referências e
                  produção — sempre com direção e critério criativo.
                </p>
                <DecorativeNote arrow="right" rotate={-3} className="self-start">
                  criatividade + estratégia
                </DecorativeNote>
                <ul className="flex flex-wrap items-center gap-4">
                  {CONTACTS.map((c, i) => {
                    const mail = c.href.startsWith("mailto:");
                    return (
                      <li key={c.label}>
                        <a
                          href={c.href}
                          {...(mail ? {} : { target: "_blank", rel: "noreferrer" })}
                          title={mail ? site.email : c.label}
                          aria-label={mail ? `Enviar e-mail para ${site.email}` : `Abrir ${c.label}`}
                          className={cn(
                            "grid size-12 place-items-center rounded-full border-2 border-ink shadow-[3px_3px_0_var(--ink)] transition-transform hover:-translate-y-0.5",
                            toneFill[CONTACT_TONES[i % CONTACT_TONES.length]!],
                          )}
                          style={{ rotate: `${clampRotation(i % 2 ? 2 : -2)}deg` }}
                        >
                          <BrandIcon name={c.icon} className="size-6" />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <div className="flex flex-col gap-4 md:col-span-3">
                <dl className="grid grid-cols-2 gap-3">
                  {FACTS.map((f, i) => (
                    <div key={f.label} className={i === 0 ? "rounded-xl border border-ink bg-sun p-4" : "rounded-xl border border-ink bg-card p-4"}>
                      <dt className="sr-only">{f.label}</dt>
                      <dd>
                        <span className="block font-display text-4xl text-ink">{f.value}</span>
                        <span className="meta mt-1 block text-ink">{f.label}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="rounded-2xl border border-ink bg-ink p-6 text-paper">
                  <p className="meta mb-4 text-sun">Áreas de atuação</p>
                  <ul className="flex flex-wrap gap-2">
                    {SKILLS.map((s, i) => (
                      <li key={s.label}>
                        <EditorialTag tone={s.tone} rotate={i % 2 ? 1.5 : -1.5} className="whitespace-normal text-left">
                          {s.label}
                        </EditorialTag>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-ink pt-5">
              <p className="meta mb-3 text-ink">ALGUMAS MARCAS COM QUE JÁ TRABALHEI</p>
              <ul className="flex flex-wrap items-center gap-3">
                {BRANDS.map((b, i) => (
                  <li
                    key={b}
                    className={`flex h-14 items-center justify-center rounded-xl border border-ink bg-card px-5 shadow-sm ${
                      i % 2 ? "rotate-[1.5deg]" : "rotate-[-1.5deg]"
                    }`}
                  >
                    <ClientLogo name={b} />
                  </li>
                ))}
                <li>
                  <EditorialTag tone="sun" rotate={2}>
                    e muito mais
                  </EditorialTag>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
