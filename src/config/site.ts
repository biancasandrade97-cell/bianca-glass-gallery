import type { BrandIconName } from "@/components/scrapbook/BrandIcons";

/**
 * Informações pessoais editáveis.
 * Deixe `href`/`email` vazios até ter os dados reais: o site mostra um
 * placeholder visível em vez de um link falso.
 */
export const site = {
  brand: "Bianca Andrade",
  role: "DIRETORA DE ARTE",
  tagline: "DIRETORA DE ARTE",
  email: "bianca.sandrade97@gmail.com",
  emailPlaceholder: "[seu-email@dominio.com]",
  location: "São Paulo, Brasil",
  /** Selo do hero. Deixe vazio para escondê-lo. */
  availability: "Disponível para projetos freelance e CLT · remoto ou híbrido",
  /** Link do currículo em PDF (ex.: "/cv/bianca-andrade-cv.pdf" dentro de public/). Vazio mostra um placeholder. */
  cvUrl: "/cv/Bianca_Andrade_Curriculo_2026.pdf",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/biandrade/", icon: "linkedin" },
    { label: "WhatsApp", href: "https://wa.me/5511952855624", icon: "whatsapp" },
  ] satisfies readonly { label: string; href: string; icon: BrandIconName }[],
} as const;

export type SocialLink = (typeof site.socials)[number];
