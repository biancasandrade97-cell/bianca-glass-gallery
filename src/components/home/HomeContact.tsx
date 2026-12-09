import { ArrowDown } from "lucide-react";

import { site } from "@/config/site";
import { BrandIcon, type BrandIconName } from "@/components/scrapbook/BrandIcons";
import { BrandSymbol } from "@/components/scrapbook/BrandSymbol";
import { toneFill } from "@/components/scrapbook/tones";
import { Reveal } from "@/components/motion/Reveal";
import type { Tone } from "@/data/types";
import { cn } from "@/lib/utils";

/* Mesmos ícones redondos e mesmas cores da seção Sobre. */
const CONTACT_TONES: Tone[] = ["electric", "mint", "sun"];
const CONTACTS: { label: string; href: string; icon: BrandIconName }[] = [
  ...site.socials.filter((s) => s.href),
  ...(site.email
    ? [{ label: "E-mail", href: `mailto:${site.email}`, icon: "email" as BrandIconName }]
    : []),
];

const iconClass =
  "grid size-14 place-items-center rounded-full border border-border transition-all hover:-translate-y-1 hover:shadow-sticker";

/** Fechamento da home: chamada em uma linha + contatos em ícones. */
export function HomeContact() {
  return (
    <div className="relative">
      <BrandSymbol
        name="espiral"
        tone="sun"
        className="absolute -right-16 top-6 hidden w-44 opacity-70 sm:block sm:w-56 lg:right-6"
      />
      <BrandSymbol
        name="broto"
        tone="mint"
        className="absolute bottom-2 right-[28%] hidden w-20 lg:block"
      />
      <section
        aria-labelledby="home-contato-title"
        className="relative mx-auto max-w-none px-4 pb-6 pt-16 sm:px-6 lg:px-10 lg:pt-24"
      >
        <Reveal>
          <p className="meta mb-5 text-sun">Freelance, projeto ou CLT</p>
          <h2
            id="home-contato-title"
            className="font-display text-[clamp(2.75rem,8vw,7.25rem)] !leading-[0.95] lg:whitespace-nowrap"
          >
            Vamos criar <span className="hero-reference-accent">juntos.</span>
          </h2>
          <p className="mt-5 font-hand text-2xl text-muted-foreground sm:text-[1.7rem]">
            feito com intenção, do começo ao fim.
          </p>

          <ul className="mt-10 flex flex-wrap items-center gap-3" aria-label="Contatos">
            {CONTACTS.map((c, i) => {
              const mail = c.href.startsWith("mailto:");
              return (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(mail ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                    title={mail ? site.email : c.label}
                    aria-label={mail ? `Enviar e-mail para ${site.email}` : `Abrir ${c.label}`}
                    className={cn(iconClass, toneFill[CONTACT_TONES[i % CONTACT_TONES.length]!])}
                  >
                    <BrandIcon name={c.icon} className="size-6" />
                  </a>
                </li>
              );
            })}
            {site.cvUrl && (
              <li>
                <a
                  href={site.cvUrl}
                  download
                  title="Baixar CV (PDF)"
                  aria-label="Baixar currículo em PDF"
                  className={cn(iconClass, toneFill.bubblegum)}
                >
                  <ArrowDown className="size-6" aria-hidden />
                </a>
              </li>
            )}
          </ul>
        </Reveal>
      </section>
    </div>
  );
}
