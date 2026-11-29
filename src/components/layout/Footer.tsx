import { Link } from "@tanstack/react-router";
import { ArrowUp } from "lucide-react";

import { site } from "@/config/site";
import logoBranco from "@/assets/brand/logo-bia-andrade-branco.svg.asset.json";
import { BrandSymbol } from "@/components/scrapbook/BrandSymbol";

export function Footer() {
  return (
    <footer className="relative mt-28 overflow-hidden border-t border-border">
      <div className="pointer-events-none absolute inset-0 bg-card/35 backdrop-blur-2xl" aria-hidden />
      <BrandSymbol name="espiral" tone="sun" className="absolute -right-10 -top-14 w-36 opacity-70 sm:w-44" />
      <BrandSymbol name="ziguezague" tone="bubblegum" className="absolute -bottom-10 right-[34%] hidden w-36 opacity-50 md:block" />
      <BrandSymbol name="broto" tone="mint" className="absolute -top-8 left-[42%] hidden w-28 opacity-60 lg:block" />
      <div className="relative mx-auto flex max-w-[1400px] flex-col gap-10 px-4 py-14 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-10">
        <div>
          <img src={logoBranco.url} alt={site.brand} width={600} height={268} loading="lazy" className="h-20 w-auto sm:h-24" />
          <p className="meta mt-5 text-muted-foreground">
            © {new Date().getFullYear()} · {site.tagline}
          </p>
        </div>
        <nav aria-label="Rodapé" className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link to="/" className="meta text-muted-foreground transition-colors hover:text-sun">Home</Link>
          <Link to="/cases" className="meta text-muted-foreground transition-colors hover:text-sun">Cases</Link>
          <Link to="/contato" className="meta text-muted-foreground transition-colors hover:text-sun">Contato</Link>
          <a href="#top" className="button-secondary !px-4 !py-2.5">
            Voltar ao topo <ArrowUp className="size-4" aria-hidden />
          </a>
        </nav>
      </div>
    </footer>
  );
}
