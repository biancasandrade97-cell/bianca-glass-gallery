import workspace from "@/assets/brand/art-direction-workspace.jpg";
import { site } from "@/config/site";
import { BrandIcon, type BrandIconName } from "@/components/scrapbook/BrandIcons";
import { ClientLogo, type ClientName } from "@/components/scrapbook/ClientLogos";
import { EditorialTag } from "@/components/scrapbook/EditorialTag";
import { toneDot, toneFill } from "@/components/scrapbook/tones";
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
/* Pílulas compactas e legíveis: cor sólida a cada três, contorno com ponto de cor nas demais. */
const PILLS: { tone?: Tone; dot?: Tone }[] = [
  { tone: "sun" },
  { dot: "electric" },
  { dot: "red" },
  { tone: "electric" },
  { dot: "mint" },
  { dot: "sun" },
  { tone: "red" },
  { dot: "bubblegum" },
  { dot: "mint" },
  { tone: "bubblegum" },
];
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
      <section id="sobre" aria-labelledby="sobre-title" className="relative mx-auto max-w-[1400px] scroll-mt-28 px-4 pb-10 pt-20 sm:px-6 lg:px-10 lg:pb-14 lg:pt-28">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-border bg-ink shadow-lift">
            <div className="grid lg:grid-cols-12">
              <figure className="relative lg:col-span-6">
                <img
                  src={workspace}
                  alt="Mesa de trabalho de direção de arte com amostras de cor nas cores da marca, cartões de tipografia e um tablet com arte gráfica sobre uma superfície preta"
                  width={1024}
                  height={1280}
                  loading="lazy"
                  decoding="async"
                  className="h-full max-h-[720px] w-full object-cover object-center"
                />
                <div aria-hidden className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink via-transparent to-transparent lg:bg-linear-to-r lg:from-transparent lg:via-transparent lg:to-ink" />
              </figure>

              <div className="relative flex flex-col justify-center gap-7 p-6 sm:p-10 lg:col-span-6 lg:py-14 lg:pl-4 lg:pr-12">
                <p className="meta flex items-center gap-4 tracking-[0.35em] text-foreground">
                  BIANCA ANDRADE <span aria-hidden className="h-px w-16 bg-foreground/70" />
                </p>
                <h2 id="sobre-title" className="bg-linear-to-r from-paper via-[#F6D9A8] to-sun bg-clip-text font-display text-6xl text-transparent sm:text-7xl lg:text-8xl">
                  Sobre
                </h2>
                <p className="meta tracking-[0.3em] text-muted-foreground">
                  DIREÇÃO DE ARTE <span className="text-sun">&amp;</span> DESIGN CRIATIVO
                </p>
                <p className="max-w-xl text-base font-light leading-[1.8] text-muted-foreground">
                  Sou <strong className="font-medium text-foreground">Diretora de Arte</strong> e transformo objetivos de negócio em conceitos visuais consistentes — de branding e campanhas a key visuals e conteúdo, do briefing à entrega, com IA generativa no processo.
                </p>
                <ul aria-label="Áreas de atuação" className="flex flex-wrap gap-x-1.5 gap-y-2 py-2">
                  {SKILLS.map((s, i) => {
                    const pill = PILLS[i % PILLS.length]!;
                    return (
                      <li
                        key={s.label}
                        className={cn(
                          "flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium leading-none transition-transform duration-300 hover:scale-[1.04] motion-reduce:transition-none sm:text-sm",
                          pill.tone ? toneFill[pill.tone] : "border border-foreground/25 bg-background/60 text-foreground",
                        )}
                      >
                        <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", pill.dot ? toneDot[pill.dot] : "bg-current opacity-50")} />
                        {s.label}
                      </li>
                    );
                  })}
                </ul>
                <div className="flex flex-wrap items-center gap-6">
                  <dl className="flex gap-6">
                    {FACTS.map((f) => (
                      <div key={f.label}>
                        <dt className="sr-only">{f.label}</dt>
                        <dd>
                          <span className="block font-display text-3xl tabular-nums text-sun">{f.value}</span>
                          <span className="meta block text-muted-foreground">{f.label}</span>
                        </dd>
                      </div>
                    ))}
                  </dl>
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
              </div>
            </div>

            <div className="relative border-t border-border px-6 py-6 sm:px-10">
              <p className="meta mb-4 text-muted-foreground">ALGUMAS MARCAS COM QUE JÁ TRABALHEI</p>
              <div className="flex items-center gap-4">
                <div className="group relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
                  <div className="flex w-max animate-[marquee_32s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
                    {[0, 1].map((copy) => (
                      <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0 items-center gap-12 pr-12">
                        {BRANDS.map((b) => <li key={b} className="flex h-10 shrink-0 items-center opacity-80 transition-opacity hover:opacity-100"><ClientLogo name={b} className="!h-6 sm:!h-7" /></li>)}
                      </ul>
                    ))}
                  </div>
                </div>
                <div className="shrink-0"><EditorialTag tone="sun" solid>e muito mais</EditorialTag></div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
