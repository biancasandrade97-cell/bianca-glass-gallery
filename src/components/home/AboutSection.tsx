import portrait from "@/assets/brand/bianca-andrade-perfil-2.png.asset.json";
import { site } from "@/config/site";
import { BrandIcon, type BrandIconName } from "@/components/scrapbook/BrandIcons";
import { BrandSymbol } from "@/components/scrapbook/BrandSymbol";
import { ClientLogo, type ClientName } from "@/components/scrapbook/ClientLogos";
import { EditorialTag } from "@/components/scrapbook/EditorialTag";
import { DecorativeNote } from "@/components/scrapbook/DecorativeNote";
import { SectionHeading } from "@/components/scrapbook/SectionHeading";
import { Sticker } from "@/components/scrapbook/Sticker";
import { toneFill } from "@/components/scrapbook/tones";
import { Reveal } from "@/components/motion/Reveal";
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
      <BrandSymbol name="arco" tone="sun" className="absolute -right-12 top-6 hidden w-44 lg:block" />
      <BrandSymbol name="onda-bloco" tone="bubblegum" className="absolute -left-16 bottom-10 hidden w-40 xl:block" />
      <section id="sobre" aria-labelledby="sobre-title" className="relative mx-auto max-w-[1400px] scroll-mt-28 px-4 pb-10 pt-20 sm:px-6 lg:px-10 lg:pb-14 lg:pt-28">
        <Reveal>
          <div className="glass rounded-[32px] p-5 shadow-lift sm:p-8 lg:p-10">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="relative mx-auto w-full max-w-sm self-start lg:col-span-4 lg:mx-0">
                <BrandSymbol name="broto" tone="mint" className="absolute -bottom-10 -left-8 z-0 w-32" />
                <figure className="glass-strong relative z-10 rounded-[28px] p-3 pb-12">
                  <img
                    src={portrait.url}
                    alt="Retrato de Bianca Andrade sorrindo por cima do ombro, com tatuagem de naja no braço, sobre fundo ilustrado em amarelo com formas coloridas"
                    width={1795}
                    height={1920}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full rounded-[20px] object-cover object-[40%_center]"
                  />
                  <figcaption className="meta absolute bottom-4 left-5 text-muted-foreground">oi, eu sou a bia!</figcaption>
                </figure>
                <div className="absolute -bottom-6 -right-4 z-20"><Sticker tone="bubblegum" size="sm">olá!</Sticker></div>
              </div>

              <div className="lg:col-span-8">
                <SectionHeading number="01" kicker="Sobre" id="sobre-title" title={<>Um caderno de ideias <span className="highlight">em movimento</span>.</>} />
                <div className="mt-8 grid gap-8 md:grid-cols-8">
                  <div className="flex h-full flex-col justify-between gap-6 text-base font-light leading-[1.8] text-muted-foreground md:col-span-5">
                    <p>Sou <strong className="font-medium text-foreground">Diretora de Arte</strong> e atuo na interseção entre criatividade, estratégia e negócio. Desenvolvo projetos de branding, campanhas digitais, identidades visuais, key visuals e conteúdos para marcas.</p>
                    <p>Meu trabalho começa no entendimento do problema: transformo objetivos de negócio e comunicação em conceitos visuais relevantes, consistentes e capazes de ganhar escala em diferentes canais — do briefing à direção visual, apresentação, produção e entrega final.</p>
                    <p>Também venho incorporando IA generativa ao processo criativo — pesquisa, conceitos, referências e produção — sempre com direção e critério criativo.</p>
                    <DecorativeNote arrow="right" className="self-start">criatividade + estratégia</DecorativeNote>
                    <ul className="flex flex-wrap items-center gap-3">
                      {CONTACTS.map((c, i) => {
                        const mail = c.href.startsWith("mailto:");
                        return (
                          <li key={c.label}>
                            <a
                              href={c.href}
                              {...(mail ? {} : { target: "_blank", rel: "noreferrer" })}
                              title={mail ? site.email : c.label}
                              aria-label={mail ? `Enviar e-mail para ${site.email}` : `Abrir ${c.label}`}
                              className={cn("grid size-12 place-items-center rounded-full border border-border transition-all hover:-translate-y-1 hover:shadow-sticker", toneFill[CONTACT_TONES[i % CONTACT_TONES.length]!])}
                            >
                              <BrandIcon name={c.icon} className="size-5" />
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                  <div className="flex flex-col gap-4 md:col-span-3">
                    <dl className="grid grid-cols-2 gap-3">
                      {FACTS.map((f, i) => (
                        <div key={f.label} className={cn("rounded-2xl border border-border p-4", i === 0 ? "bg-sun text-on-accent" : "glass")}>
                          <dt className="sr-only">{f.label}</dt>
                          <dd>
                            <span className="block font-display text-4xl tabular-nums">{f.value}</span>
                            <span className="meta mt-1 block">{f.label}</span>
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <div className="glass-strong rounded-3xl p-6">
                      <p className="meta mb-4 text-sun">Áreas de atuação</p>
                      <ul className="flex flex-wrap gap-2">
                        {SKILLS.map((s) => (
                          <li key={s.label}><EditorialTag tone={s.tone} solid={s.tone === "sun"} className="whitespace-normal text-left">{s.label}</EditorialTag></li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-10 border-t border-border pt-6">
                  <p className="meta mb-4 text-muted-foreground">ALGUMAS MARCAS COM QUE JÁ TRABALHEI</p>
                  <ul className="flex flex-wrap items-center gap-3">
                    {BRANDS.map((b) => <li key={b} className="flex h-14 items-center justify-center rounded-2xl bg-paper px-5 shadow-glass"><ClientLogo name={b} /></li>)}
                    <li><EditorialTag tone="sun" solid>e muito mais</EditorialTag></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
