import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";

import { site } from "@/config/site";
import { BrandIcon } from "@/components/scrapbook/BrandIcons";
import { BrandSymbol } from "@/components/scrapbook/BrandSymbol";
import { Reveal } from "@/components/motion/Reveal";

/** Fechamento da home: chamada grande + e-mail, redes e currículo. */
export function HomeContact() {
  return (
    <div className="relative">
      <BrandSymbol
        name="espiral"
        tone="sun"
        className="absolute -right-16 top-16 w-52 opacity-80 sm:w-64 lg:right-6"
      />
      <BrandSymbol
        name="broto"
        tone="mint"
        className="absolute right-[30%] bottom-4 hidden w-24 lg:block"
      />
      <section
        aria-labelledby="home-contato-title"
        className="relative mx-auto max-w-none px-4 pb-6 pt-16 sm:px-6 lg:px-10 lg:pt-24"
      >
        <Reveal>
          <p className="meta mb-6 text-sun">Freelance, projeto ou CLT</p>
          <h2
            id="home-contato-title"
            className="font-display text-[clamp(3.6rem,13vw,12.5rem)] !leading-[0.86]"
          >
            <span className="block">Vamos</span>
            <span className="block">
              criar <span className="hero-reference-accent">juntos.</span>
            </span>
          </h2>
          <p className="mt-6 font-hand text-2xl text-muted-foreground sm:text-3xl">
            feito com intenção, do começo ao fim.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            {site.email ? (
              <a href={`mailto:${site.email}`} className="button-primary group normal-case">
                {site.email}
                <span className="button-arrow">
                  <ArrowRight className="size-4" aria-hidden />
                </span>
              </a>
            ) : (
              <span className="button-secondary opacity-60">{site.emailPlaceholder}</span>
            )}
            {site.socials
              .filter((s) => s.href)
              .map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-secondary group"
                >
                  <BrandIcon name={s.icon} className="size-4" />
                  {s.label}
                  <span className="button-arrow">
                    <ArrowUpRight className="size-4" aria-hidden />
                  </span>
                </a>
              ))}
            {site.cvUrl ? (
              <a href={site.cvUrl} download className="button-secondary group">
                Baixar CV (PDF)
                <span className="button-arrow">
                  <ArrowDown className="size-4" aria-hidden />
                </span>
              </a>
            ) : (
              import.meta.env.DEV && (
                <span className="button-secondary cursor-default opacity-55" aria-disabled="true">
                  [CV em PDF]
                  <span className="button-arrow">
                    <ArrowDown className="size-4" aria-hidden />
                  </span>
                </span>
              )
            )}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
