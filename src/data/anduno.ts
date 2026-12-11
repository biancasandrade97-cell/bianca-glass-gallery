import type { Project, CaseImage } from "./types";
import cover from "@/assets/projects/anduno/00-capa.webp";
import characters from "@/assets/projects/anduno/01-personagens.webp";
import palette from "@/assets/projects/anduno/01b-paleta.webp";
import typography from "@/assets/projects/anduno/01c-tipografia.webp";
import logo from "@/assets/projects/anduno/05-logo.webp";
import variants from "@/assets/projects/anduno/06-variacoes.webp";
import typeBoard from "@/assets/projects/anduno/07-tipografia.webp";
import paletteBoard from "@/assets/projects/anduno/08-paleta.webp";
import iconBoard from "@/assets/projects/anduno/09-iconografia.webp";
import applications from "@/assets/projects/anduno/10-aplicacoes.webp";
import mosaic from "@/assets/projects/anduno/03-mosaico.webp";
import merchandise from "@/assets/projects/anduno/04-merchandising.webp";

const original = (src: string, alt: string): CaseImage => ({src, alt, width: 5760, height: 3240, fit: "contain"});
const editorial = (src: string, alt: string): CaseImage => ({src, alt, width: 2894, height: 2048, fit: "contain"});
const concept = (src: string, alt: string): CaseImage => ({src, alt, width: 941, height: 1672, fit: "contain"});

export const ANDUNO: Project = {
  id: "anduno", slug: "anduno", title: "Anduno", year: 2026,
  categories: ["design-grafico", "branding", "identidade-visual"],
  thumbnail: {...original(cover, "Anduno: assinatura branca sobre fotografia de café e folhagens"), fit: "cover"},
  hero: original(cover, "Aplicação original da assinatura Anduno em fotografia de ambiente"),
  featured: true, demo: false, accent: "sun",
  description: "Branding para uma agência criativa. Uma identidade expressiva e flexível que conecta tipografia, cores vibrantes e personagens ilustrados.",
  sections: [
    {id:"anduno-contexto",kind:"contexto",title:"Identidade e conceito",blocks:[
      {type:"facts",items:[{label:"Segmento",value:"Agência criativa"},{label:"Escopo",value:"Branding, identidade visual, direção de arte e aplicações conceituais"}]},
      {type:"text",title:"Criatividade que ganha personalidade",body:"A identidade propõe um universo visual humano e expressivo, no qual formas orgânicas, tipografia marcante e personagens criam diferentes possibilidades de comunicação."}
    ]},
    {id:"anduno-logo",kind:"conceito",title:"Logotipo",blocks:[
      {type:"text",body:"A assinatura combina tipografia de presença marcante e um elemento ilustrado, traduzindo a personalidade criativa da marca."},
      {type:"image",size:"natural",image:editorial(logo,"Estudo editorial do logotipo Anduno e detalhes ampliados")}
    ]},
    {id:"anduno-variacoes",kind:"conceito",title:"Variações do logotipo",blocks:[
      {type:"text",body:"Assinaturas horizontais e verticais, símbolo e grafismos permitem explorar diferentes composições e formatos."},
      {type:"image",size:"natural",image:editorial(variants,"Prancha conceitual com assinaturas horizontais, verticais e grafismos Anduno")}
    ]},
    {id:"anduno-tipografia",kind:"processo",title:"Tipografia",blocks:[
      {type:"image",size:"natural",image:editorial(typeBoard,"Estudo conceitual de composição tipográfica")},
      {type:"image",size:"natural",image:original(typography,"Espécimes tipográficos do estudo original Anduno")}
    ]},
    {id:"anduno-paleta",kind:"processo",title:"Paleta cromática",blocks:[
      {type:"image",size:"natural",image:editorial(paletteBoard,"Exploração editorial da paleta cromática")},
      {type:"image",size:"natural",image:original(palette,"Paleta de cores do estudo original Anduno")}
    ]},
    {id:"anduno-personagens",kind:"extra",title:"Iconografia",blocks:[
      {type:"text",body:"Dezoito personagens ilustrados exploram formas, expressões e personalidades distintas."},
      {type:"image",size:"natural",image:editorial(iconBoard,"Exploração editorial dos personagens Anduno")},
      {type:"image",size:"natural",image:original(characters,"Conjunto original dos 18 personagens da Anduno")}
    ]},
    {id:"anduno-aplicacoes",kind:"aplicacoes",title:"Aplicações e brand experience",blocks:[
      {type:"image",size:"natural",image:editorial(applications,"Composição conceitual de papelaria, acessórios, vestuário e presença digital")},
      {type:"image",size:"natural",image:concept(mosaic,"Mosaico conceitual com cartões, boné, caneca, moletom e telas de celular")},
      {type:"image",size:"natural",image:concept(merchandise,"Mockup conceitual de embalagens, sacolas, caneca, fones e capa de celular")},
      {type:"note",text:"Pranchas editoriais e mockups conceituais gerados com IA. Os estudos originais são a referência para cores, tipografia e personagens; as aplicações não representam produtos fabricados."}
    ]},
    {id:"anduno-resultado",kind:"resultado",title:"Uma identidade em expansão",blocks:[
      {type:"text",body:"O sistema reúne elementos reconhecíveis que podem ser recombinados em diferentes pontos de contato, mantendo uma personalidade visual consistente."}
    ]}
  ],
  credits:[{label:"Projeto",value:"Anduno"},{label:"Atuação",value:"Branding e direção de arte"}]
};
