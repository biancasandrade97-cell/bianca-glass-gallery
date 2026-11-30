/**
 * Fonte única dos projetos. Todo o site (Home, Cases, modal) lê daqui.
 * Para adicionar um case, inclua um novo item em SEEDS — ou escreva um
 * `Project` completo com suas próprias seções. O layout se ajusta sozinho.
 *
 * Dueto é um case real enviado por Bianca; os demais são demonstrativos.
 */
import solar from "@/assets/projects/solar.jpg";
import festival from "@/assets/projects/festival.jpg";
import revista from "@/assets/projects/revista.jpg";
import app from "@/assets/projects/app.jpg";
import editorial from "@/assets/projects/editorial.jpg";
import livraria from "@/assets/projects/livraria.jpg";
import prisma from "@/assets/projects/prisma.jpg";
import site from "@/assets/projects/site.jpg";
import campanha from "@/assets/projects/campanha.jpg";
import mercado from "@/assets/projects/mercado.jpg";
import sketches from "@/assets/process/sketches.jpg";
import swatches from "@/assets/process/swatches.jpg";
import typeSpecimen from "@/assets/process/type.jpg";
import showreelDemo from "@/assets/demo/showreel-demo.mp4.asset.json";
import showreelDemoPoster from "@/assets/demo/showreel-demo-poster.jpg.asset.json";
import seloVinilCover from "@/assets/demo/selo-vinil-cover.gif.asset.json";
import seloVinilPoster from "@/assets/demo/selo-vinil-cover-poster.jpg.asset.json";
import duetoCover from "@/assets/projects/dueto/01-capa.png.asset.json";
import duetoAberturaGif from "@/assets/projects/dueto/dueto-abertura.gif.asset.json";
import duetoLogo from "@/assets/projects/dueto/03-conceito-01.png.asset.json";
import duetoNapkins from "@/assets/projects/dueto/03-conceito-02.png.asset.json";
import duetoSpoons from "@/assets/projects/dueto/03-conceito-03.png.asset.json";
import duetoStudy1 from "@/assets/projects/dueto/04-estudo-01.png.asset.json";
import duetoStudy2 from "@/assets/projects/dueto/04-estudo-02.png.asset.json";
import duetoStudy3 from "@/assets/projects/dueto/04-estudo-03.png.asset.json";
import duetoStudy4 from "@/assets/projects/dueto/04-estudo-04.png.asset.json";
import duetoApplication1 from "@/assets/projects/dueto/05-aplicacao-01.png.asset.json";
import duetoApplication2 from "@/assets/projects/dueto/05-aplicacao-02.png.asset.json";
import duetoApplication3 from "@/assets/projects/dueto/05-aplicacao-03.png.asset.json";
import duetoApplication4 from "@/assets/projects/dueto/05-aplicacao-04.png.asset.json";
import duetoApplication5 from "@/assets/projects/dueto/05-aplicacao-05.png.asset.json";
import duetoApplication6 from "@/assets/projects/dueto/05-aplicacao-06.png.asset.json";
import duetoApplication7 from "@/assets/projects/dueto/05-aplicacao-07.png.asset.json";
import duetoApplication8 from "@/assets/projects/dueto/05-aplicacao-08.png.asset.json";

import { categoryLabel, type CategoryId } from "./categories";
import type { CaseBlock, CaseImage, CaseSection, CaseVideo, Project, SectionKind, Tone } from "./types";

interface Seed {
  slug: string;
  title: string;
  year: number;
  categories: CategoryId[];
  cover: { src: string; width: number; height: number; animated?: boolean; poster?: string };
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
    cover: { src: seloVinilCover.url, width: 512, height: 640, animated: true, poster: seloVinilPoster.url },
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

function duetoImage(asset: { url: string }, width: number, height: number, alt: string): CaseImage {
  return { src: asset.url, width, height, alt, fit: "contain" };
}

const DUETO: Project = {
  id: "dueto",
  slug: "dueto",
  title: "Dueto — Identidade Visual",
  year: 2026,
  categories: ["design-grafico"],
  thumbnail: {
    src: duetoAberturaGif.url,
    width: 640,
    height: 360,
    alt: "Identidade Dueto aplicada em embalagens, uniforme e utensílios em terracota, oliva e linho",
    fit: "contain",
    animated: true,
    poster: duetoCover.url,
  },
  featured: false,
  demo: false,
  accent: "red",
  description: "Identidade visual da Dueto, gelato premium com proteína e zero açúcar, feito para todas as idades. O conceito parte do nome: prazer e cuidado como duas vozes que soam melhor juntas. Desenvolvi o logotipo, a tipografia de apoio, os grafismos e as aplicações da marca.",
  sections: [
    {
      id: "dueto-contexto", kind: "contexto", title: "Contexto",
      blocks: [
        { type: "text", title: "Apresentação", body: "A Dueto é um gelato premium com 11–12 g de proteína a cada 100 g, sem açúcar, aditivos ou corantes. Vai ser vendida em lojas próprias, empórios premium e delivery. O público são adultos de 30 a 60 anos que leem o rótulo antes de provar e compram para a família inteira." },
        { type: "facts", items: [
          { label: "Desafio", value: "Fazer a marca ser desejada pelo sabor, e só depois mostrar tudo o que o gelato tem de bom. Ela não podia parecer produto de academia nem falar de dieta. Também precisava ser bem distinta da Duo Gelatto, uma rede que já existe, e funcionar além do sorvete, em cookies, brownies e outros produtos." },
          { label: "Objetivo", value: "Mostrar que o que é gostoso e o que faz bem cabem no mesmo pote. A marca precisava sustentar o preço premium na prateleira e conversar com todas as idades, da criança à avó." },
        ] },
      ],
    },
    {
      id: "dueto-conceito", kind: "conceito", title: "Conceito",
      blocks: [
        { type: "text", title: "Ideia central", body: "Gostoso e faz bem, na mesma colherada. Um dueto é feito de duas vozes que soam melhor juntas: o prazer e o cuidado, sem que uma cale a outra. A essência da marca é \"Tudo fica melhor junto\"." },
        { type: "text", title: "Estratégia & direção visual", body: "Um visual calmo, minimalista e caloroso, em que o humor da marca fica nas palavras e não no visual. A paleta usa cores de terra e papel: Linho #EDE3D1, Casca #3B2A26, Areia #D8C3A0, Terracota #B5583B e Oliva #6E7448. Terracota e oliva formam o par principal, uma tradução do nome em cor. O logotipo vem acompanhado de uma tipografia sem serifa, legível para informação, rótulo e QR code." },
        { type: "image", size: "full", image: duetoImage(duetoLogo, 3000, 1600, "Logotipo Dueto sobre fundo linho") },
        { type: "image", size: "full", image: duetoImage(duetoNapkins, 1582, 941, "Logotipo e tipografia de apoio aplicados em guardanapos Dueto") },
        { type: "image", size: "full", image: duetoImage(duetoSpoons, 1672, 941, "Logotipo Dueto gravado em colheres") },
      ],
    },
    {
      id: "dueto-processo", kind: "processo", title: "Processo",
      blocks: [
        { type: "text", title: "Exploração & desenvolvimento", body: "O projeto começou com 4 propostas de marca, 2 por designer. Fui a Designer 1 e criei a Proposta 1, com paleta definida no briefing, e a Proposta 2, com paleta livre. Cada proposta testou quatro opções de assinatura junto ao logotipo e foi aplicada em pote, copo e sacola. Depois da escolha do cliente, o logotipo foi refinado e o sistema foi desenvolvido na paleta terracota e oliva, com a assinatura \"É bom e faz bem\"." },
        { type: "pair", images: [
          duetoImage(duetoStudy1, 1254, 1254, "Estudo de embalagens Dueto em cobalto e amarelo"),
          duetoImage(duetoStudy2, 1254, 1254, "Estudo de cartaz com o logotipo Dueto ampliado"),
        ] },
        { type: "image", size: "full", image: duetoImage(duetoStudy3, 1672, 941, "Exploração da identidade Dueto em paleta pastel com vinho") },
        { type: "image", size: "full", image: duetoImage(duetoStudy4, 1672, 941, "Exploração da identidade Dueto com listras e paleta pastel com vinho") },
      ],
    },
    {
      id: "dueto-aplicacoes", kind: "aplicacoes", title: "Aplicações",
      blocks: [
        { type: "image", size: "full", image: duetoImage(duetoApplication1, 1672, 941, "Fachada sofisticada da gelateria Dueto") },
        { type: "image", size: "full", image: duetoImage(duetoApplication2, 1670, 941, "Fachada Dueto com sorvetes saudáveis") },
        { type: "image", size: "full", image: duetoImage(duetoApplication3, 1582, 941, "Embalagens Dueto em terracota e oliva") },
        { type: "image", size: "full", image: duetoImage(duetoApplication4, 1672, 941, "Mockup premium de gelato Dueto") },
        { type: "image", size: "full", image: duetoImage(duetoApplication5, 1672, 941, "Gelato premium Dueto em paleta terrosa") },
        { type: "image", size: "full", image: duetoImage(duetoApplication6, 1671, 941, "Mockup da gelateria Dueto com sorvetes saudáveis") },
        { type: "image", size: "full", image: duetoImage(duetoApplication7, 1672, 941, "Aplicação do logotipo Dueto em camiseta") },
        { type: "image", size: "full", image: duetoImage(duetoApplication8, 1672, 941, "Aplicação da identidade Dueto em avental") },
        { type: "text", body: "Cenas de aplicação geradas e compostas com IA." },
      ],
    },
    {
      id: "dueto-resultado", kind: "resultado", title: "Resultado",
      blocks: [{ type: "text", title: "Conclusão", body: "A marca escolhida foi desenvolvida em sistema: logotipo, tipografia, paleta, grafismos e aplicações em embalagens, uniforme, utensílios e fachada. A Dueto fala de prazer primeiro e de saúde depois, com um visual premium e caloroso, longe do universo fitness." }],
    },
  ],
  credits: [
    { label: "Cliente", value: "Dueto — gelato premium com proteína e sem açúcar" },
    { label: "Atuação", value: "Design de logotipo, tipografia de apoio, grafismos e aplicações" },
    { label: "Responsabilidade", value: "Designer 1. Criou as Propostas 1 e 2 na exploração e desenvolveu o sistema da marca escolhida (logotipo, tipografia de apoio, grafismos e aplicações)." },
  ],
};

export const PROJECTS: Project[] = [
  ...SEEDS.slice(0, 1).map(buildProject),
  DUETO,
  ...SEEDS.slice(1).map(buildProject),
];

export const FEATURED_PROJECTS: Project[] = PROJECTS.filter((p) => p.featured);
