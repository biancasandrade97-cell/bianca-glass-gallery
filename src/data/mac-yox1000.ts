import cover from "@/assets/projects/mac-yox1000/capa.webp";
import opening from "@/assets/projects/mac-yox1000/abertura.mp4";
import openingPoster from "@/assets/projects/mac-yox1000/abertura-poster.webp";
import keyVisual from "@/assets/projects/mac-yox1000/key-visual.webp";
import ambassadors from "@/assets/projects/mac-yox1000/embaixadoras.webp";
import products from "@/assets/projects/mac-yox1000/produtos.webp";
import social from "@/assets/projects/mac-yox1000/social.webp";
import ooh from "@/assets/projects/mac-yox1000/ooh.webp";
import retail from "@/assets/projects/mac-yox1000/ponto-de-venda.webp";
import activation from "@/assets/projects/mac-yox1000/ativacao.webp";
import film from "@/assets/projects/mac-yox1000/filme.mp4";
import filmPoster from "@/assets/projects/mac-yox1000/filme-poster.webp";
import productTriptych from "@/assets/projects/mac-yox1000/triptico-produtos.webp";
import pressKit from "@/assets/projects/mac-yox1000/kit-imprensa.webp";
import socialTrio from "@/assets/projects/mac-yox1000/social-trio.mp4";
import socialTrioPoster from "@/assets/projects/mac-yox1000/social-trio-poster.webp";
import type { Project } from "./types";

export const MAC_YOX1000: Project = {
  id: "mac-yox1000",
  slug: "mac-yox1000",
  title: "M·A·C Cosmetics — YOx1000",
  year: 2022,
  categories: ["branding"],
  thumbnail: {
    src: cover,
    alt: "Pabllo Vittar, Karol Sevilla e Selene no key visual da campanha M·A·C YOx1000",
    width: 2560,
    height: 1440,
    fit: "cover",
  },
  heroVideo: {
    src: opening,
    poster: openingPoster,
    alt: "Vídeo de abertura da campanha M·A·C Cosmetics YOx1000",
    width: 1280,
    height: 560,
    loop: true,
  },
  featured: false,
  demo: false,
  accent: "bubblegum",
  description:
    "YOx1000 é uma campanha da M·A·C Cosmetics para a América Latina que convida o público a experimentar diferentes formas de se expressar pela maquiagem. Com Pabllo Vittar, Karol Sevilla e Selene, a campanha partiu do TikTok e ganhou peças para redes sociais, mídia exterior e pontos de venda.",
  sections: [
    {
      id: "mac-yox1000-contexto",
      kind: "contexto",
      title: "Mil versões de si",
      blocks: [
        {
          type: "text",
          body: "Pabllo Vittar, Karol Sevilla e Selene apresentam looks de maquiagem para diferentes ocasiões. A campanha partiu do TikTok para convidar o público a experimentar seus próprios looks e levou o conceito às redes sociais, ao varejo e a ativações ao vivo.",
        },
        {
          type: "image",
          size: "natural",
          image: {
            src: keyVisual,
            alt: "Key visual alternativo com as três embaixadoras sobre fundo rosa e azul",
            width: 1920,
            height: 1080,
            fit: "contain",
          },
        },
      ],
    },
    {
      id: "mac-yox1000-filmes",
      kind: "aplicacoes",
      title: "Videoclipe e filme de produto",
      blocks: [
        {
          type: "vimeo-portraits",
          videos: [
            { id: "1054352146", hash: "3610d00edc", title: "Videoclipe da campanha" },
            { id: "1054370807", hash: "1f5742786e", title: "Filme de produto" },
          ],
        },
      ],
    },
    {
      id: "mac-yox1000-fotografia",
      kind: "conceito",
      title: "Retratos e fotografia de produto",
      blocks: [
        {
          type: "text",
          body: "Sombras coloridas e fundos saturados ligam os retratos das embaixadoras às fotos de batons, delineadores e outros produtos. As combinações de cor mudam de uma peça para outra para traduzir a ideia de multiplicidade.",
        },
        {
          type: "image",
          size: "natural",
          image: {
            src: ambassadors,
            alt: "Tríptico com os retratos de Karol Sevilla, Pabllo Vittar e Selene",
            width: 2560,
            height: 1161,
            fit: "contain",
          },
        },
        {
          type: "image",
          size: "natural",
          image: {
            src: products,
            alt: "Oito fotografias de produtos M·A·C sobre fundos rosa e laranja com sombras coloridas",
            width: 2560,
            height: 1440,
            fit: "contain",
          },
        },
        {
          type: "image",
          size: "natural",
          image: {
            src: productTriptych,
            alt: "Três composições com blush, delineadores e produtos de pele sobre fundos coloridos",
            width: 1920,
            height: 1080,
            fit: "contain",
          },
        },
      ],
    },
    {
      id: "mac-yox1000-social-ooh",
      kind: "aplicacoes",
      title: "Social media e TikTok",
      blocks: [
        {
          type: "text",
          body: "Os formatos verticais combinam demonstrações de maquiagem, vídeos das embaixadoras e o convite para participar do desafio #YOx1000.",
        },
        {
          type: "image",
          size: "natural",
          image: {
            src: social,
            alt: "Três peças digitais com fotografias de produtos da campanha em telas de celular",
            width: 2560,
            height: 1161,
            fit: "contain",
          },
        },
        {
          type: "video",
          video: {
            src: socialTrio,
            poster: socialTrioPoster,
            alt: "Montagem dos três cortes com Pabllo Vittar, Karol Sevilla e Selene",
            width: 960,
            height: 540,
            caption: "Montagem dos cortes de social com as três embaixadoras",
          },
        },
        {
          type: "vimeo-portraits",
          videos: [
            { id: "1054370904", hash: "04addab231", title: "Pabllo Vittar" },
            { id: "1054370758", hash: "65aad61596", title: "Desafio #YOx1000" },
            { id: "1054370874", hash: "0c2257bcd7", title: "Karol Sevilla" },
          ],
        },
      ],
    },
    {
      id: "mac-yox1000-ooh",
      kind: "aplicacoes",
      title: "Mídia exterior e varejo",
      blocks: [
        {
          type: "image",
          size: "natural",
          image: {
            src: ooh,
            alt: "Três painéis iluminados com retratos e fotografias de produto da campanha",
            width: 1978,
            height: 1424,
            fit: "contain",
          },
        },
        {
          type: "image",
          size: "natural",
          image: {
            src: retail,
            alt: "Aplicações da identidade YOx1000 em vitrines, painéis e pontos de venda",
            width: 1920,
            height: 1781,
            fit: "contain",
          },
        },
      ],
    },
    {
      id: "mac-yox1000-filme-ativacao",
      kind: "aplicacoes",
      title: "Ativação e imprensa",
      blocks: [
        {
          type: "video",
          video: {
            src: film,
            poster: filmPoster,
            alt: "Registro em vídeo das aplicações da campanha M·A·C YOx1000",
            caption: "Vitrines e ativações da campanha",
            width: 1280,
            height: 720,
          },
        },
        {
          type: "image",
          size: "natural",
          image: {
            src: activation,
            alt: "Registros da ativação presencial com ambientação, painéis e produtos da campanha",
            width: 1920,
            height: 940,
            fit: "contain",
          },
        },
        {
          type: "image",
          size: "natural",
          image: {
            src: pressKit,
            alt: "Kit de imprensa com embalagem de grafismos coloridos e impressos com as embaixadoras",
            width: 2560,
            height: 1161,
            fit: "contain",
          },
        },
        {
          type: "vimeo-portraits",
          videos: [
            { id: "1054681383", hash: "0589261bc0", title: "Vídeo de imprensa" },
          ],
        },
      ],
    },
  ],
  credits: [
    { label: "Cliente", value: "M·A·C Cosmetics" },
    { label: "Agência", value: "Mestiça" },
    { label: "Direção de criação", value: "Paulo Sanna" },
    { label: "Direção de arte", value: "Cyntia Naomi e Luiz Parpulov" },
    { label: "Redação", value: "Martim Batista e Julya Vendite" },
    { label: "Planejamento", value: "Ricardo Ueno" },
    { label: "Design", value: "Marcus Rocha, Maria Ruidiaz, João Manfrinato e Bianca Andrade" },
    { label: "Produção", value: "Andressa Zeni" },
    { label: "Produção audiovisual e fotografia", value: "Mynd8 e Trator 232" },
    { label: "Materiais de campanha", value: "Portfólio de Cyntia Naomi", href: "https://cyntianaomi.com/work/yox100-maccosmetics" },
    { label: "Materiais de campanha", value: "Portfólio de Luiz Parpulov", href: "https://parpulov.me/#case/macyox" },
  ],
};
