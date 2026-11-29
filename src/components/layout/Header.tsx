import { Link } from "@tanstack/react-router";

import { site } from "@/config/site";
import logoTipo from "@/assets/brand/logo-bia-andrade-tipo.svg.asset.json";

const NAV = [
  { to: "/", label: "Home", exact: true },
  { to: "/cases", label: "Cases", exact: false },
  { to: "/contato", label: "Contato", exact: false },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/15 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
        <Link
          to="/"
          className="group flex shrink-0 items-center"
          aria-label={`${site.brand} — página inicial`}
        >
          <img
            src={logoTipo.url}
            alt=""
            width={619}
            height={235}
            className="h-8 w-auto transition-transform duration-300 group-hover:-rotate-2 sm:h-10"
          />
        </Link>
        <nav aria-label="Principal">
          <ul className="flex items-center gap-0.5 sm:gap-2">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  activeOptions={{ exact: item.exact }}
                  className="relative inline-flex items-center rounded-[4px] border border-transparent px-2 py-1.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.06em] text-ink transition-colors hover:border-ink sm:px-3 sm:text-xs"
                  activeProps={{
                    className: "!border-ink bg-sun shadow-[2px_2px_0_var(--ink)] -rotate-2",
                  }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
