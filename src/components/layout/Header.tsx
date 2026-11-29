import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

import { site } from "@/config/site";
import logoBranco from "@/assets/brand/logo-bia-andrade-branco.svg.asset.json";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Home", exact: true },
  { to: "/cases", label: "Cases", exact: false },
  { to: "/contato", label: "Contato", exact: false },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-40 px-3 transition-all duration-500 sm:px-5", scrolled ? "pt-2" : "pt-4")}>
      <div
        className={cn(
          "glass mx-auto flex max-w-[1360px] items-center justify-between gap-3 rounded-full px-4 transition-all duration-500 sm:px-5",
          scrolled ? "h-14 bg-card/75 shadow-lift backdrop-blur-2xl" : "h-16",
        )}
      >
        <Link to="/" className="group flex shrink-0 items-center" aria-label={`${site.brand} — página inicial`}>
          <img
            src={logoBranco.url}
            alt=""
            width={600}
            height={268}
            className="h-9 w-auto transition-transform duration-300 group-hover:scale-[1.03] sm:h-10"
          />
        </Link>
        <nav aria-label="Principal">
          <ul className="flex items-center gap-1 sm:gap-2">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  activeOptions={{ exact: item.exact }}
                  className="relative inline-flex items-center rounded-full border border-transparent px-3 py-2 font-mono text-[0.64rem] font-bold uppercase tracking-[0.09em] text-muted-foreground transition-all hover:border-border hover:text-foreground sm:px-4 sm:text-xs"
                  activeProps={{ className: "border-sun bg-sun text-on-accent shadow-[0_0_24px_-10px_var(--sun)]" }}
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
