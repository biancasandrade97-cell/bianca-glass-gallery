/**
 * Fonte única dos projetos. Todo o site (Home, Cases, modal) lê daqui.
 * Para adicionar um case, inclua um novo item em SEEDS — ou escreva um
 * `Project` completo com suas próprias seções. O layout se ajusta sozinho.
 *
 * Os cases reais usam textos e peças selecionados para o portfólio.
 * Os SEEDS são demonstrativos.
 */
import { ESPRO } from "./espro";
import { ANDUNO } from "./anduno";
import { MAC_YOX1000 } from "./mac-yox1000";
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
import duetoCapaGif from "@/assets/projects/dueto/dueto-capa.gif";
import duetoCapaPoster from "@/assets/projects/dueto/dueto-capa-poster.webp";
import duetoCapaVideo from "@/assets/projects/dueto/dueto-capa-video.webp";
import duetoCapaVideoPoster from "@/assets/projects/dueto/dueto-capa-video-poster.webp";
import duetoFachadaExterna from "@/assets/projects/dueto/01-fachada-externa.webp";
import duetoFachadaInterna from "@/assets/projects/dueto/02-fachada-interna.webp";
import duetoEmbalagens from "@/assets/projects/dueto/03-embalagens.webp";
import duetoColheres from "@/assets/projects/dueto/04-colheres.webp";
import duetoGuardanapo from "@/assets/projects/dueto/05-guardanapo.webp";
import duetoCamisetaFrente from "@/assets/projects/dueto/06-camiseta-frente.webp";
import duetoCamisetaVerso from "@/assets/projects/dueto/07-camiseta-verso.webp";
import duetoAvental from "@/assets/projects/dueto/08-avental.webp";
import duetoFachada from "@/assets/projects/dueto/09-fachada.webp";
import duetoKitMarca from "@/assets/projects/dueto/10-kit-marca.webp";
import duetoDelivery from "@/assets/projects/dueto/11-embalagens-delivery.webp";
import duetoVitrine from "@/assets/projects/dueto/12-vitrine.webp";
import duetoPotes from "@/assets/projects/dueto/13-potes.webp";

import tofCapa from "@/assets/projects/torresmofest/10-capa.webp";
import tofEntrada from "@/assets/projects/torresmofest/11-entrada.webp";
import tofLogoAnimado from "@/assets/projects/torresmofest/12-logo-animado.mp4";
import tofLogoPoster from "@/assets/projects/torresmofest/12-logo-animado-poster.webp";
import tofAvatares from "@/assets/projects/torresmofest/13-avatares.webp";
import tofMacro from "@/assets/projects/torresmofest/20-macro.webp";
import tofPinca from "@/assets/projects/torresmofest/21-pinca.webp";
import tofLimao from "@/assets/projects/torresmofest/22-limao.webp";
import tofMolho from "@/assets/projects/torresmofest/23-molho.webp";
import tofBebida from "@/assets/projects/torresmofest/24-bebida.webp";
import tofSal from "@/assets/projects/torresmofest/25-sal.webp";
import tofAlecrim from "@/assets/projects/torresmofest/26-alecrim.webp";
import tofFoodTruck from "@/assets/projects/torresmofest/30-food-truck.webp";
import tofCaixa from "@/assets/projects/torresmofest/31-caixa.webp";
import tofBandeja from "@/assets/projects/torresmofest/32-bandeja.webp";
import tofCopo from "@/assets/projects/torresmofest/33-copo.webp";
import tofAvental from "@/assets/projects/torresmofest/34-avental.webp";
import tofEcobag from "@/assets/projects/torresmofest/35-ecobag.webp";
import tofBandeira from "@/assets/projects/torresmofest/36-bandeira.webp";
import tofPlaca from "@/assets/projects/torresmofest/37-placa.webp";
import tofPost1 from "@/assets/projects/torresmofest/40-post-1.webp";
import tofPost2 from "@/assets/projects/torresmofest/40-post-2.webp";
import tofPost3 from "@/assets/projects/torresmofest/40-post-3.webp";
import tofPost4 from "@/assets/projects/torresmofest/40-post-4.webp";
import tofPost5 from "@/assets/projects/torresmofest/40-post-5.webp";
import tofPost6 from "@/assets/projects/torresmofest/40-post-6.webp";
import tofPublico from "@/assets/projects/torresmofest/50-publico.webp";
import tofPortico from "@/assets/projects/torresmofest/51-portico.webp";
import tofPublico2 from "@/assets/projects/torresmofest/52-publico-2.webp";
import tofTeste1 from "@/assets/projects/torresmofest/07-teste-01.webp";
import tofTeste2 from "@/assets/projects/torresmofest/07-teste-02.webp";
import tofTeste3 from "@/assets/projects/torresmofest/07-teste-03.webp";
import tofTeste4 from "@/assets/projects/torresmofest/07-teste-04.webp";
import tofTeste5 from "@/assets/projects/torresmofest/07-teste-05.webp";
import lsCard from "@/assets/projects/la-serenissima/00-card.webp";
import lsHero from "@/assets/projects/la-serenissima/01-hero.webp";
import lsDuasVersoes from "@/assets/projects/la-serenissima/02-duas-versoes.webp";
import lsB4 from "@/assets/projects/la-serenissima/pranchetas/b4-desdobramentos.webp";
import lsP4 from "@/assets/projects/la-serenissima/pranchetas/p4-processo.webp";
import lsP7 from "@/assets/projects/la-serenissima/pranchetas/p7-sobremesa.webp";
import lsP8 from "@/assets/projects/la-serenissima/pranchetas/p8-produto.webp";
import lsP9 from "@/assets/projects/la-serenissima/pranchetas/p9-cafe-pessoas.webp";
import kimCard from "@/assets/projects/kim/00-card.webp";
import kimHero from "@/assets/projects/kim/01-hero.webp";
import kimPaleta from "@/assets/projects/kim/02-paleta.webp";
import kimTipografia from "@/assets/projects/kim/02b-tipografia.webp";
import kimFeed from "@/assets/projects/kim/02c-feed.webp";
import kimRefinamento from "@/assets/projects/kim/11b-refinamento.webp";
import kimBrioche from "@/assets/projects/kim/03-posts-brioche-nobre.webp";
import kimFotoHotdog from "@/assets/projects/kim/04-foto-hotdog.webp";
import kimKimzinho from "@/assets/projects/kim/05-carrossel-kimzinho.webp";
import kimKimzinho2 from "@/assets/projects/kim/06-carrossel-kimzinho-2.webp";
import kimPaoDeForma from "@/assets/projects/kim/07-carrossel-pao-de-forma.webp";
import kimFotoBolo from "@/assets/projects/kim/08-foto-bolo.webp";
import kimDatas from "@/assets/projects/kim/09-posts-datas-e-rotina.webp";
import kimAMesa from "@/assets/projects/kim/10-posts-a-mesa.webp";
import kimProcesso from "@/assets/projects/kim/11-processo-ia.webp";
import kimFotoFinal from "@/assets/projects/kim/12-foto-final.webp";
import kimMotion from "@/assets/projects/kim/13-motion-wrap.mp4";
import kimMotionPoster from "@/assets/projects/kim/13-motion-wrap-poster.webp";

import portfolioCover217513713 from "@/assets/projects/behance/217513713.webp.asset.json";
import portfolioCover217513463 from "@/assets/projects/behance/217513463.webp.asset.json";
import portfolioCover217511947 from "@/assets/projects/behance/217511947.webp.asset.json";
import portfolioCover188566051 from "@/assets/projects/behance/188566051.webp.asset.json";
import portfolioCover188561879 from "@/assets/projects/behance/188561879.webp.asset.json";
import portfolioCover159626721 from "@/assets/projects/behance/159626721.webp.asset.json";
import portfolioCover159622911 from "@/assets/projects/behance/159622911.webp.asset.json";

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
    featured: false,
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
    featured: false,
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
    featured: false,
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
    featured: false,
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
    featured: false,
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

function duetoImage(asset: string | { url: string }, width: number, height: number, alt: string): CaseImage {
  return { src: typeof asset === "string" ? asset : asset.url, width, height, alt, fit: "contain" };
}

const DUETO_MOTION_FILES = import.meta.glob<string>("/src/assets/projects/dueto/motion/*.{mp4,webp}", { eager: true, query: "?url", import: "default" });
const duetoMotionSrc = (name: string) => DUETO_MOTION_FILES["/src/assets/projects/dueto/motion/" + name] ?? "";
const DUETO_MOTION_META = [
  ["video01", "Três texturas de gelato"],
  ["video02", "Textura de gelato rosado"],
  ["video03", "Colher de gelato de chocolate"],
  ["video04", "Gelato amarelo e colher"],
  ["video05", "Textura de gelato vermelho"],
  ["video06", "Colher de gelato claro"],
] as const;
const DUETO_MOTION_SECTIONS: import("./types").CaseSection[] = DUETO_MOTION_META.every(([name]) => duetoMotionSrc(name + ".mp4") && duetoMotionSrc(name + ".webp")) ? [{
  id: "dueto-motion", kind: "extra", title: "Motion",
  blocks: [{
    type: "video-grid", columns: 3,
    videos: DUETO_MOTION_META.map(([name, alt]) => ({
      src: duetoMotionSrc(name + ".mp4"), poster: duetoMotionSrc(name + ".webp"), width: 720, height: 900, alt,
    })),
  }],
}] : [];

const DUETO: Project = {
  id: "dueto",
  slug: "dueto",
  title: "Dueto — Identidade Visual",
  year: 2026,
  categories: ["design-grafico"],
  thumbnail: {
    src: duetoCapaVideo,
    width: 700,
    height: 394,
    alt: "Logotipo Dueto em linho sobre casquinha de gelato de pistache, chocolate e creme em fundo terracota",
    fit: "contain",
    animated: true,
    poster: duetoCapaVideoPoster,
  },
  featured: true,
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
        { type: "text", title: "Estratégia & direção visual", body: "Um visual calmo, minimalista e caloroso, em que o humor da marca fica nas palavras e não no visual. Terracota e oliva formam o par principal, uma tradução do nome em cor." },
        { type: "brand",
          palette: [
            { name: "Linho", hex: "#EDE3D1" },
            { name: "Casca", hex: "#3B2A26" },
            { name: "Areia", hex: "#D8C3A0" },
            { name: "Terracota", hex: "#B5583B" },
            { name: "Oliva", hex: "#6E7448" },
          ],
          fonts: [] },
        { type: "image", size: "full", image: { ...duetoImage(duetoCapaGif, 720, 405, "Identidade Dueto aplicada em guardanapos, camiseta e utensílios em terracota, oliva e linho"), animated: true, poster: duetoCapaPoster } },
        { type: "image", size: "full", image: duetoImage(duetoGuardanapo, 1536, 864, "Logotipo e tipografia de apoio aplicados em guardanapos Dueto") },
        { type: "image", size: "full", image: duetoImage(duetoColheres, 1536, 864, "Logotipo Dueto gravado em colheres") },
      ],
    },
    {
      id: "dueto-processo", kind: "processo", title: "Processo",
      blocks: [
        { type: "text", title: "Exploração & desenvolvimento", body: "O projeto começou com 4 propostas de marca. Criei a Proposta 1, com paleta definida no briefing. Cada proposta testou quatro opções de assinatura junto ao logotipo e foi aplicada em pote, copo e sacola. Depois da escolha do cliente, o logotipo foi refinado e o sistema foi desenvolvido na paleta terracota e oliva, com a assinatura \"É bom e faz bem\"." },
      ],
    },
    {
      id: "dueto-aplicacoes", kind: "aplicacoes", title: "Aplicações",
      blocks: [
        { type: "image", size: "full", image: duetoImage(duetoFachadaExterna, 1304, 673, "Fachada externa da gelateria Dueto em terracota e oliva, com toldo e vitrine de gelatos") },
        { type: "image", size: "full", image: duetoImage(duetoFachadaInterna, 1536, 864, "Interior da Dueto com o logotipo na parede oliva e balcão de gelatos em terracota") },
        { type: "image", size: "full", image: duetoImage(duetoEmbalagens, 1536, 864, "Potes e sacola Dueto em terracota, oliva e linho ao lado de bolas de gelato") },
        { type: "image", size: "full", image: duetoImage(duetoCamisetaFrente, 1536, 864, "Camiseta Dueto em linho com o logotipo no peito") },
        { type: "image", size: "full", image: duetoImage(duetoCamisetaVerso, 1536, 864, "Camiseta Dueto em terracota com o logotipo nas costas") },
        { type: "image", size: "full", image: duetoImage(duetoAvental, 1536, 864, "Avental oliva com o logotipo Dueto") },
        { type: "image", size: "full", image: duetoImage(duetoFachada, 1536, 864, "Fachada da Dueto com toldo listrado, letreiro e mesas na calçada") },
        { type: "image", size: "full", image: duetoImage(duetoKitMarca, 1536, 864, "Kit da marca Dueto com camiseta, avental, potes, guardanapo e colher") },
        { type: "image", size: "full", image: duetoImage(duetoDelivery, 1536, 864, "Embalagens de delivery Dueto: sacola, potes, caixa e talheres de madeira") },
        { type: "image", size: "full", image: duetoImage(duetoVitrine, 1536, 864, "Vitrine da Dueto com o logotipo e a assinatura É bom e faz bem") },
        { type: "image", size: "full", image: duetoImage(duetoPotes, 1536, 864, "Potes Dueto em terracota, oliva e linho com colher de madeira") },
        { type: "text", body: "Cenas de aplicação geradas e compostas com IA." },
      ],
    },
    ...DUETO_MOTION_SECTIONS,
    {
      id: "dueto-resultado", kind: "resultado", title: "Resultado",
      blocks: [{ type: "text", title: "Conclusão", body: "A marca escolhida foi desenvolvida em sistema: logotipo, tipografia, paleta, grafismos e aplicações em embalagens, uniforme, utensílios e fachada. A Dueto fala de prazer primeiro e de saúde depois, com um visual premium e caloroso, longe do universo fitness." }],
    },
  ],
  credits: [
    { label: "Cliente", value: "Dueto — gelato premium com proteína e sem açúcar" },
    { label: "Atuação", value: "Design de logotipo, tipografia de apoio, grafismos e aplicações" },
    { label: "Responsabilidade", value: "Desenvolvimento do sistema da marca escolhida (logotipo, tipografia de apoio, grafismos e aplicações)." },
  ],
};


/* ---------- TorresmoFest ---------- */

/** Foto do pacote FullHD: inteira quando "natural", recortada pela moldura nos pares e grades. */
const TOF_IMG = (src: string, width: number, height: number, alt: string, caption?: string): CaseImage => ({
  src, width, height, alt, ...(caption ? { caption } : {}),
});

const TOF_BOARD = (src: string, width: number, height: number, alt: string, caption?: string): CaseImage => ({
  ...TOF_IMG(src, width, height, alt, caption), fit: "contain",
});

const TOF_TESTE = (src: string, n: number): CaseImage =>
  TOF_BOARD(src, 1122, 1402, `Prancha de teste ${n} da identidade TorresmoFest, com variações de logo, paleta, embalagens e peças do festival`);

const TOF_POST = (src: string, alt: string): CaseImage => TOF_IMG(src, 588, 735, alt);

const TORRESMOFEST: Project = {
  id: "torresmofest",
  slug: "torresmofest",
  title: "TorresmoFest",
  year: 2023,
  categories: ["design-grafico", "branding"],
  thumbnail: TOF_BOARD(tofCapa, 1672, 941, "Logo TorresmoFest sobre fundo escuro, com torresmo pururuca, molho e limão em destaque"),
  hero: TOF_BOARD(tofCapa, 1672, 941, "Abertura do case: logo TorresmoFest — o original festival do torresmo, desde 2019 — sobre uma tábua de torresmo pururuca"),
  featured: true,
  demo: false,
  accent: "sun",
  description: "O festival do torresmo que reúne pessoas. Identidade visual para um festival que celebra o torresmo e a cultura da boa comida, com personalidade, leveza e brasilidade.",
  sections: [
    {
      id: "torresmofest-contexto", kind: "contexto", title: "Contexto",
      blocks: [
        { type: "facts", items: [
          { label: "Cliente", value: "TorresmoFest — O original festival do torresmo, desde 2019" },
          { label: "Agência", value: "V4 Company" },
          { label: "Meu papel", value: "Designer principal" },
          { label: "Entregas", value: "Identidade visual, símbolo, sistema gráfico, aplicações, social media" },
        ] },
        { type: "text", title: "Um festival que nasceu da mesa de bar", body: "Desde 2019, o TorresmoFest leva o torresmo, um clássico da comida de boteco brasileira, para o centro de um festival com música, chope e muita gente reunida." },
        { type: "video", video: { src: tofLogoAnimado, poster: tofLogoPoster, width: 1280, height: 720, loop: true, alt: "Animação do logo TorresmoFest: o O em espiral se desenha e vira a cauda do porco, seguido da assinatura O original festival do torresmo, desde 2019", caption: "Logo animado" } },
        { type: "image", size: "natural", image: TOF_IMG(tofEntrada, 1600, 900, "Entrada do TorresmoFest à noite, com pórtico da marca e público chegando ao festival") },
        { type: "facts", items: [
          { label: "Desafio", value: "Dar ao festival uma marca à altura dessa energia. A identidade precisava funcionar em todos os pontos de contato — do food truck ao feed — e ser reconhecível de longe, em meio à movimentação do evento." },
          { label: "Objetivo", value: "Criar uma marca contemporânea, festiva e cheia de sabor, que transformasse a tradição do torresmo em experiência e desse consistência à comunicação do festival." },
        ] },
      ],
    },
    {
      id: "torresmofest-conceito", kind: "conceito", title: "Conceito",
      blocks: [
        { type: "text", title: "O \"O\" que vira rabinho de porco", body: "A ideia central nasce do próprio nome. A letra \"O\" de TorresMO ganha vida e vira a cauda enrolada do porco: um gesto simples que conecta o nome ao universo da marca e dá ao logo um movimento festivo, quase de brinde." },
        { type: "text", body: "O lettering desenhado à mão, com traço rústico, traz o calor do boteco e da comida feita na hora. O laranja intenso lembra o torresmo pururuca e a fritura no ponto; o preto dá contraste e presença à noite, quando o festival acontece." },
        { type: "image", size: "natural", image: TOF_IMG(tofAvatares, 1600, 900, "Três avatares do TorresmoFest para redes sociais: porco com o O em espiral e duas versões da sigla TOf", "Avatares para redes sociais") },
      ],
    },
    {
      id: "torresmofest-processo", kind: "processo", title: "Processo",
      blocks: [
        { type: "text", title: "Do símbolo ao sistema", body: "Com o símbolo definido, a marca virou um sistema visual completo, pensado para ser aplicado com rapidez em dezenas de peças." },
        { type: "brand",
          palette: [
            { name: "Laranja", hex: "#FF5A00" },
            { name: "Preto", hex: "#1A1A1A" },
            { name: "Creme", hex: "#FFF2E4" },
            { name: "Marrom", hex: "#8B4F2E" },
          ],
          fonts: [
            { name: "Hansief Rough", role: "Títulos e destaques", sample: "O festival do torresmo que reúne pessoas" },
            { name: "Acumin", role: "Textos, apoios e aplicações", styles: "Regular · Bold", sample: "Torresmo pururuca, chope gelado e boa música." },
          ] },
        { type: "facts", items: [
          { label: "01 · Símbolo e lettering", value: "O \"O\" em espiral foi refinado até funcionar sozinho, como ícone, e dentro do logo." },
          { label: "02 · Elementos de apoio", value: "Swooshes, raios de \"brilho\" e o porco em silhueta dão ritmo às peças e conectam todas as aplicações." },
        ] },
        { type: "text", title: "Sabor em destaque", body: "O produto é sempre o protagonista: o torresmo em diferentes ângulos, texturas e combinações que despertam o apetite." },
        { type: "image", size: "natural", image: TOF_IMG(tofMacro, 1600, 900, "Close de torresmo pururuca em uma cumbuca de madeira, com a crosta estalando") },
        { type: "gallery", images: [
          TOF_IMG(tofPinca, 1200, 675, "Pinça servindo um pedaço de torresmo"),
          TOF_IMG(tofLimao, 1200, 675, "Limão espremido sobre torresmo"),
          TOF_IMG(tofMolho, 1200, 675, "Torresmo mergulhado em molho"),
          TOF_IMG(tofBebida, 1200, 675, "Torresmo acompanhado de chope gelado"),
          TOF_IMG(tofSal, 1200, 675, "Flor de sal caindo sobre torresmo"),
          TOF_IMG(tofAlecrim, 1200, 675, "Torresmo finalizado com alecrim"),
        ] },
      ],
    },
    {
      id: "torresmofest-aplicacoes", kind: "aplicacoes", title: "Aplicações",
      blocks: [
        { type: "text", title: "A marca em todos os pontos de contato", body: "A marca ganha vida em diferentes pontos de contato, criando uma experiência completa, consistente e memorável. Do food truck ao copo de chope, cada peça foi pensada para chamar atenção no meio do festival e virar foto." },
        { type: "image", size: "natural", image: TOF_IMG(tofFoodTruck, 1600, 900, "Food truck preto do TorresmoFest com logo vertical e swooshes laranja", "Food truck") },
        { type: "pair", images: [
          TOF_IMG(tofCaixa, 1200, 675, "Caixa para viagem com o logo TorresmoFest", "Embalagem para viagem"),
          TOF_IMG(tofBandeja, 1200, 675, "Bandeja de serviço com o padrão gráfico do festival", "Bandeja de serviço"),
        ] },
        { type: "pair", images: [
          TOF_IMG(tofCopo, 1200, 675, "Copo de chope com o símbolo do O em espiral", "Copo de chope"),
          TOF_IMG(tofAvental, 1200, 675, "Avental da equipe com o logo vertical", "Uniforme da equipe"),
        ] },
        { type: "pair", images: [
          TOF_IMG(tofEcobag, 1200, 675, "Ecobag creme com o logo TorresmoFest", "Ecobag"),
          TOF_IMG(tofBandeira, 1200, 675, "Wind banner do TorresmoFest no festival", "Wind banner"),
        ] },
        { type: "image", size: "natural", image: TOF_IMG(tofPlaca, 1600, 900, "Placa de sinalização com o logo e os elementos de apoio", "Sinalização") },
        { type: "text", title: "Social media", body: "Uma linguagem digital que dá água na boca, engaja o público e amplia a experiência do festival. Títulos grandes na Hansief Rough, fotos de produto em close e chamadas bem-humoradas aproximam a marca do público antes, durante e depois do evento." },
        { type: "social", images: [
          TOF_POST(tofPost1, "Post 3 sinais de que tá na hora de voltar pro TorresmoFest"),
          TOF_POST(tofPost2, "Post combinação perfeita: chopp e torresmo"),
          TOF_POST(tofPost3, "Post Bem-vindo, Outubro, com a agenda do mês"),
          TOF_POST(tofPost4, "Post Lendas do Rock com a atração musical do festival"),
          TOF_POST(tofPost5, "Post de brinde com chope e torresmo"),
          TOF_POST(tofPost6, "Post bem-humorado: não é fome, é vontade de torresmo"),
        ] },
      ],
    },
    {
      id: "torresmofest-resultado", kind: "resultado", title: "Resultado",
      blocks: [
        { type: "text", title: "Mais que um festival, uma experiência de marca", body: "O TorresmoFest ganhou uma identidade própria, reconhecível do food truck ao feed. O sistema visual deu à equipe agilidade para produzir peças com consistência e transformou o festival em uma celebração da boa comida, do encontro entre pessoas e da cultura do torresmo." },
        { type: "image", size: "natural", image: TOF_IMG(tofPublico, 1600, 900, "Público reunido no TorresmoFest à noite, entre luzes e tendas", "O festival como ponto de encontro: comida, música e gente") },
        { type: "pair", images: [
          TOF_IMG(tofPortico, 1200, 675, "Pórtico de entrada do festival com a marca TorresmoFest"),
          TOF_IMG(tofPublico2, 1200, 675, "Pessoas aproveitando o festival TorresmoFest"),
        ] },
      ],
    },
  ],
  credits: [
    { label: "Design principal", value: "Bianca Andrade" },
    { label: "Direção de arte / criação", value: "Bianca Andrade" },
    { label: "Social media e conteúdo", value: "Bianca Andrade" },
    { label: "Agência", value: "V4 Company" },
    { label: "Cliente", value: "TorresmoFest" },
    { label: "Fotografia", value: "Fotos reais de live marketing e mockups de produto" },
    { label: "Ano", value: "2023" },
  ],
  appendix: [
    {
      id: "torresmofest-aplicacoes-teste", kind: "extra", title: "Aplicações teste solicitadas pelo cliente",
      blocks: [
        { type: "text", body: "Pranchas de teste pedidas pelo cliente para ver a identidade em outros contextos: fundos claros e escuros, novas combinações de paleta e tipografia, embalagens, uniformes e peças digitais." },
        { type: "boards", images: [
          TOF_TESTE(tofTeste1, 1),
          TOF_TESTE(tofTeste2, 2),
          TOF_TESTE(tofTeste3, 3),
          TOF_TESTE(tofTeste4, 4),
          TOF_TESTE(tofTeste5, 5),
        ] },
      ],
    },
  ],
  cta: { title: "Gostou deste projeto? Vamos conversar sobre a sua marca.", label: "Fale comigo", href: "/contato" },
};

/* ---------- La Serenissima ---------- */

const LS_IMG = (
  src: string,
  width: number,
  height: number,
  alt: string,
  caption?: string,
): CaseImage => ({ src, width, height, alt, fit: "contain", ...(caption ? { caption } : {}) });

const LS_CURATED_FILES = import.meta.glob<string>("/src/assets/projects/la-serenissima/curadoria/*.webp", { eager: true, query: "?url", import: "default" });
const LS_CURATED_META = {
  "01-hero": [3543, 2431, "Key visual Irresistível como sempre, agora de cara nova, com as duas embalagens"],
  "02-kv-tradicional": [3543, 3292, "Key visual Doce de Leite Tradicional 400g"],
  "03-kv-zero": [3543, 2431, "Key visual Doce de Leite Zero Lactose 250g"],
  "foto-003": [2882, 3840, "Embalagem Tradicional apoiada sobre a mão, com luz lateral"],
  "foto-004": [2754, 3840, "Embalagem Zero Lactose sobre a mão"],
  "foto-005": [3189, 3840, "Mãos segurando embalagens e colheres em composição publicitária"],
  "foto-007": [2882, 3840, "Mão segurando pote aberto e colher de doce de leite"],
  "foto-010": [2882, 3840, "Duas embalagens de doce de leite em mesa com alimentos"],
  "foto-012": [2882, 3840, "Colher de doce de leite em close com embalagem aberta"],
  "foto-015": [2882, 3840, "Detalhe da textura e cremosidade do doce de leite"],
  "foto-019": [2882, 3840, "Duas mãos com colheres de doce de leite"],
  "12-angulos": [2867, 3840, "Estudo de nove enquadramentos de produto"],
  "13-storyboard": [2867, 3840, "Storyboard generativo de consumo, produto e textura"],
  "14-influenciadores": [1890, 1063, "Mockup do kit de lançamento para influenciadores"],
  "15-pdv": [1890, 1063, "Mockups de materiais de ponto de venda e gôndola"],
} as const;
const LS_CURATED_READY = Object.keys(LS_CURATED_META).every(name => Boolean(LS_CURATED_FILES["/src/assets/projects/la-serenissima/curadoria/" + name + ".webp"]));
const lsCurated = (name: keyof typeof LS_CURATED_META): CaseImage => {
  const [width, height, alt] = LS_CURATED_META[name];
  return LS_IMG(LS_CURATED_FILES["/src/assets/projects/la-serenissima/curadoria/" + name + ".webp"] ?? "", width, height, alt);
};
const LS_CURATED_SECTIONS: import("./types").CaseSection[] = [
  { id: "la-serenissima-campanha", kind: "aplicacoes", title: "Campanha", blocks: [
    { type: "boards", frame: "square", images: [{ ...lsCurated("02-kv-tradicional"), fit: "cover", position: "center" }, { ...lsCurated("03-kv-zero"), fit: "cover", position: "center" }] },
  ] },
  { id: "la-serenissima-shooting", kind: "conceito", title: "Shooting com IA", blocks: [
    { type: "boards", columns: 3, images: [lsCurated("foto-003"), lsCurated("foto-005"), lsCurated("foto-004")] },
    { type: "boards", images: [lsCurated("foto-010"), lsCurated("foto-012")] },
    { type: "boards", columns: 3, images: [lsCurated("foto-007"), lsCurated("foto-015"), lsCurated("foto-019")] },
  ] },
  { id: "la-serenissima-processo", kind: "processo", title: "Da arte final ao shooting", blocks: [
    { type: "boards", images: [lsCurated("12-angulos"), lsCurated("13-storyboard")] },
  ] },
  { id: "la-serenissima-aplicacoes", kind: "aplicacoes", title: "Desdobramentos", blocks: [
    { type: "image", size: "natural", image: lsCurated("14-influenciadores") },
    { type: "image", size: "natural", image: lsCurated("15-pdv") },
  ] },
];

const LS_CLOSING_FILES = import.meta.glob<string>("/src/assets/projects/la-serenissima/fechamento.{mp4,webp}", { eager: true, query: "?url", import: "default" });
const lsClosingVideo = LS_CLOSING_FILES["/src/assets/projects/la-serenissima/fechamento.mp4"];
const lsClosingPoster = LS_CLOSING_FILES["/src/assets/projects/la-serenissima/fechamento.webp"];
const LS_CLOSING_SECTIONS: import("./types").CaseSection[] = lsClosingVideo && lsClosingPoster ? [{
  id: "la-serenissima-fechamento", kind: "extra", title: "Motion",
  blocks: [{ type: "video", video: { src: lsClosingVideo, poster: lsClosingPoster, width: 704, height: 396, alt: "Textura cremosa do doce de leite em movimento", loop: true } }],
}] : [];

const LA_SERENISSIMA: Project = {
  id: "la-serenissima",
  slug: "la-serenissima",
  title: "La Serenissima — Doce de Leite",
  year: 2026,
  categories: ["design-digital", "branding"],
  thumbnail: LS_IMG(lsCard, 1600, 900, "Logo La Serenissima sobre fundo creme"),
  hero: LS_CURATED_READY ? lsCurated("01-hero") : LS_IMG(lsHero, 1800, 1125, "Abertura do case: pote de doce de leite visto de cima formando o O da palavra doce, com fio de calda sobre fundo vermelho"),
  featured: true,
  demo: false,
  accent: "red",
  description: "Para o lançamento da nova embalagem do doce de leite La Serenissima no Brasil, desenvolvi, junto à agência MWiter, a direção de arte e o shooting da campanha utilizando inteligência artificial generativa.\n\nPartindo apenas dos arquivos das embalagens, construí um universo fotográfico com foco em appetite appeal, explorando texturas, iluminação e momentos de consumo.\n\nDa criação dos storyboards à pós-produção, a IA possibilitou desenvolver um banco de imagens publicitárias com consistência visual e fidelidade ao produto, aplicado aos Key Visuals, materiais digitais, kits de influenciadores e ponto de venda.",
  sections: [...(LS_CURATED_READY ? LS_CURATED_SECTIONS : [
    { id: "la-serenissima-campanha", kind: "aplicacoes", title: "Campanha", blocks: [
      { type: "image", size: "natural", image: LS_IMG(lsB4, 1400, 1750, "Key visuals, kit de influenciadores e materiais de ponto de venda") },
    ] },
    { id: "la-serenissima-shooting", kind: "conceito", title: "Shooting com IA", blocks: [
      { type: "image", size: "natural", image: LS_IMG(lsDuasVersoes, 1400, 1738, "Embalagens Tradicional 400g e Zero Lactose 250g em cena") },
      { type: "boards", images: [
        LS_IMG(lsP7, 900, 1918, "Fotografia de sobremesas, sorvete, bolo e panqueca"),
        LS_IMG(lsP9, 900, 1956, "Cenas de café da manhã e degustação"),
      ] },
      { type: "image", size: "natural", image: LS_IMG(lsP8, 900, 1927, "Fotografia publicitária das embalagens e momentos de consumo") },
    ] },
    { id: "la-serenissima-processo", kind: "processo", title: "Da arte final ao shooting", blocks: [
      { type: "image", size: "natural", image: LS_IMG(lsP4, 900, 1125, "Arte da embalagem, geração base e aplicação do rótulo") },
    ] },
  ]), ...LS_CLOSING_SECTIONS],
  credits: [
    { label: "Direção de arte", value: "Bianca Andrade" },
    { label: "Geração das imagens com IA", value: "Bianca Andrade" },
    { label: "Agência", value: "MWiter" },
    { label: "Cliente", value: "La Serenissima" },
    { label: "Ano", value: "2026" },
  ],
  cta: { title: "Quer lançar um produto antes de ele existir na prateleira?", label: "Fale comigo", href: "/contato" },
};



/* ---------- Kim ---------- */

const KIM_IMG = (src: string, alt: string, caption?: string, width = 1920, height = 1080): CaseImage => ({
  src, width, height, alt, fit: "contain", ...(caption ? { caption } : {}),
});

// Optional gallery: show only once all original assets have been uploaded.
const KIM_MOSAICO_FILES = import.meta.glob<string>("/src/assets/projects/kim/mosaico/*.webp", { eager: true, query: "?url", import: "default" });
const KIM_MOSAICO_META = [
  [1800, 2400, "Pão Kim Nobre sobre bancada com azulejos azuis"],
  [1728, 2304, "Embalagem de Pão Sovado Kim à mesa"],
  [1728, 2304, "Linha de minibolos Kimzinho em cenário de cozinha"],
  [1728, 2304, "Pão Nobre e torradas em mesa de café"],
  [1744, 2400, "Mesa de café com pães Kim e luz aconchegante"],
  [1728, 2304, "Mãos abrindo a embalagem do Pão Sovado Kim"],
  [1782, 2400, "Detalhe da textura do bolo mesclado"],
  [1773, 2400, "Mão tocando uma fatia de bolo mesclado"],
  [1775, 2400, "Close da embalagem do Pão Nobre Original"],
  [1728, 2304, "Hambúrguer com pão Brioche Nobre em prato amarelo"],
] as const;
const KIM_MOSAICO = KIM_MOSAICO_META.flatMap(([width, height, alt], i) => {
  const src = KIM_MOSAICO_FILES[`/src/assets/projects/kim/mosaico/${String(i + 1).padStart(2, "0")}.webp`];
  return src ? [{ src, width, height, alt, fit: "contain" as const }] : [];
});
const KIM_MOSAICO_BLOCKS: import("./types").CaseBlock[] = KIM_MOSAICO.length === 10 ? [
  { type: "text", title: "Galeria de imagens", body: "Explorações de fotografia generativa: ambientações de produto, cenas de consumo e detalhes de textura." },
  { type: "boards", columns: 3, images: [KIM_MOSAICO[0]!, KIM_MOSAICO[1]!, KIM_MOSAICO[2]!] },
  { type: "boards", columns: 4, images: [KIM_MOSAICO[3]!, KIM_MOSAICO[4]!, KIM_MOSAICO[5]!, KIM_MOSAICO[8]!] },
  { type: "boards", columns: 3, images: [KIM_MOSAICO[6]!, KIM_MOSAICO[7]!, KIM_MOSAICO[9]!] },
] : [];

const KIM: Project = {
  id: "kim",
  slug: "kim",
  title: "Kim — Social Media",
  year: 2026,
  categories: ["branding", "design-digital"],
  thumbnail: KIM_IMG(kimCard, "Logo Kim em amarelo com contorno vermelho e branco sobre fundo vermelho em degradê", undefined, 1382, 746),
  hero: KIM_IMG(kimHero, "Abertura do case: hambúrguer no Brioche Nobre com as camadas suspensas no ar, barbecue escorrendo e fundo marrom"),
  featured: true,
  demo: false,
  accent: "red",
  description: "Pauta mensal de social media para a Kim, marca de pães, bolos e lanches. Apliquei direção de arte em todo o feed e gerei com IA todas as imagens dos posts, a partir das embalagens oficiais, com foco em appetite appeal.",
  sections: [
    {
      id: "kim-contexto", kind: "contexto", title: "Contexto",
      blocks: [
        { type: "facts", items: [
          { label: "Cliente", value: "Kim — pães, bolos e lanches" },
          { label: "Meu papel", value: "Direção de arte e geração das imagens com IA" },
          { label: "Entregas", value: "12 posts de feed: estáticos, carrosséis e motion" },
          { label: "Produtos", value: "Brioche Nobre, Pão de Forma Nobre, Pão para Hot-dog, Bisnaguinha, Minibolos Kimzinho, Bolo Mesclado e Wrap Pra Já" },
        ] },
        { type: "text", title: "Dá água na boca.", body: "12 posts de pães, bolos e lanches em que a comida é a estrela: textura, brilho e calda escorrendo, tudo gerado com IA a partir das embalagens oficiais. Em vez de produzir uma sessão de fotos para cada post, a direção de arte de cada cena foi construída sobre a embalagem aprovada." },
        { type: "text", title: "Um feed, 12 vontades", body: "Posts estáticos, carrosséis e um vídeo curto distribuídos ao longo do mês. Cada produto ganhou a cor da sua embalagem, e o feed fecha como uma mesa farta e colorida." },
        { type: "image", size: "natural", image: KIM_IMG(kimFeed, "Os 12 posts do mês lado a lado: bolo mesclado, motion do wrap, carrossel do Pão de Forma, hot-dog, lista de compras, café, Bisnaguinha, Kimzinho, Dia do Cliente e três posts do Brioche Nobre", "O feed do mês: 8 estáticos, 2 carrosséis, 1 motion e 1 data comemorativa") },
      ],
    },
    {
      id: "kim-conceito", kind: "conceito", title: "Conceito",
      blocks: [
        { type: "text", title: "A comida é a estrela", body: "A direção de arte partiu do appetite appeal: textura, brilho, queijo derretendo e calda escorrendo em primeiro plano, com a embalagem sempre legível na cena. A paleta saiu das próprias embalagens, e a Baloo, arredondada como o logo da Kim, assina os títulos e o lettering dos posts." },
        { type: "image", size: "natural", image: KIM_IMG(kimPaleta, "Paleta do case em oito cores tiradas das embalagens Kim: amarelo, vermelho, azul, laranja, marrom, caramelo, roxo e creme, com os códigos hexadecimais", "Oito cores tiradas das embalagens", 1600, 900) },
        { type: "image", size: "natural", image: KIM_IMG(kimTipografia, "Tipografia do case: Baloo no título Dá água na boca sobre vermelho e Lexend em texto de apoio sobre marrom", "Baloo nos títulos, Lexend no apoio", 1600, 900) },
        { type: "text", title: "Sabor em cada camada", body: "Pão de Hambúrguer Brioche Nobre. Uma sequência para o mesmo pão: o clássico montado, as camadas suspensas no ar e uma combinação nova com frango." },
        { type: "image", size: "natural", image: KIM_IMG(kimBrioche, "Três posts do Brioche Nobre sobre fundo marrom: hambúrguer clássico, camadas suspensas e lanche de frango", "Brioche Nobre: clássico, camadas suspensas e nova combinação") },
      ],
    },
    {
      id: "kim-processo", kind: "processo", title: "Processo",
      blocks: [
        { type: "text", title: "Da embalagem à cena", body: "A embalagem oficial entra como referência e a IA constrói a cena da pauta: ângulo, ingredientes, cenário e luz, com o rótulo sempre legível. A tipografia entra por último, já no layout do post." },
        { type: "facts", items: [
          { label: "01 · Embalagem oficial", value: "O mockup aprovado como única referência de cor, rótulo e proporção." },
          { label: "02 · Cena com IA", value: "Geração das cenas a partir da descrição de cada post da pauta." },
          { label: "03 · Post final", value: "Tipografia, composição e cor aplicadas no layout." },
          { label: "Ferramentas", value: "Magnific · Freepik · Adobe Firefly · Photoshop" },
        ] },
        { type: "image", size: "natural", image: KIM_IMG(kimProcesso, "Sequência do processo: embalagem do Brioche Nobre, cena do hambúrguer gerada com IA e post final", "1 · embalagem  →  2 · gerada com IA  →  3 · post final") },
        { type: "text", title: "Gerar é só o começo", body: "Cada cena passou por variações de ângulo, correção do rótulo e ajustes de cor até ficar fiel à embalagem e conversar com o resto do feed." },
        { type: "image", size: "natural", image: KIM_IMG(kimRefinamento, "Três versões da cena do bolo mesclado: primeira geração com o rótulo distorcido, rótulo corrigido e post final com louça e toalha nas cores da marca", "Rótulo distorcido  →  rótulo fiel  →  cores da marca") },
      ],
    },
    {
      id: "kim-aplicacoes", kind: "aplicacoes", title: "Aplicações",
      blocks: [
        { type: "text", title: "Cinco sabores. Qual é o seu?", body: "Carrossel dos Minibolos Kimzinho. Cada sabor ganhou um fundo de papel recortado na cor da embalagem, puxando o lado lúdico do personagem. A capa convida a escolher o favorito." },
        { type: "image", size: "natural", image: KIM_IMG(kimKimzinho, "Carrossel dos Minibolos Kimzinho: capa com o personagem e embalagens sobre fundos de papel recortado", "Capa, baunilha e chocolate, baunilha e morango") },
        { type: "image", size: "natural", image: KIM_IMG(kimKimzinho2, "Mais três cards do carrossel Kimzinho: baunilha, chocolate e baunilha, e chocolate", "Baunilha, chocolate e baunilha, chocolate") },
        { type: "text", title: "Um pão, três momentos", body: "Carrossel do Pão de Forma Nobre. Mesma mesa, mesma luz e mesmo ângulo de cima, trocando só o preparo: café da manhã, lanche da tarde e minipizza à noite. Manter a consistência entre cenas geradas é o que faz a sequência funcionar." },
        { type: "image", size: "natural", image: KIM_IMG(kimPaoDeForma, "Carrossel do Pão de Forma Nobre em quatro cards: capa, café da manhã, lanche da tarde e minipizza à noite", "Capa, café da manhã, lanche da tarde e noite") },
        { type: "text", title: "Kim no dia a dia", body: "Datas e rotina. O Dia do Cliente, a lancheira da escola e a lista do supermercado: momentos comuns em que o produto aparece de um jeito natural, sempre identificável." },
        { type: "image", size: "natural", image: KIM_IMG(kimDatas, "Posts de Dia do Cliente, Bisnaguinha no lanche da escola e lista de compras com Pão Kim", "Dia do Cliente · 15/09, lanche da escola e Tem Kim na lista?") },
        { type: "text", title: "Feito para dividir", body: "À mesa. O café com Pão Nobre, a noite do hot-dog montado à mão e a disputa pela última fatia de bolo." },
        { type: "image", size: "natural", image: KIM_IMG(kimFotoHotdog, "Mãos montando hot-dogs com queijo, milho e batata palha, imagem gerada com IA", "Noite do hot-dog, cena gerada com IA") },
        { type: "image", size: "natural", image: KIM_IMG(kimAMesa, "Posts do café com Pão Nobre, noite do hot-dog e bolo mesclado", "Começo do dia, noite do hot-dog e o último pedaço") },
        { type: "image", size: "natural", image: KIM_IMG(kimFotoBolo, "Mão pegando a última fatia de bolo mesclado no prato, com pedaços de coco e chocolate", "Quem fica com o último pedaço?") },
        { type: "text", title: "Abriu. Recheou. Dobrou. Aproveitou.", body: "Motion · Wrap Pra Já Tradicional. Vídeo curto vertical: a mão recheia, dobra e, numa transição simples, o wrap aparece pronto. O texto na tela segue o ritmo de cada gesto." },
        { type: "video", video: { src: kimMotion, poster: kimMotionPoster, width: 1920, height: 1080, loop: true, alt: "Vídeo curto vertical: uma mão recheia e dobra o Wrap Pra Já, que aparece pronto no final", caption: "Vídeo 9:16 para Reels" } },
      ],
    },
    {
      id: "kim-resultado", kind: "resultado", title: "Resultado",
      blocks: [
        { type: "text", title: "Um feed inteiro sem estúdio", body: "Todas as cenas do mês saíram das embalagens oficiais, sem produção fotográfica. A direção de arte manteve o produto como protagonista e deu ao feed uma linguagem consistente de um post para o outro." },
        { type: "facts", items: [
          { label: "12", value: "posts no mês" },
          { label: "7", value: "produtos da marca em cena" },
          { label: "0", value: "sessões de fotos" },
        ] },
        { type: "image", size: "natural", image: KIM_IMG(kimFotoFinal, "Close do hambúrguer com bacon, queijo e alface suspensos no ar, gerado com IA", "Sabor em cada camada") },
        ...KIM_MOSAICO_BLOCKS,
      ],
    },
  ],
  credits: [
    { label: "Direção de arte", value: "Bianca Andrade" },
    { label: "Geração das imagens com IA", value: "Bianca Andrade" },
    { label: "Cliente", value: "Kim" },
    { label: "Ano", value: "2026" },
  ],
  cta: { title: "Ficou com vontade? Bora criar o próximo post que dá água na boca.", label: "Fale comigo", href: "/contato" },
};

const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: "feira-no-click",
    slug: "feira-no-click",
    title: "Feira no Click",
    categories: ["design-grafico"],
    thumbnail: { src: portfolioCover159626721.url, width: 404, height: 316, alt: "Símbolo branco de fruta e cursor sobre fotografia de cultivo", fit: "contain" },
    featured: false,
    demo: false,
    accent: "sun",
    description: "O projeto conecta feira e compra digital. Na capa, o símbolo combina uma fatia de fruta com um cursor sobre uma fotografia de cultivo.",
    sections: [],
    credits: [],
  },
  {
    id: "claro-festival-do-japao",
    slug: "claro-festival-do-japao",
    title: "Claro — Estande no Festival do Japão",
    categories: ["branding"],
    thumbnail: { src: portfolioCover217511947.url, width: 404, height: 316, alt: "Personagens de Assassin’s Creed Shadows em frente a um torii com assinatura da Claro", fit: "contain" },
    featured: false,
    demo: false,
    accent: "sun",
    description: "Projeto visual para o estande da Claro no Festival do Japão. A capa reúne os personagens de Assassin’s Creed Shadows e um torii em uma composição vermelha de alto contraste.",
    sections: [],
    credits: [],
  },
  {
    id: "claro-gpsp",
    slug: "claro-gpsp",
    title: "Claro — Ativação no GP de São Paulo",
    categories: ["branding"],
    thumbnail: { src: portfolioCover217513713.url, width: 404, height: 316, alt: "Pilotos e carro da Oracle Red Bull Racing sobre fundo vermelho com assinatura da Claro", fit: "contain" },
    featured: false,
    demo: false,
    accent: "sun",
    description: "Direção de arte para uma ativação da Claro no contexto do GP de São Paulo. A peça reúne pilotos e carro da Oracle Red Bull Racing, com linhas de luz que sugerem velocidade.",
    sections: [],
    credits: [],
  },
  {
    id: "clarotv-senna",
    slug: "clarotv-senna",
    title: "Claro tv+ — Painel Senna",
    categories: ["branding"],
    thumbnail: { src: portfolioCover217513463.url, width: 404, height: 316, alt: "Painel da série Senna com piloto, carro de corrida e marcas Netflix e Claro", fit: "contain" },
    featured: false,
    demo: false,
    accent: "sun",
    description: "Painel para uma ativação da Claro tv+ com a série Senna, da Netflix. O retrato junto ao carro e à pista situa a campanha no universo do automobilismo.",
    sections: [],
    credits: [],
  },
  {
    id: "kitano",
    slug: "kitano",
    title: "Kitano — Reserva e Churrasquear",
    categories: ["branding"],
    thumbnail: { src: portfolioCover188566051.url, width: 404, height: 316, alt: "Cozinheiro em uma cozinha com produtos Kitano Reserva e assinatura da campanha", fit: "contain" },
    featured: false,
    demo: false,
    accent: "sun",
    description: "Duas campanhas da Kitano em ocasiões diferentes. Reserva acompanha o preparo na cozinha. Churrasquear leva os temperos para o churrasco ao ar livre.",
    sections: [
      {
        id: "kitano-reserva",
        kind: "contexto",
        title: "Kitano Reserva",
        blocks: [{ type: "text", body: "A campanha apresenta a linha Reserva no contexto do preparo da receita. A cozinha, os ingredientes e a presença do cozinheiro aproximam o produto da rotina de quem cozinha." }],
      },
      {
        id: "kitano-churrasquear",
        kind: "aplicacoes",
        title: "Kitano Churrasquear",
        blocks: [
          { type: "text", body: "A criação leva a linha Churrasquear a um churrasco ao ar livre. O tempero aparece em primeiro plano, com o encontro à mesa como contexto." },
          { type: "image", size: "natural", image: { src: portfolioCover188561879.url, width: 404, height: 316, alt: "Cozinheiro de avental apresenta um produto Kitano Churrasquear ao ar livre", fit: "contain" } },
        ],
      },
    ],
    credits: [],
  },
  {
    id: "rio-vermelho-manual-de-marca",
    slug: "rio-vermelho-manual-de-marca",
    title: "Rio Vermelho — Manual de Marca",
    categories: ["design-grafico"],
    thumbnail: { src: portfolioCover159622911.url, width: 404, height: 316, alt: "Aplicações da marca Rio Vermelho em cartões vermelhos e brancos", fit: "contain" },
    featured: false,
    demo: false,
    accent: "sun",
    description: "Manual de marca da Rio Vermelho. A capa alterna aplicações em vermelho e branco para mostrar o contraste e a leitura do símbolo em fundos diferentes.",
    sections: [],
    credits: [],
  },
];

const DASA_FILES = import.meta.glob<string>("/src/assets/projects/dasa/*.{webp,mp4}", { eager: true, query: "?url", import: "default" });
const dasaSrc = (name: string) => DASA_FILES["/src/assets/projects/dasa/" + name] ?? "";
const dasaBoard = (name: string, alt: string): CaseImage => ({ src: dasaSrc(name), width: 1920, height: 1080, alt, fit: "contain" });
const DASA_GROUPS = [
  ["1-v2.webp", "1-v4.webp", "1-v6.webp", "1-v8.webp"],
  ["2-v2.webp", "2-v4.webp", "2-v6.webp", "2-v8.webp"],
  ["3-v1.webp", "3-v3.webp", "3-v5.webp", "3-v7.webp"],
  ["4-v2.webp", "4-v3.webp", "4-v4.webp", "4-v5.webp", "4-v6.webp", "4-v7.webp", "4-v8.webp"],
];
const DASA_READY = ["00-capa.webp", "00-poster.webp", "00-motion.mp4", ...DASA_GROUPS.flat()].every(name => Boolean(dasaSrc(name)));
const DASA_MOTION_FILES = import.meta.glob<string>("/src/assets/projects/dasa/motion/*.{webp,mp4}", { eager: true, query: "?url", import: "default" });
const dasaMotionSrc = (name: string) => DASA_MOTION_FILES["/src/assets/projects/dasa/motion/" + name] ?? "";
const DASA_MOTION_META = [
  ["01", 1080, "Atalaia — Campanha pós-Copa"],
  ["02", 1080, "Delboni — Campanha pós-Copa"],
  ["03", 1920, "Vacinas — Herpes-zóster"],
  ["04", 1080, "Exame — Campanha pós-Copa"],
  ["05", 1920, "Black Friday — Junho e julho"],
  ["06", 1080, "Frischmann — Atendimento domiciliar"],
  ["07", 1080, "Frischmann — Agendamento Unidade Mulher"],
  ["08", 1080, "Lavoisier — Nova unidade de Barueri · versão 1"],
  ["09", 1920, "Lavoisier — Dia do Consumidor"],
  ["10", 1080, "Lavoisier — Nova unidade de Barueri · versão 2"],
] as const;
const DASA_MOTION_READY = DASA_MOTION_META.every(([id]) => dasaMotionSrc(id + ".mp4") && dasaMotionSrc(id + ".webp"));
const DASA_MOTION_VIDEOS = DASA_MOTION_META.map(([id, width, title]) => ({
  src: dasaMotionSrc(id + ".mp4"), poster: dasaMotionSrc(id + ".webp"), width, height: 1080, alt: title, caption: title,
}));
const DASA_MOTION_SECTIONS: import("./types").CaseSection[] = DASA_MOTION_READY ? [{
  id: "dasa-motion", kind: "extra", title: "Motion Design", blocks: [
    { type: "text", title: "Comunicação em movimento", body: "Seleção de peças animadas para campanhas de saúde, serviços diagnósticos e ações promocionais, em formatos quadrados e horizontais." },
    { type: "text", title: "Campanha pós-Copa", body: "Desdobramentos para Atalaia, Delboni e Exame." },
    { type: "video-grid", columns: 3, videos: [DASA_MOTION_VIDEOS[0]!, DASA_MOTION_VIDEOS[1]!, DASA_MOTION_VIDEOS[3]!] },
    { type: "text", title: "Serviços e novas unidades", body: "Atendimento domiciliar, Unidade Mulher e nova unidade de Barueri." },
    { type: "video-grid", columns: 2, videos: [DASA_MOTION_VIDEOS[5]!, DASA_MOTION_VIDEOS[6]!, DASA_MOTION_VIDEOS[7]!, DASA_MOTION_VIDEOS[9]!] },
    { type: "text", title: "Campanhas em formato horizontal", body: "Vacinação, Black Friday e Dia do Consumidor." },
    { type: "video", video: DASA_MOTION_VIDEOS[2]! },
    { type: "video-grid", columns: 2, videos: [DASA_MOTION_VIDEOS[4]!, DASA_MOTION_VIDEOS[8]!] },
  ],
}] : [];

const DASA: Project = {
  id: "dasa",
  slug: "dasa",
  title: "Dasa — Comunicação em Saúde",
  categories: ["branding"],
  thumbnail: { src: dasaSrc("00-capa.webp"), poster: dasaSrc("00-poster.webp"), animated: true, width: 1000, height: 556, alt: "Animação do logotipo branco da Dasa sobre fundo azul-marinho", fit: "cover" },
  hero: dasaBoard("1-v2.webp", "Prancha de abertura com peças digitais de comunicação em saúde"),
  featured: true,
  demo: false,
  accent: "electric",
  description: "Seleção de peças digitais para comunicação em saúde, reunindo campanhas educativas, conteúdos de prevenção, serviços diagnósticos e ações promocionais.",
  sections: [
    { id: "dasa-contexto", kind: "contexto", title: "Contexto", blocks: [
      { type: "facts", items: [{ label: "Cliente", value: "Dasa" }, { label: "Escopo apresentado", value: "Comunicação visual, social media e campanhas de saúde" }] },
      { type: "text", title: "Comunicação que aproxima o cuidado", body: "As peças reunidas apresentam diferentes temas de saúde em linguagem visual acessível, combinando informação, fotografia e chamadas para ação." },
      { type: "video", video: { src: dasaSrc("00-motion.mp4"), poster: dasaSrc("00-poster.webp"), width: 2350, height: 1306, alt: "Animação do logotipo Dasa", loop: true } },
      ...DASA_GROUPS[0]!.slice(1).map((name, i) => ({ type: "image" as const, size: "natural" as const, image: dasaBoard(name, "Prancha de abertura de campanhas de saúde " + (i + 2)) })),
    ] },
    { id: "dasa-conceito", kind: "conceito", title: "Conceito", blocks: [
      { type: "text", title: "Informação com clareza e proximidade", body: "A seleção explora tipografia de destaque, códigos cromáticos, fotografia humanizada e grafismos para organizar conteúdos de prevenção, autocuidado e serviços de saúde." },
      ...DASA_GROUPS[1]!.map((name, i) => ({ type: "image" as const, size: "natural" as const, image: dasaBoard(name, "Prancha de conceito visual " + (i + 1)) })),
    ] },
    { id: "dasa-processo", kind: "processo", title: "Processo", blocks: [
      { type: "text", title: "Uma narrativa em sequência", body: "Os carrosséis demonstram a distribuição das mensagens em etapas, com hierarquia de títulos, informações complementares e chamadas de continuidade." },
      ...DASA_GROUPS[2]!.map((name, i) => ({ type: "image" as const, size: "natural" as const, image: dasaBoard(name, "Prancha de sequência editorial e processo " + (i + 1)) })),
    ] },
    { id: "dasa-aplicacoes", kind: "aplicacoes", title: "Aplicações", blocks: [
      { type: "text", title: "Campanhas em diferentes formatos", body: "Posts e carrosséis apresentados em mockups de tela, preservando a composição de cada peça e a diversidade de linguagens das marcas representadas." },
      ...DASA_GROUPS[3]!.map((name, i) => ({ type: "image" as const, size: "natural" as const, image: dasaBoard(name, "Prancha de aplicações digitais " + (i + 1)) })),
    ] },
    ...DASA_MOTION_SECTIONS,
    { id: "dasa-resultado", kind: "resultado", title: "Resultado", blocks: [
      { type: "text", title: "Diversidade visual, unidade na comunicação", body: "A seleção documenta diferentes abordagens visuais para mensagens de saúde, sem apresentar métricas de desempenho ou confirmação de veiculação." },
    ] },
  ],
  credits: [{ label: "Cliente", value: "Dasa" }],
  cta: { title: "Vamos criar novas possibilidades para a sua marca?", label: "Fale comigo", href: "/contato" },
};

/* ---------- Kitano: campanhas independentes ---------- */
const KITANO_MEDIA = import.meta.glob<string>("/src/assets/projects/{kitano-churrasquear,kitano-reserva}/*.{webp,gif,mp4}", { eager: true, query: "?url", import: "default" });
// Reserva: include uploaded batches at repository root; canonical assets take precedence.
const KITANO_RESERVA_BATCHES = import.meta.glob<string>("/LOTE 0[1-5]/*.{webp,gif,mp4}", { eager: true, query: "?url", import: "default" });
type KitanoAsset = readonly [name: string, width: number, height: number, alt: string, type?: "gif" | "video"];
const KITANO_CHURRASQUEAR_MEDIA: KitanoAsset[] = [
  ["hero",3840,2161,"Key Visual Bora Churrasquear? — linha de temperos Kitano"],
  ["foto-19",2000,1600,"Encontro de amigos em churrasco ao ar livre"],
  ["foto-18",1800,1440,"Apresentação do tempero e prato em ambiente de churrasco"],
  ["foto-71",1800,1200,"Retrato do apresentador da campanha com avental Kitano"],
  ["instagram",1080,1350,"Post de lançamento da linha Churrasquear"],
  ["mockup",872,1522,"Proposta de mockup de story interativo"],
  ["wallpaper",1800,1000,"Wallpaper TudoGostoso com a linha Churrasquear"],
  ["banner",300,250,"Banner animado TudoGostoso — Sais de Parrilla","gif"],
  ["motion-01",720,1280,"Motion de produto — Alho Tostado","video"],
  ["motion-02",720,1280,"Motion de churrasco — Dry Rub","video"],
  ["motion-03",720,1280,"Motion vertical da campanha Churrasquear","video"],
  ["motion-04",720,1280,"Motion de produto — Sal de Parrilla","video"],
  ["motion-05",720,1280,"Motion de produto — Vinagrete","video"],
  ["extra-video-dryrub",1920,1012,"Filme de produto — Dry Rub Churrasquear","video"],
  ["extra-video-vinagrete",1920,1012,"Filme de produto — Vinagrete Churrasquear","video"],
  ["filme",1920,1012,"Filme publicitário Kitano Churrasquear","video"],
];
const KITANO_RESERVA_MEDIA: KitanoAsset[] = [
  ["hero",1400,788,"Key Visual Kitano Reserva com temperos sobre fundo escuro"],
  ["familia",3840,2560,"Fotografia da campanha em cozinha com produtos Kitano Reserva"],
  ["refil",460,460,"Embalagem de refil de pimenta-do-reino"],
  ["banner-principal",1800,1000,"Banner Reservado para suas melhores receitas"],
  ["banner-site",1600,800,"Banner com pessoas preparando receitas"],
  ["sales-kit",886,1240,"Sales kit da linha Reserva"],
  ["carrossel-01",1080,1080,"Social media — apresentação da linha Reserva"],
  ["carrossel-02",1080,1080,"Social media — Sal Rosa do Himalaia"],
  ["carrossel-03",1080,1080,"Social media — Páprica"],
  ["carrossel-04",1080,1920,"Story — Pimenta"],
  ["carrossel-05",1080,1920,"Story — Lemon Pepper"],
  ["carrossel-06",1080,1920,"Story — Mostarda"],
  ["ooh-01",1920,1330,"Mockup de abrigo de ônibus — linha Reserva"],
  ["ooh-02",1920,1330,"Mockup de abrigo de ônibus — receita"],
  ["ooh-03",1920,1013,"Mockup de relógio urbano"],
  ["desktop",1280,800,"Intervenção animada TudoGostoso desktop","gif"],
  ["tablet",640,960,"Intervenção animada TudoGostoso tablet","gif"],
  ["range",728,90,"Banner animado Desperte o chef que existe em você","gif"],
  ["boomerang",1080,1920,"Boomerang de preparo de alimento com Kitano Reserva","video"],
  ["bumper-lemon",1920,1080,"Bumper Ad Lemon Pepper","video"],
  ["bumper-mix",1920,1080,"Bumper Ad Mix de Pimentas","video"],
  ["bumper-mostarda",1920,1080,"Bumper Ad Mostarda em Pó","video"],
  ["bumper-paprica",1920,1080,"Bumper Ad Páprica","video"],
  ["bumper-pimenta",1920,1080,"Bumper Ad Pimenta-do-reino","video"],
  ["bumper-sal",1920,1080,"Bumper Ad Sal Rosa do Himalaia","video"],
  ["extra-produtos-01",1417,2067,"Peça visual da linha Kitano Reserva — 01"],
  ["extra-produtos-02",1398,2066,"Peça visual da linha Kitano Reserva — 02"],
  ["extra-produtos-03",1400,2067,"Peça visual da linha Kitano Reserva — 03"],
  ["extra-story-01",1080,1920,"Story da campanha Kitano Reserva — 01"],
  ["extra-story-02",1080,1920,"Story da campanha Kitano Reserva — 02"],
  ["extra-motion-lemon",720,720,"Motion de produto — Lemon Pepper","video"],
  ["extra-motion-sal",720,720,"Motion de produto — Sal do Himalaia","video"],
  ["filme",1920,1080,"Filme Desperte o Chef que existe em você","video"],
];
function buildKitano(id: string, title: string, description: string, accent: Project["accent"], assets: KitanoAsset[], makeSections: (image: (name: string) => CaseImage, video: (name: string) => import("./types").CaseVideo) => Project["sections"]): Project[] {
  const src = (file: string) => KITANO_MEDIA["/src/assets/projects/" + id + "/" + file] ?? (id === "kitano-reserva" ? Object.entries(KITANO_RESERVA_BATCHES).find(([path]) => path.endsWith("/" + file))?.[1] : undefined) ?? "";
  const ready = assets.every(([name,,, ,type]) => Boolean(src(name + (type === "video" ? ".mp4" : type === "gif" ? ".gif" : ".webp"))) && (!type || Boolean(src(name + "-poster.webp"))));
  if (!ready) return [];
  const get = (name: string) => assets.find(asset => asset[0] === name)!;
  const image = (name: string): CaseImage => {
    const [,width,height,alt,type] = get(name);
    return {src: src(name + (type === "gif" ? ".gif" : ".webp")), width,height,alt,fit:"contain", ...(type === "gif" ? {animated:true,poster:src(name+"-poster.webp")} : {})};
  };
  const video = (name: string): import("./types").CaseVideo => {
    const [,width,height,alt] = get(name);
    return {src:src(name+".mp4"),poster:src(name+"-poster.webp"),width,height,alt};
  };
  return [{id,slug:id,title,description,accent,categories:["design-grafico","campaign-design"],thumbnail:{ ...image(id === "kitano-churrasquear" ? "foto-19" : "banner-principal"), ...(id === "kitano-churrasquear" && src("foto-19-srgb.webp") ? {src:src("foto-19-srgb.webp")} : {}), fit:"cover", position:id === "kitano-reserva" ? "right center" : "center" },hero:image("hero"),featured:true,demo:false,sections:makeSections(image,video),credits:[{label:"Cliente",value:"Kitano"}],cta:{title:"Vamos conversar sobre sua próxima campanha?",label:"Fale comigo",href:"/contato"}}];
}
const CHURRAS_SHOOTING_EXTRA = [
  ["shooting-111",3840,2560,"Carne bovina fatiada e tempero Kitano"],
  ["shooting-142",3840,2560,"Asas de frango temperadas"],
  ["shooting-168",3840,2563,"Costela suína e tempero para churrasco"],
  ["shooting-190",3840,2563,"Carne grelhada com legumes"],
  ["shooting-49",3840,2563,"Pão de alho e acompanhamentos"],
  ["shooting-85",3840,2560,"Carne assada com Dry Rub"],
] as const;
const churrasPhoto = (name: string, width: number, height: number, alt: string): CaseImage => ({
  src: KITANO_MEDIA["/src/assets/projects/kitano-churrasquear/" + name + ".webp"] ?? "", width, height, alt, fit:"contain",
});
const churrasCorrected = (image: CaseImage, name: string): CaseImage => {
  const src = KITANO_MEDIA["/src/assets/projects/kitano-churrasquear/" + name + "-srgb.webp"];
  return src ? {...image,src} : image;
};
const churrasExtra = CHURRAS_SHOOTING_EXTRA.map(([name,w,h,alt])=>churrasPhoto(name,w,h,alt)).filter(image=>Boolean(image.src));
const CHURRAS_ATIVACAO = [
  ["ativacao-01",800,533,"Registro da ativação Churrasquear — 01"],
  ["ativacao-02",1024,1536,"Registro da ativação Churrasquear — 02"],
  ["ativacao-03",1024,1536,"Registro da ativação Churrasquear — 03"],
  ["ativacao-04",1024,1536,"Registro da ativação Churrasquear — 04"],
  ["ativacao-05",800,533,"Registro da ativação Churrasquear — 05"],
] as const;
const churrasAtivacao = CHURRAS_ATIVACAO.map(([n,w,h,a])=>churrasPhoto(n,w,h,a)).filter(img=>Boolean(img.src));
const KITANO_CHURRASQUEAR = buildKitano("kitano-churrasquear","Kitano — Churrasquear","Bora churrasquear de verdade!\n\nA campanha de lançamento da linha Kitano Churrasquear celebra o churrasco como um momento de conexão entre pessoas, sabores e experiências.\nCom Rodrigo Hilbert como protagonista, a comunicação explora uma linguagem visual vibrante e gastronômica, valorizando o appetite appeal, a naturalidade dos encontros e a versatilidade dos temperos.\n\nO conceito se desdobra em uma campanha multicanal, reunindo fotografia publicitária, Key Visual, social media, motion design, mídia digital e experiências de marca, aproximando a Kitano do universo do churrasco brasileiro.","red",KITANO_CHURRASQUEAR_MEDIA,(image,video)=>[
  {id:"kitano-churrasquear-shooting",kind:"conceito",title:"Shooting",blocks:[{type:"image",size:"natural",image:churrasCorrected(image("foto-19"),"foto-19")},{type:"boards",images:[churrasCorrected(image("foto-18"),"foto-18"),churrasCorrected(image("foto-71"),"foto-71")]},...(churrasExtra.length ? [{type:"boards" as const,columns:3 as const,images:churrasExtra}] : [])]},
  {id:"kitano-churrasquear-social",kind:"aplicacoes",title:"Social Media",blocks:[{type:"text",title:"Destaques de Instagram",body:""},{type:"video-grid",columns:5,natural:true,videos:["motion-01","motion-02","motion-03","motion-04","motion-05"].map(video)},{type:"text",title:"Feed e stories",body:""},{type:"instagram-posts",posts:["Cocbcf7JwR2","CoxB20EMsDn","Cnz94GZgzQk","CnmZ-tmrlSe"]}]},
  {id:"kitano-churrasquear-digital",kind:"aplicacoes",title:"Ativações & experiências de marca",blocks:[...(churrasAtivacao.filter(img=>img.width>img.height).length ? [{type:"boards" as const,images:churrasAtivacao.filter(img=>img.width>img.height)}] : []),...(churrasAtivacao.filter(img=>img.width<img.height).length ? [{type:"boards" as const,columns:3 as const,images:churrasAtivacao.filter(img=>img.width<img.height)}] : []),{type:"instagram-posts",posts:["CouiDp1sCgT"]}]},
  {id:"kitano-churrasquear-filme",kind:"extra",title:"Filmes publicitários",blocks:[{type:"video-grid",columns:2,natural:true,videos:["extra-video-dryrub","extra-video-vinagrete"].map(video)},{type:"video",natural:true,video:video("filme")}]},
  {id:"kitano-churrasquear-publicados",kind:"extra",title:"Vídeos publicados",blocks:[{type:"youtube-playlist",playlist:"PLlCCcalJSB2jogHNj9k4NllOkRnwCdCYJ"}]},
]);
const RESERVA_RECEITAS = [
  ["receita-01",770,550,"Receita com Lemon Pepper"],
  ["receita-02",770,514,"Iscas de peixe com Lemon Pepper"],
  ["receita-03",770,514,"Homus com páprica"],
  ["receita-04",770,550,"Receita com páprica defumada"],
  ["receita-05",770,550,"Filé au poivre"],
  ["receita-06",770,514,"Cacio e pepe"],
  ["receita-07",770,550,"Receita com mostarda em pó"],
] as const;
const reservaReceitas: CaseImage[] = RESERVA_RECEITAS.map(([name,width,height,alt])=>({src:KITANO_MEDIA["/src/assets/projects/kitano-reserva/"+name+".webp"] ?? "",width,height,alt,fit:"contain" as const}));
const reservaColor = (image: CaseImage): CaseImage => ({...image,filter:"saturate(1.15) contrast(1.03)"});
const reservaDigitalExtra: CaseImage[] = [
  ["digital-extra-01","Kitano Reserva — jantar especial"],
  ["digital-extra-02","Kitano Reserva — melhores receitas com sal rosa"],
  ["digital-extra-03","Kitano Reserva — melhores receitas com mix de pimentas"],
].map(([name,alt])=>({src:KITANO_MEDIA["/src/assets/projects/kitano-reserva/"+name+".webp"] ?? "",width:1920,height:1080,alt,fit:"contain" as const}));
const KITANO_RESERVA = buildKitano("kitano-reserva","Kitano — Reserva","Reservado para suas melhores receitas.\n\nA campanha de lançamento da Kitano Reserva traduz o universo dos temperos premium em uma comunicação sensorial, sofisticada e próxima do consumidor.\nCom foco em appetite appeal, a linguagem visual valoriza a riqueza dos ingredientes, as texturas, a apresentação dos produtos e o prazer de cozinhar.\n\nO conceito ganha escala em uma campanha multicanal, reunindo fotografia publicitária, Key Visuals, social media, mídia exterior, formatos digitais e motion design, com consistência visual em diferentes pontos de contato.","ink",KITANO_RESERVA_MEDIA,(image,video)=>[
  {id:"kitano-reserva-produtos",kind:"conceito",title:"Linha Reserva",blocks:[{type:"image",size:"natural",image:reservaColor(image("familia"))},{type:"boards",columns:3,images:["extra-produtos-01","extra-produtos-02","extra-produtos-03"].map(name=>reservaColor(image(name)))},...(reservaReceitas.every(img=>Boolean(img.src)) ? [{type:"boards" as const,columns:4 as const,images:reservaReceitas.slice(0,4)},{type:"boards" as const,columns:3 as const,images:reservaReceitas.slice(4)}] : [])]},
  {id:"kitano-reserva-social",kind:"aplicacoes",title:"Social Media",blocks:[{type:"boards",columns:3,images:["carrossel-01","carrossel-02","carrossel-03"].map(image)},{type:"boards",columns:3,images:["carrossel-04","carrossel-05","carrossel-06"].map(image)},{type:"boards",images:["extra-story-01","extra-story-02"].map(image)},{type:"instagram-posts",posts:["CkwNrqrAReR","CgCWgHvsoJ3","Cf4ndsjIfGK","CeefpbYMCpM","CdWnFqYl0-_","CdGiImRO3bA"]}]},
  {id:"kitano-reserva-ooh",kind:"aplicacoes",title:"OOH",blocks:[{type:"boards",images:[image("ooh-01"),image("ooh-02")]},{type:"image",size:"natural",image:image("ooh-03")}]},
  {id:"kitano-reserva-digital",kind:"aplicacoes",title:"Digital & Banners",blocks:[{type:"image",size:"natural",image:image("banner-principal")},{type:"image",size:"natural",image:image("banner-site")},...(reservaDigitalExtra.every(img=>Boolean(img.src)) ? [{type:"boards" as const,columns:3 as const,images:reservaDigitalExtra}] : [])]},
  {id:"kitano-reserva-motion",kind:"extra",title:"Motion Design",blocks:[{type:"video-grid",columns:2,natural:true,videos:["extra-motion-lemon","extra-motion-sal"].map(video)},{type:"video-grid",columns:3,natural:true,videos:[video("boomerang")]},{type:"instagram-posts",posts:["CscERkCpDXE","CrJB9IqvGWn","CfugXexFcPm","CditNtuMuz5"]}]},
  {id:"kitano-reserva-youtube",kind:"extra",title:"YouTube — Bumper Ads",blocks:[{type:"video-grid",columns:3,natural:true,videos:["bumper-lemon","bumper-paprica","bumper-sal"].map(video)},{type:"youtube-video",videoId:"bFaCOmfgU1w"}]},
  {id:"kitano-reserva-filme",kind:"extra",title:"Filme publicitário",blocks:[{type:"video",natural:true,video:video("filme")}]},
]);

/** Prévia de portfólio profissional: ocultar demos sem apagar seus dados. */
const SHOW_DEMOS = false;

/** Mantém a seleção importada disponível para reativação. */
const SHOW_IMPORTED_CASES = false;

export const PROJECTS: Project[] = [
  ...(SHOW_DEMOS ? SEEDS.slice(0, 1).map(buildProject) : []),
  DUETO,
  TORRESMOFEST,
  LA_SERENISSIMA,
  KIM,
  ESPRO,
  ANDUNO,
  ...(DASA_READY ? [DASA] : []),
  MAC_YOX1000,
  ...KITANO_CHURRASQUEAR,
  ...KITANO_RESERVA,
  ...(SHOW_IMPORTED_CASES ? PORTFOLIO_PROJECTS : []),
  ...(SHOW_DEMOS ? SEEDS.slice(1).map(buildProject) : []),
];

export const FEATURED_PROJECTS: Project[] = PROJECTS.filter((p) => p.featured);
