/**
 * Fonte única dos projetos. Todo o site (Home, Cases, modal) lê daqui.
 * Para adicionar um case, inclua um novo item em SEEDS — ou escreva um
 * `Project` completo com suas próprias seções. O layout se ajusta sozinho.
 *
 * Todo o conteúdo abaixo é DEMONSTRATIVO: substitua textos e imagens.
 */
import solar from "@/assets/projects/solar.jpg";
import cafe from "@/assets/projects/cafe.jpg";
import festival from "@/assets/projects/festival.jpg";
import revista from "@/assets/projects/revista.jpg";
import app from "@/assets/projects/app.jpg";
import editorial from "@/assets/projects/editorial.jpg";
import livraria from "@/assets/projects/livraria.jpg";
import prisma from "@/assets/projects/prisma.jpg";
import site from "@/assets/projects/site.jpg";
import campanha from "@/assets/projects/campanha.jpg";
import vinil from "@/assets/projects/vinil.jpg";
import mercado from "@/assets/projects/mercado.jpg";
import sketches from "@/assets/process/sketches.jpg";
import swatches from "@/assets/process/swatches.jpg";
import typeSpecimen from "@/assets/process/type.jpg";
import showreelDemo from "@/assets/demo/showreel-demo.mp4.asset.json";
import showreelDemoPoster from "@/assets/demo/showreel-demo-poster.jpg.asset.json";

import { categoryLabel, type CategoryId } from "./categories";
import type { CaseBlock, CaseImage, CaseSection, CaseVideo, Project, SectionKind, Tone } from "./types";

interface Seed {
  slug: string;
  title: string;
  year: number;
  categories: CategoryId[];
  cover: { src: string; width: number; height: number };
  featured?: boolean;
  accent: Tone;
  description: string;
  idea: string;
  /** Etapas opcionais que este case NÃO tem (seções vazias não aparecem) */
  skip?: SectionKind[];
  /** Variação de composição das aplicações */
  layout?: "a" | "b";
  /** Clipe opcional, exibido no início de Aplicações */
  video?: CaseVideo;
}

const LANDSCAPE = { width: 1280, height: 960 };
const PORTRAIT = { width: 1024, height: 1280 };
const SQUARE = { width: 1024, height: 1024 };

const SEEDS: Seed[] = [
  {
    slug: "marca-solar",
    title: "Marca Solar",
    year: 2026,
    categories: ["branding", "identidade-visual"],
    cover: { src: solar, ...LANDSCAPE },
    featured: true,
    accent: "sun",
    description: "Projeto demonstrativo de branding com papelaria e sistema gráfico solar.",
    idea: "Um símbolo que se abre como luz: simples o bastante para virar padrão, adesivo e assinatura.",
    video: {
      src: showreelDemo.url,
      poster: showreelDemoPoster.url,
      width: 1280,
      height: 720,
      alt: "Clipe demonstrativo nas cores da marca, no lugar do showreel real do projeto",
      caption: "Showreel demonstrativo — troque pelo vídeo real",
      loop: true,
    },
  },
  {
    slug: "cafe-ruido",
    title: "Café Ruído",
    year: 2025,
    categories: ["identidade-visual", "design-grafico"],
    cover: { src: cafe, ...PORTRAIT },
    accent: "bubblegum",
    description: "Identidade demonstrativa para uma cafeteria com embalagens de formas fluidas.",
    idea: "Ondas gráficas que remetem ao vapor e ao barulho bom de um balcão cheio.",
    layout: "b",
  },
  {
    slug: "festival-onda",
    title: "Festival Onda",
    year: 2025,
    categories: ["design-grafico", "direcao-de-arte"],
    cover: { src: festival, ...LANDSCAPE },
    featured: true,
    accent: "electric",
    description: "Série demonstrativa de cartazes lambe-lambe para um festival de música.",
    idea: "Formas geométricas gigantes que funcionam sozinhas e criam ritmo quando lado a lado.",
    skip: ["resultado"],
  },
  {
    slug: "revista-margem",
    title: "Revista Margem",
    year: 2024,
    categories: ["design-grafico", "direcao-de-arte"],
    cover: { src: revista, ...LANDSCAPE },
    accent: "bubblegum",
    description: "Projeto editorial demonstrativo com colagens, tipografia expressiva e grid flexível.",
    idea: "Cada matéria ganha seu próprio ritmo, mas a margem — literal — costura tudo.",
  },
  {
    slug: "app-rota",
    title: "App Rota",
    year: 2026,
    categories: ["design-digital"],
    cover: { src: app, ...PORTRAIT },
    featured: true,
    accent: "electric",
    description: "Interface demonstrativa de app com cards coloridos e hierarquia direta.",
    idea: "Cores como atalhos: cada área do app tem uma cor e uma única tarefa principal.",
    skip: ["processo"],
    layout: "b",
  },
  {
    slug: "editorial-verao",
    title: "Editorial Verão",
    year: 2025,
    categories: ["direcao-de-arte"],
    cover: { src: editorial, ...PORTRAIT },
    featured: true,
    accent: "bubblegum",
    description: "Direção de arte demonstrativa para um still life de frutas e formas recortadas.",
    idea: "Natureza-morta com luz dura: sombras viram parte da composição gráfica.",
  },
  {
    slug: "livraria-atlas",
    title: "Livraria Atlas",
    year: 2024,
    categories: ["branding", "identidade-visual"],
    cover: { src: livraria, ...LANDSCAPE },
    featured: true,
    accent: "mint",
    description: "Branding demonstrativo para livraria de bairro: ecobag, marcadores e vitrine.",
    idea: "Um livro aberto que também é folha e horizonte — leitura como paisagem.",
  },
  {
    slug: "coletivo-prisma",
    title: "Coletivo Prisma",
    year: 2023,
    categories: ["identidade-visual"],
    cover: { src: prisma, ...SQUARE },
    accent: "grape",
    description: "Identidade visual demonstrativa com facetas geométricas e gradientes violeta.",
    idea: "Um coletivo com muitas vozes: cada faceta do prisma representa uma delas.",
    skip: ["resultado"],
    layout: "b",
  },
  {
    slug: "estudio-norte",
    title: "Site Estúdio Norte",
    year: 2026,
    categories: ["design-digital", "design-grafico"],
    cover: { src: site, ...LANDSCAPE },
    accent: "electric",
    description: "Site demonstrativo com tipografia gigante e blocos de cor como navegação.",
    idea: "A tipografia é a interface: títulos enormes conduzem a leitura e a navegação.",
  },
  {
    slug: "campanha-pulso",
    title: "Campanha Pulso",
    year: 2025,
    categories: ["direcao-de-arte", "branding"],
    cover: { src: campanha, ...LANDSCAPE },
    accent: "grape",
    description: "Campanha demonstrativa de mídia exterior com movimento, cor e formas.",
    idea: "Capturar o instante do salto — energia que se lê a metros de distância.",
    skip: ["processo"],
  },
  {
    slug: "selo-vinil",
    title: "Selo Vinil",
    year: 2024,
    categories: ["design-grafico"],
    cover: { src: vinil, ...SQUARE },
    accent: "bubblegum",
    description: "Capa e encarte demonstrativos para um disco com texturas de serigrafia.",
    idea: "Manchas e granulação de impressão como linguagem — o erro vira assinatura.",
    layout: "b",
  },
  {
    slug: "mercado-feira",
    title: "Mercado Feira",
    year: 2023,
    categories: ["branding", "design-grafico"],
    cover: { src: mercado, ...PORTRAIT },
    accent: "mint",
    description: "Branding demonstrativo para empório: rótulos ilustrados e embalagens kraft.",
    idea: "Ilustrações de traço simples que contam a origem de cada produto.",
  },
];

const PLACEHOLDER = "[Texto demonstrativo]";

function img(seed: Seed, extra: Partial<CaseImage> & { alt: string }): CaseImage {
  return { src: seed.cover.src, width: seed.cover.width, height: seed.cover.height, ...extra };
}

function buildSections(seed: Seed): CaseSection[] {
  const skip = new Set(seed.skip ?? []);
  const id = (k: SectionKind) => `${seed.slug}-${k}`;
  const sections: CaseSection[] = [];

  if (!skip.has("contexto"))
    sections.push({
      id: id("contexto"),
      kind: "contexto",
      title: "Contexto",
      blocks: [
        {
          type: "text",
          title: "Apresentação",
          body: `${PLACEHOLDER} Apresente aqui o projeto ${seed.title}: para quem foi feito, em que momento e qual era o cenário. Substitua este parágrafo pelo contexto real.`,
        },
        {
          type: "facts",
          items: [
            { label: "Desafio", value: "[Descreva o problema ou a oportunidade que deu origem ao projeto.]" },
            { label: "Objetivo", value: "[O que o projeto precisava comunicar ou resolver.]" },
          ],
        },
      ],
    });

  if (!skip.has("conceito"))
    sections.push({
      id: id("conceito"),
      kind: "conceito",
      title: "Conceito",
      blocks: [
        { type: "text", title: "Ideia central", body: `${PLACEHOLDER} ${seed.idea}` },
        {
          type: "detail",
          image: img(seed, { alt: `Detalhe ampliado do projeto ${seed.title}`, zoom: 1.6, position: "35% 40%" }),
          note: "detalhe que guia a direção visual →",
        },
        {
          type: "text",
          title: "Estratégia & direção visual",
          body: `${PLACEHOLDER} Explique as escolhas estratégicas e como elas se traduzem em forma, cor, tipografia e imagem.`,
        },
      ],
    });

  if (!skip.has("processo"))
    sections.push({
      id: id("processo"),
      kind: "processo",
      title: "Processo",
      blocks: [
        {
          type: "pair",
          images: [
            { src: sketches, ...LANDSCAPE, alt: "Estudos e esboços em caderno", caption: "Estudos & referências" },
            { src: swatches, ...LANDSCAPE, alt: "Amostras de cores impressas", caption: "Exploração de cores" },
          ],
        },
        {
          type: "text",
          title: "Tipografia, cores & desenvolvimento",
          body: `${PLACEHOLDER} Mostre estudos, referências, explorações gráficas e o caminho até a solução final.`,
        },
        {
          type: "image",
          size: "inset",
          image: { src: typeSpecimen, ...PORTRAIT, alt: "Cartaz com espécime tipográfico", caption: "Teste tipográfico", position: "50% 35%" },
        },
      ],
    });

  if (!skip.has("aplicacoes")) {
    const wide = img(seed, { alt: `Aplicação principal do projeto ${seed.title}`, caption: "Apresentação das peças" });
    const gallery: CaseImage[] = [
      img(seed, { alt: `Recorte de aplicação 1 do projeto ${seed.title}`, position: "15% 30%", zoom: 1.4 }),
      img(seed, { alt: `Recorte de aplicação 2 do projeto ${seed.title}`, position: "80% 50%", zoom: 1.5 }),
      img(seed, { alt: `Recorte de aplicação 3 do projeto ${seed.title}`, position: "50% 85%", zoom: 1.3 }),
    ];
    sections.push({
      id: id("aplicacoes"),
      kind: "aplicacoes",
      title: "Aplicações",
      blocks: (() => {
        const blocks: CaseBlock[] =
          seed.layout === "b"
            ? [
                { type: "gallery", images: gallery },
                { type: "note", text: "mockups, impressos, peças digitais e desdobramentos" },
                { type: "image", size: "full", image: wide },
              ]
            : [
                { type: "image", size: "full", image: wide },
                { type: "gallery", images: gallery },
                { type: "note", text: "mockups, impressos, peças digitais e desdobramentos" },
              ];
        if (seed.video) blocks.unshift({ type: "video", video: seed.video });
        return blocks;
      })(),
    });
  }

  if (!skip.has("resultado"))
    sections.push({
      id: id("resultado"),
      kind: "resultado",
      title: "Resultado",
      blocks: [
        {
          type: "text",
          title: "Conclusão",
          body: `${PLACEHOLDER} Feche a narrativa com a apresentação final e um texto de conclusão. Inclua resultados apenas quando forem reais.`,
        },
      ],
    });

  return sections;
}

function buildProject(seed: Seed): Project {
  return {
    id: seed.slug,
    slug: seed.slug,
    title: seed.title,
    year: seed.year,
    categories: seed.categories,
    thumbnail: { ...seed.cover, alt: `Capa demonstrativa do projeto ${seed.title}` },
    featured: seed.featured ?? false,
    accent: seed.accent,
    description: seed.description,
    sections: buildSections(seed),
    credits: [
      { label: "Disciplinas", value: seed.categories.map(categoryLabel).join(" · ") },
      { label: "Colaboradores", value: "[Adicionar colaboradores]" },
      { label: "Informações", value: "[Cliente, local ou observações — quando houver]" },
    ],
  };
}

export const PROJECTS: Project[] = SEEDS.map(buildProject);

export const FEATURED_PROJECTS: Project[] = PROJECTS.filter((p) => p.featured);
