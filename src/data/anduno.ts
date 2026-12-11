import type { Project, CaseImage } from "./types";
import characters from "@/assets/projects/anduno/01-personagens.webp";
import cover from "@/assets/projects/anduno/00-capa.webp";
import logo from "@/assets/projects/anduno/11-logo-horizontal.webp";
import variants from "@/assets/projects/anduno/06-variacoes.webp";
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
      {type:"image",size:"natural",image:{src:logo,width:2048,height:788,fit:"contain",alt:"Assinatura horizontal, variação vertical e dois símbolos da Anduno em painéis amarelo, branco e preto"}}
    ]},
    {id:"anduno-variacoes",kind:"conceito",title:"Variações do logotipo",blocks:[
      {type:"text",body:"Assinaturas horizontais e verticais, símbolo e grafismos permitem explorar diferentes composições e formatos."},
      {type:"image",size:"natural",image:editorial(variants,"Prancha conceitual com assinaturas horizontais, verticais e grafismos Anduno")}
    ]},
    {id:"anduno-tipografia",kind:"processo",title:"Tipografia",blocks:[
      {type:"anduno-specimens",fonts:[{name:"Coolvetica",role:"Tipografia principal",sample:"Criatividade"},{name:"TAN Tangkiwood Display",role:"Tipografia de destaque",sample:"Personalidade"}]},
    ]},
    {id:"anduno-paleta",kind:"processo",title:"Paleta cromática",blocks:[
      {type:"brand",palette:[{"name":"Azul-marinho","hex":"#0E2848"},{"name":"Terracota","hex":"#C95B35"},{"name":"Amarelo","hex":"#EDAC39"},{"name":"Verde profundo","hex":"#124942"},{"name":"Rosa","hex":"#FF3A8A"},{"name":"Turquesa","hex":"#01CDD3"},{"name":"Laranja","hex":"#FF4601"},{"name":"Âmbar","hex":"#FEA200"},{"name":"Violeta","hex":"#6F5BFE"},{"name":"Carvão","hex":"#2B2B2B"},{"name":"Neutro claro","hex":"#EEF0EE"}],fonts:[]},
    ]},
    {id:"anduno-personagens",kind:"extra",title:"Iconografia",blocks:[
      {type:"text",body:"Dezoito personagens ilustrados exploram formas, expressões e personalidades distintas."},
      {type:"icon-grid",src:characters,items:[{"x":147,"y":117,"w":95,"h":98,"label":"01"},{"x":250,"y":117,"w":123,"h":98,"label":"02"},{"x":386,"y":117,"w":76,"h":98,"label":"03"},{"x":479,"y":116,"w":99,"h":99,"label":"04"},{"x":591,"y":116,"w":102,"h":99,"label":"05"},{"x":700,"y":117,"w":83,"h":98,"label":"06"},{"x":145,"y":221,"w":98,"h":98,"label":"07"},{"x":254,"y":221,"w":96,"h":99,"label":"08"},{"x":369,"y":221,"w":122,"h":98,"label":"09"},{"x":499,"y":220,"w":95,"h":99,"label":"10"},{"x":599,"y":215,"w":99,"h":104,"label":"11"},{"x":708,"y":222,"w":71,"h":97,"label":"12"},{"x":146,"y":321,"w":95,"h":101,"label":"13"},{"x":257,"y":322,"w":94,"h":100,"label":"14"},{"x":369,"y":322,"w":90,"h":100,"label":"15"},{"x":467,"y":322,"w":113,"h":100,"label":"16"},{"x":590,"y":321,"w":105,"h":102,"label":"17"},{"x":709,"y":321,"w":77,"h":102,"label":"18"}]},
    ]},
    {id:"anduno-aplicacoes",kind:"aplicacoes",title:"Aplicações e brand experience",blocks:[
      {type:"image",size:"natural",image:editorial(applications,"Composição conceitual de papelaria, acessórios, vestuário e presença digital")},
      {type:"image",size:"natural",image:concept(mosaic,"Mosaico conceitual com cartões, boné, caneca, moletom e telas de celular")},
      {type:"image",size:"natural",image:concept(merchandise,"Mockup conceitual de embalagens, sacolas, caneca, fones e capa de celular")},
      {type:"note",text:"Pranchas editoriais e mockups conceituais gerados com IA. As aplicações não representam produtos fabricados."}
    ]},
    {id:"anduno-resultado",kind:"resultado",title:"Uma identidade em expansão",blocks:[
      {type:"text",body:"O sistema reúne elementos reconhecíveis que podem ser recombinados em diferentes pontos de contato, mantendo uma personalidade visual consistente."}
    ]}
  ],
  credits:[{label:"Projeto",value:"Anduno"},{label:"Atuação",value:"Branding e direção de arte"}]
};
