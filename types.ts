import type { CategoryId } from "./categories";

export type Tone = "sun" | "electric" | "bubblegum" | "mint" | "grape" | "ink" | "paper" | "red";

export interface CaseImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  /** CSS object-position, used to crop the same photo in different ways */
  position?: string;
  /** Zoom factor for detail crops (1 = none) */
  zoom?: number;
  /** Preserve the complete artwork instead of cropping it to the frame. */
  fit?: "contain" | "cover";
  /** Capa animada (GIF): o quadro em movimento é o próprio arquivo. */
  animated?: boolean;
  /** Frame fixo exibido quando o visitante pediu menos movimento. */
  poster?: string;
}

export interface CaseVideo {
  src: string;
  /** Descrição do vídeo para leitura de tela */
  alt: string;
  width: number;
  height: number;
  /** Imagem exibida antes do play */
  poster?: string;
  caption?: string;
  /** Showreel curto: silencioso e em loop */
  loop?: boolean;
}

export type CaseBlock =
  | { type: "text"; title?: string; body: string }
  | { type: "facts"; items: { label: string; value: string }[] }
  /** "natural" mostra a imagem inteira na proporção original (pranchas largas). */
  | { type: "image"; image: CaseImage; size?: "full" | "inset" | "natural" }
  | { type: "video"; video: CaseVideo }
  | { type: "pair"; images: [CaseImage, CaseImage] }
  | { type: "gallery"; images: CaseImage[] }
  | { type: "detail"; image: CaseImage; note: string }
  | { type: "note"; text: string }
  /** Pranchas inteiras. Pode usar colunas customizadas e mockup opcional. */
  | {
      type: "boards";
      images: CaseImage[];
      columns?: 2 | 3 | 4;
      mockup?: "feed" | "story" | "email";
    };

export type SectionKind = "contexto" | "conceito" | "processo" | "aplicacoes" | "resultado" | "extra";

export interface CaseSection {
  id: string;
  kind: SectionKind;
  title: string;
  blocks: CaseBlock[];
}

export interface Credit {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  year?: number;
  categories: CategoryId[];
  thumbnail: CaseImage;
  featured: boolean;
  accent: Tone;
  description: string;
  demo?: boolean;
  /** Verified original publication for externally linked projects. */
  sourceUrl?: string;
  sections: CaseSection[];
  credits: Credit[];
  /** Imagem da abertura do case, exibida inteira. Sem ela, a abertura usa a capa. */
  hero?: CaseImage;
  /** Seções exibidas depois dos créditos, logo antes do CTA. */
  appendix?: CaseSection[];
  /** Chamada de fechamento do case. */
  cta?: { title: string; label: string; href: string };
}
