import type { Project, CaseImage } from "./types";
import cover from "@/assets/projects/anduno/00-capa.webp";
import characters from "@/assets/projects/anduno/01-personagens.webp";
import palette from "@/assets/projects/anduno/01b-paleta.webp";
import typography from "@/assets/projects/anduno/01c-tipografia.webp";
import board from "@/assets/projects/anduno/02-brandboard.webp";
import mosaic from "@/assets/projects/anduno/03-mosaico.webp";
import merchandise from "@/assets/projects/anduno/04-merchandising.webp";

const original = (src: string, alt: string): CaseImage => ({src, alt, width: 5760, height: 3240, fit: "contain"});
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
    {id:"anduno-sistema",kind:"conceito",title:"Sistema de marca",blocks:[
      {type:"text",body:"Assinaturas horizontais e verticais, grafismos e personagens compõem uma linguagem flexível, adaptável a diferentes formatos."},
      {type:"image",size:"natural",image:concept(board,"Prancha conceitual com assinaturas, tipografia, paleta, personagens e aplicações Anduno")}
    ]},
    {id:"anduno-paleta",kind:"processo",title:"Cor e tipografia",blocks:[
      {type:"text",body:"Tons profundos e cores vibrantes convivem com uma tipografia de forte presença visual. Os estudos originais abaixo documentam a paleta e os espécimes tipográficos."},
      {type:"image",size:"natural",image:original(palette,"Paleta original Anduno com cores principais, complementares e neutras")},
      {type:"image",size:"natural",image:original(typography,"Estudo tipográfico original Anduno em diferentes pesos")}
    ]},
    {id:"anduno-personagens",kind:"extra",title:"Universo de personagens",blocks:[
      {type:"text",body:"Dezoito personagens ilustrados exploram formas, expressões e personalidades distintas, ampliando o repertório gráfico da identidade."},
      {type:"image",size:"natural",image:original(characters,"Conjunto original de 18 personagens ilustrados da Anduno")}
    ]},
    {id:"anduno-aplicacoes",kind:"aplicacoes",title:"Brand experience",blocks:[
      {type:"text",body:"Estudos de aplicações em papelaria, vestuário, acessórios, embalagens e interfaces digitais demonstram possibilidades de expansão do sistema."},
      {type:"image",size:"natural",image:concept(mosaic,"Mosaico conceitual com cartões, boné, caneca, moletom e telas de celular")},
      {type:"image",size:"natural",image:concept(merchandise,"Mockup conceitual de embalagens, sacolas, caneca, fones e capa de celular")},
      {type:"note",text:"Mockups e pranchas conceituais gerados com IA a partir dos estudos de identidade visual; não representam produtos fabricados ou interfaces publicadas."}
    ]},
    {id:"anduno-resultado",kind:"resultado",title:"Uma identidade em expansão",blocks:[
      {type:"text",body:"O sistema reúne elementos reconhecíveis que podem ser recombinados em diferentes pontos de contato, mantendo uma personalidade visual consistente."}
    ]}
  ],
  credits:[{label:"Projeto",value:"Anduno"},{label:"Atuação",value:"Branding e direção de arte"}]
};
