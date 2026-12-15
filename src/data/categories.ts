import type { Tone } from "./types";

/**
 * Categorias dos filtros. Para criar uma nova, adicione um item aqui e use
 * o `id` nos projetos — o filtro aparece automaticamente.
 */
export const CATEGORIES = [
  { id: "branding", label: "DIREÇÃO DE ARTE", tone: "bubblegum" },
  { id: "identidade-visual", label: "DIREÇÃO CRIATIVA", tone: "electric" },
  { id: "design-grafico", label: "BRANDING & IDENTIDADE VISUAL", tone: "mint" },
  { id: "direcao-de-arte", label: "CREATIVE STRATEGY", tone: "grape" },
  { id: "design-digital", label: "GENERATIVE AI & PROMPT ENGINEERING", tone: "sun" },
  { id: "campaign-design", label: "Campaign Design", tone: "red" },
] as const satisfies ReadonlyArray<{ id: string; label: string; tone: Tone }>;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

export const categoryLabel = (id: CategoryId) =>
  CATEGORIES.find((c) => c.id === id)?.label ?? id;

export const isCategoryId = (value: unknown): value is CategoryId =>
  typeof value === "string" && CATEGORIES.some((c) => c.id === value);
