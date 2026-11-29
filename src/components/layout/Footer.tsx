import { Link } from "@tanstack/react-router";

import { site } from "@/config/site";
import logoBranco from "@/assets/brand/logo-bia-andrade-branco.svg.asset.json";
import { BrandSymbol } from "@/components/scrapbook/BrandSymbol";

export function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-ink bg-ink text-paper">
      <BrandSymbol name="espiral" tone="sun" rotate={-18} className="absolute -right-10 -top-14 w-36 sm:w-44" />
      <BrandSymbol name="ziguezague" tone="bubblegum" rotate={8} className="absolute -bottom-10 right-[34%] hidden w-36 md:block" />
      <BrandSymbol name="broto" tone="mint" rotate={160} className="absolute -top-8 left-[42%] hidden w-28 lg:block" />
      <div className="relative mx-auto flex max-w-[1400px] flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-10">
        <div>
          <img src={logoBranco.url} alt={site.brand} width={600} height={268} loading="lazy" className="h-20 w-auto sm:h-24" />
          <p className="meta mt-4 text-paper/70">
            © {new Date().getFullYear()} · {site.tagline}
          </p>
        </div>
        <nav aria-label="Rodapé" className="flex flex-wrap gap-x-6 gap-y-2">
          <Link to="/" className="meta text-paper hover:text-sun">Home</Link>
          <Link to="/cases" className="meta text-paper hover:text-sun">Cases</Link>
          <Link to="/contato" className="meta text-paper hover:text-sun">Contato</Link>
          <a href="#top" className="meta text-paper hover:text-sun">Voltar ao topo ↑</a>
        </nav>
      </div>
    </footer>
  );
}
