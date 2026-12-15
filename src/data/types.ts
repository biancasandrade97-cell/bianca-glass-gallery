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
  /** Optional color correction for this image only. */
  filter?: string;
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

export interface CaseVimeoVideo {
  id: string;
  hash: string;
  title: string;
}

export type CaseBlock =
  | { type: "text"; title?: string; body: string }
  | { type: "facts"; items: { label: string; value: string }[] }
  /** "natural" mostra a imagem inteira na proporção original (pranchas largas). */
  | { type: "image"; image: CaseImage; size?: "full" | "inset" | "natural" }
  | { type: "video"; video: CaseVideo; natural?: boolean }
  | { type: "video-grid"; videos: CaseVideo[]; columns: 2 | 3 | 5; natural?: boolean }
  | { type: "instagram-posts"; posts: string[] }
  | { type: "youtube-playlist"; playlist: string }
  | { type: "youtube-video"; videoId: string }
  | { type: "vimeo-portraits"; videos: CaseVimeoVideo[] }
  | { type: "pair"; images: [CaseImage, CaseImage] }
  | { type: "gallery"; images: CaseImage[] }
  | { type: "detail"; image: CaseImage; note: string }
  | { type: "note"; text: string }
  /** Pranchas inteiras, na proporção original, em grade de 2 colunas. */
  | { type: "boards"; images: CaseImage[]; columns?: 3 | 4; frame?: "square"; mockup?: "feed" | "story" }
  /** Folha de marca: paleta com nome e hex + especimes tipograficos. */
  | { type: "brand"; palette: BrandSwatch[]; fonts: BrandFont[]; compact?: boolean }
  | { type: "anduno-specimens"; fonts: BrandFont[] }
  | { type: "icon-grid"; src: string; items: { x: number; y: number; w: number; h: number; label: string }[] }
  /** Posts de redes sociais em grade de 3 colunas, proporcao 4:5. */
  | { type: "social"; images: CaseImage[] };

export interface BrandSwatch {
  name: string;
  /** Cor em hexadecimal, ex.: "#FF5A00" */
  hex: string;
}

export interface BrandFont {
  name: string;
  /** Uso da fonte na marca, ex.: "Titulos" */
  role: string;
  /** Pesos/estilos usados, ex.: "Bold · Italic" */
  styles?: string;
  /** Frase curta exibida no especime */
  sample: string;
}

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
  href?: string;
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
  sections: CaseSection[];
  credits: Credit[];
  /** Imagem da abertura do case, exibida inteira. Sem ela, a abertura usa a capa. */
  hero?: CaseImage;
  /** Vídeo de abertura exibido na proporção original antes das seções. */
  heroVideo?: CaseVideo;
  /** Seções exibidas depois dos créditos, logo antes do CTA. */
  appendix?: CaseSection[];
  /** Chamada de fechamento do case. */
  cta?: { title: string; label: string; href: string };
}
