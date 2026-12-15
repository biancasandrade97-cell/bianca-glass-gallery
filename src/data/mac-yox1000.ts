import cover from "@/assets/projects/mac-yox1000/capa.webp";
import keyVisual from "@/assets/projects/mac-yox1000/key-visual.webp";
import ambassadors from "@/assets/projects/mac-yox1000/embaixadoras.webp";
import products from "@/assets/projects/mac-yox1000/produtos.webp";
import social from "@/assets/projects/mac-yox1000/social.webp";
import ooh from "@/assets/projects/mac-yox1000/ooh.webp";
import retail from "@/assets/projects/mac-yox1000/ponto-de-venda.webp";
import activation from "@/assets/projects/mac-yox1000/ativacao.webp";
import film from "@/assets/projects/mac-yox1000/filme.mp4";
import filmPoster from "@/assets/projects/mac-yox1000/filme-poster.webp";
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
    fit: "contain",
  },
  featured: false,
  demo: false,
  accent: "bubblegum",
  description:
    "Campanha latino-americana da M·A·C Cosmetics que celebra as múltiplas formas de se expressar pela maquiagem. Na Mestiça, apoiei os desdobramentos da campanha e participei da criação de peças de social media e mídia exterior (OOH).",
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
      ],
    },
    {
      id: "mac-yox1000-social-ooh",
      kind: "aplicacoes",
      title: "Social media e mídia exterior",
      blocks: [
        {
          type: "text",
          body: "Nos celulares, as peças destacam produtos com fundos saturados e sombras coloridas. Nos painéis, retratos e fotos de produto se alternam em escala maior.",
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
      ],
    },
    {
      id: "mac-yox1000-filme-ativacao",
      kind: "aplicacoes",
      title: "Filme, varejo e ativação",
      blocks: [
        {
          type: "video",
          video: {
            src: film,
            poster: filmPoster,
            alt: "Vídeo da campanha M·A·C YOx1000",
            width: 1280,
            height: 720,
          },
        },
        {
          type: "image",
          size: "natural",
          image: {
            src: retail,
            alt: "Aplicações da identidade YOx1000 no varejo M·A·C",
            width: 1920,
            height: 1080,
            fit: "contain",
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
      ],
    },
  ],
  credits: [
    { label: "Cliente", value: "M·A·C Cosmetics" },
    { label: "Agência", value: "Mestiça" },
    { label: "Minha atuação", value: "Bianca Andrade · Apoio aos desdobramentos e criação de peças de social media e OOH" },
    { label: "Direção de criação", value: "Paulo Sanna" },
    { label: "Direção de arte", value: "Cyntia Naomi e Luiz Parpulov" },
    { label: "Redação", value: "Martim Batista e Julya Vendite" },
    { label: "Planejamento", value: "Ricardo Ueno" },
    { label: "Design", value: "Marcus Rocha, Maria Ruidiaz e João Manfrinato" },
    { label: "Produção", value: "Andressa Zeni" },
    { label: "Produção audiovisual e fotografia", value: "Mynd8 e Trator 232" },
    { label: "Materiais de campanha", value: "Portfólio de Cyntia Naomi", href: "https://cyntianaomi.com/work/yox100-maccosmetics" },
    { label: "Materiais de campanha", value: "Portfólio de Luiz Parpulov", href: "https://parpulov.me/#case/macyox" },
  ],
};
