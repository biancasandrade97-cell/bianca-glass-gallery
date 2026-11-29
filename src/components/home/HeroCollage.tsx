import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";

import editorial from "@/assets/projects/editorial.jpg";
import solar from "@/assets/projects/solar.jpg";
import festival from "@/assets/projects/festival.jpg";
import { site } from "@/config/site";
import heroBg from "@/assets/brand/retrato-bianca-andrade-pb-fundo.png.asset.json";
import { CATEGORIES } from "@/data/categories";
import { EditorialTag } from "@/components/scrapbook/EditorialTag";
import { cn } from "@/lib/utils";

const word: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(12px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.75, ease: [0.2, 0.8, 0.2, 1] as const } },
};

function Word({ children, className }: { children: string; className?: string }) {
  const reduceMotion = useReducedMotion();
  const variants: Variants = reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.2 } } }
    : word;
  return <motion.span variants={variants} className={cn("inline-block", className)}>{children}</motion.span>;
}

interface CutoutProps {
  src: string;
  alt: string;
  className: string;
  w: number;
  h: number;
  depth: number;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  scrollY: MotionValue<number>;
}

function Cutout({ src, alt, className, w, h, depth, mouseX, mouseY, scrollY }: CutoutProps) {
  const reduceMotion = useReducedMotion();
  const x = useTransform(mouseX, (value) => value * depth);
  const y = useTransform(() => mouseY.get() * depth + scrollY.get() * depth);
  return (
    <motion.figure
      className={cn("glass absolute rounded-[28px] p-2 shadow-lift", className)}
      style={{ x, y }}
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, filter: "blur(10px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: reduceMotion ? 0.2 : 0.9, delay: reduceMotion ? 0 : 0.45 + depth * 0.08 }}
    >
      <img src={src} alt={alt} width={w} height={h} className="aspect-[4/5] w-full rounded-[20px] object-cover" />
      <div className="pointer-events-none absolute inset-2 rounded-[20px] bg-gradient-to-t from-ink/45 to-transparent" aria-hidden />
    </motion.figure>
  );
}

export function HeroCollage() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mouseX = useSpring(rawX, { stiffness: 70, damping: 24 });
  const mouseY = useSpring(rawY, { stiffness: 70, damping: 24 });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 70]);

  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    rawX.set(((event.clientX - rect.left) / rect.width - 0.5) * 24);
    rawY.set(((event.clientY - rect.top) / rect.height - 0.5) * 20);
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={onPointerMove}
      onPointerLeave={() => { rawX.set(0); rawY.set(0); }}
      aria-labelledby="hero-title"
      className="relative mx-auto max-w-[1400px] px-4 pb-16 pt-6 sm:px-6 lg:px-10 lg:pt-10"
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

      <div className="relative mt-8 overflow-hidden rounded-[32px] border border-border lg:mt-10">
        <img src={heroBg.url} alt="Retrato em preto e branco de Bianca Andrade" width={1672} height={941} className="absolute inset-0 h-full w-full object-cover object-[22%_center]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/30 via-background/40 to-background/85 max-lg:bg-background/70" aria-hidden />
        <div className="relative grid min-h-[620px] grid-rows-[auto_1fr_auto] gap-8 p-6 sm:p-10 lg:min-h-[680px] lg:pl-[52%]">
          <p className="justify-self-end text-sm text-foreground/80">processo &gt; resultado ;)</p>

          <div className="relative z-10 self-center">
            <p className="meta mb-6 text-foreground/80">[ 001 ] — DIREÇÃO DE ARTE</p>
            <motion.h1
              id="hero-title"
              initial="hidden"
              animate="show"
              transition={{ staggerChildren: 0.09, delayChildren: 0.12 }}
              className="hero-selection relative inline-block font-display text-[clamp(2.2rem,5.2vw,5.4rem)] !leading-[0.94]"
            >
              {["left-0 top-0", "right-0 top-0", "left-0 bottom-0", "right-0 bottom-0", "left-1/2 top-0", "left-1/2 bottom-0"].map((pos) => (
                <span key={pos} aria-hidden className={cn("absolute size-2 -translate-x-1/2 -translate-y-1/2 border border-foreground bg-background", pos.includes("right-0") && "translate-x-1/2", pos.includes("bottom-0") && "translate-y-1/2", pos)} />
              ))}
              <span className="block"><Word>Ideias</Word> <Word>que</Word></span>
              <span className="block">
                <Word>ganham</Word>{" "}
                <span className="hero-highlight">
                  <motion.span
                    aria-hidden
                    className="hero-highlight-bg"
                    initial={reduceMotion ? { opacity: 0 } : { scaleX: 0 }}
                    animate={reduceMotion ? { opacity: 1 } : { scaleX: 1 }}
                    transition={{ duration: reduceMotion ? 0.2 : 0.85, delay: reduceMotion ? 0 : 0.58, ease: [0.2, 0.8, 0.2, 1] }}
                  />
                  <Word>forma.</Word>
                </span>
              </span>
              <span className="mt-[0.08em] block"><Word>Design</Word> <Word className="text-outline">que</Word> <Word className="text-outline">cria</Word></span>
              <span className="block"><Word>conexões.</Word></span>
            </motion.h1>
            <p className="mt-4 max-w-sm font-hand text-[1.7rem] leading-snug text-foreground/90">feito com intenção, do começo ao fim.</p>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="relative h-28 w-64 sm:h-32 sm:w-80" role="img" aria-label="Miniaturas de trabalhos demonstrativos">
              <Cutout src={editorial} alt="" w={1024} h={1280} depth={0.5} mouseX={mouseX} mouseY={mouseY} scrollY={scrollY} className="left-0 top-0 w-[32%] !p-1" />
              <Cutout src={festival} alt="" w={1280} h={960} depth={-0.4} mouseX={mouseX} mouseY={mouseY} scrollY={scrollY} className="left-[34%] top-0 w-[32%] !p-1" />
              <Cutout src={solar} alt="" w={1280} h={960} depth={0.7} mouseX={mouseX} mouseY={mouseY} scrollY={scrollY} className="left-[68%] top-0 w-[32%] !p-1" />
            </div>
            <Link to="/cases" className="group inline-flex items-center gap-4 text-lg text-foreground">
              Escolha um projeto
              <span className="grid size-11 place-items-center rounded-full border-2 border-foreground transition-transform group-hover:translate-x-1"><ArrowRight className="size-5" aria-hidden /></span>
            </Link>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.7 }}
        className="relative mt-[2.4rem] flex flex-col gap-5 border-t border-border pt-8 lg:mt-[3.2rem]"
      >
        <div className="no-scrollbar -mx-1 flex flex-nowrap gap-1.5 overflow-x-auto px-1 pb-1">
          {CATEGORIES.map((c) => (
            <EditorialTag
              key={c.id}
              tone={c.tone}
              className="shrink-0 gap-1.5 px-2 py-1 text-[0.58rem] tracking-[0.07em]"
            >
              {c.label}
            </EditorialTag>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link to="/cases" className="button-primary group">
            Explorar projetos
            <span className="button-arrow"><ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden /></span>
          </Link>
          <a href="#sobre" className="button-secondary group" aria-label="Rolar para a seção Sobre">
            <span>Role</span>
            <span className="button-arrow"><ArrowDown className="size-4 animate-float" aria-hidden /></span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
