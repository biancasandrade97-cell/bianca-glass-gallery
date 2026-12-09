/**
 * Trajetória exibida na home (seção "Trajetória & formação").
 * Fonte: perfil do LinkedIn (linkedin.com/in/biandrade/details/experience e /education).
 * Campos vazios aparecem como placeholder visível no preview e somem no site publicado.
 */
export interface CareerItem {
  period: string;
  org: string;
  role: string;
}

export const EXPERIENCE: CareerItem[] = [
  { period: "2026", org: "Wigoo Digital", role: "Diretora de Arte · cliente Dasa" },
  { period: "2025 — 2026", org: "Mercado Livre", role: "Designer Sênior · POM" },
  { period: "2024 — 2025", org: "Brain8", role: "Designer · branding e campanhas digitais" },
  { period: "2025", org: "Banco Bmg", role: "Designer Sênior" },
  { period: "2024", org: "eLaw", role: "Designer Sênior · branding" },
  { period: "2024", org: "Grupo Boticário", role: "Especialista I Design" },
  {
    period: "2023 — 2024",
    org: "V4 Company",
    role: "Creative Director & Key Account · cliente TorresmoFest",
  },
  { period: "2023", org: "DM9", role: "Art Director · cliente iFood" },
  {
    period: "2022 — 2023",
    org: "Mestiça",
    role: "Art Director · Kitano, MAC Cosmetics, Agrapalma, Doratta",
  },
  { period: "2021 — 2023", org: "Projeto Ensinaê", role: "Creative Supervisor" },
];

export const EDUCATION: CareerItem[] = [
  {
    period: "2020 — 2023",
    org: "FMU | FIAM-FAAM",
    role: "Bacharelado em Publicidade e Propaganda",
  },
  { period: "2011 — 2013", org: "Senac", role: "Técnico em Multimídia" },
];

/** Números de destaque. Mantenha igual aos da seção Sobre. */
export const CAREER_FACTS = [
  { value: "10+", label: "anos de experiência" },
  { value: "9+", label: "marcas atendidas" },
];
