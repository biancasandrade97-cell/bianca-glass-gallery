/**
 * Trajetória exibida na home (seção "Trajetória").
 * Preencha com os dados reais. Campos vazios aparecem como placeholder visível
 * ("[ano]", "[empresa]"…), nunca como informação inventada.
 */
export interface CareerItem {
  period: string;
  org: string;
  role: string;
}

export const EXPERIENCE: CareerItem[] = [
  { period: "", org: "", role: "Diretora de Arte" },
  { period: "", org: "V4 Company", role: "Designer principal · TorresmoFest" },
  { period: "", org: "", role: "" },
];

export const EDUCATION: CareerItem[] = [
  { period: "", org: "FMU", role: "Publicidade e Propaganda" },
];

/** Números de destaque. Mantenha igual aos da seção Sobre. */
export const CAREER_FACTS = [
  { value: "10+", label: "anos de experiência" },
  { value: "9+", label: "marcas atendidas" },
];
