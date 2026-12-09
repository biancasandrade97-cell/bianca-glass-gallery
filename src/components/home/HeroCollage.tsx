import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight } from "lucide-react";
import { motion, type Variants } from "framer-motion";

import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { site } from "@/config/site";
import heroBg from "@/assets/brand/retrato-bianca-andrade-pb-fundo.png.asset.json";
import { Ticker } from "@/components/home/Ticker";
import { HeroProjectSlider } from "@/components/home/HeroProjectSlider";
import { cn } from "@/lib/utils";

const word: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(12px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.75, ease: [0.2, 0.8, 0.2, 1] as const } },
};

function Word({ children, className }: { children: string; className?: string }) {
  const reduceMotion = usePrefersReducedMotion();
  const variants: Variants = reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.2 } } }
    : word;
  return <motion.span variants={variants} className={cn("inline-block", className)}>{children}</motion.span>;
}

export function HeroCollage() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative mx-auto max-w-none px-3 pb-16 pt-6 sm:px-4 lg:px-6 lg:pt-10"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4"
      >
        <span className="meta text-sun">BIANCA ANDRADE — PORTFÓLIO</span>
        <span className="meta hidden text-muted-foreground sm:inline">{site.role}</span>
        <span className="meta text-muted-foreground">{site.location}</span>
      </motion.div>

      <div className="relative mt-6 overflow-hidden lg:mt-8">
        <div className="hero-fade pointer-events-none absolute inset-0" >
          <img src={heroBg.url} alt="Retrato em preto e branco de Bianca Andrade" width={1672} height={941} className="absolute inset-0 h-full w-full origin-left scale-[1.02] object-cover object-left max-lg:bottom-auto max-lg:h-[440px] max-lg:origin-[37%_40%] max-lg:scale-[1.08] max-lg:object-[37%_42%] max-lg:hero-portrait-band" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-background/10 to-background/40" aria-hidden />
          <div className="hero-rim-blur absolute inset-0" aria-hidden />
        </div>
        <div className="relative flex min-h-[820px] flex-col justify-end gap-10 px-6 pb-8 pt-[350px] sm:px-10 lg:min-h-[700px] lg:justify-center lg:gap-20 lg:py-16 lg:pl-[54%] lg:pr-[7%] xl:min-h-[760px]">

          <div className="relative z-10 w-full">
            {site.availability && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="tag-glass mb-5 inline-flex max-w-full items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs text-foreground/90 sm:text-[0.8rem]"
              >
                <span className="relative flex size-2 flex-none" aria-hidden>
                  <span className="absolute inset-0 animate-ping rounded-full bg-mint opacity-60 motion-reduce:animate-none" />
                  <span className="relative size-2 rounded-full bg-mint" />
                </span>
                <span className="truncate">{site.availability}</span>
              </motion.p>
            )}
            <p className="meta mb-5 text-foreground/80">[ 001 ] — DIREÇÃO DE ARTE</p>
            <motion.h1
              id="hero-title"
              initial="hidden"
              animate="show"
              transition={{ staggerChildren: 0.09, delayChildren: 0.12 }}
              className="hero-selection relative inline-block whitespace-nowrap font-display text-[2.1rem] !leading-[0.94] min-[400px]:text-[2.5rem] sm:text-[3.5rem] lg:text-[3.5rem] xl:text-[4.5rem]"
            >
              {["left-0 top-0", "right-0 top-0", "left-0 bottom-0", "right-0 bottom-0", "left-1/2 top-0", "left-1/2 bottom-0"].map((pos) => (
                <span key={pos} aria-hidden className={cn("absolute size-2 -translate-x-1/2 -translate-y-1/2 border border-foreground bg-background", pos.includes("right-0") && "translate-x-1/2", pos.includes("bottom-0") && "translate-y-1/2", pos)} />
              ))}
              <span className="block"><Word>Ideias</Word> <Word>que</Word></span>
              <span className="block">
                <Word>ganham</Word>{" "}
                <Word className="hero-reference-accent">forma.</Word>
              </span>
              <span className="mt-[0.08em] block"><Word>Design</Word> <Word className="text-outline">que</Word> <Word className="text-outline">cria</Word></span>
              <span className="block"><Word>conexões.</Word></span>
            </motion.h1>
            <p className="mt-5 font-hand text-[1.4rem] leading-snug text-foreground/90 sm:text-[1.6rem]">feito com intenção, do começo ao fim.</p>
          </div>

          <HeroProjectSlider />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.7 }}
        className="relative mt-[2.4rem] flex flex-col gap-5 border-t border-border pt-8 lg:mt-[3.2rem]"
      >
        <Ticker />
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link to="/cases" className="button-primary group">
            Explorar projetos
            <span className="button-arrow"><ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden /></span>
          </Link>
          <a href="#atalhos" className="button-secondary group" aria-label="Rolar para a próxima seção">
            <span>Role</span>
            <span className="button-arrow"><ArrowDown className="size-4 animate-float" aria-hidden /></span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
