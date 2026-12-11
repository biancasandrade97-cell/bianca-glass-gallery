import type { Project, CaseImage } from "./types";
import es0 from "@/assets/projects/espro/00-capa.webp";
import es1 from "@/assets/projects/espro/01-desempenho-v9.webp";
import es2 from "@/assets/projects/espro/02-desempenho-v4.webp";
import es3 from "@/assets/projects/espro/03-desempenho-v1.webp";
import es4 from "@/assets/projects/espro/04-desempenho-v3.webp";
import es5 from "@/assets/projects/espro/05-gestores-v5.webp";
import es6 from "@/assets/projects/espro/06-gestores-v4.webp";
import es7 from "@/assets/projects/espro/07-etica.webp";
import es8 from "@/assets/projects/espro/08-governanca.webp";
import es9 from "@/assets/projects/espro/09-controles-internos.webp";
import es10 from "@/assets/projects/espro/10-dialogos-01.webp";
import es11 from "@/assets/projects/espro/11-dialogos-02.webp";
import es12 from "@/assets/projects/espro/12-semana-educacao-v1.webp";
import es13 from "@/assets/projects/espro/13-dialogos-03.webp";
import es14 from "@/assets/projects/espro/14-coral.webp";
import es15 from "@/assets/projects/espro/15-dialogos-04.webp";
import es16 from "@/assets/projects/espro/16-doacao-02.webp";
import es17 from "@/assets/projects/espro/17-doacao-03.webp";
import es18 from "@/assets/projects/espro/18-doacao-01.webp";
import es19 from "@/assets/projects/espro/19-jovens-embaixadores.webp";
import es20 from "@/assets/projects/espro/20-semana-educacao-v2.webp";
import es21 from "@/assets/projects/espro/21-espresso-01.webp";
import es22 from "@/assets/projects/espro/22-espresso-03.webp";
import es23 from "@/assets/projects/espro/23-espresso-02.webp";
import es24 from "@/assets/projects/espro/24-estagio-ooh-01.webp";
import es25 from "@/assets/projects/espro/25-estagio-ooh-02.webp";
import es26 from "@/assets/projects/espro/26-estagio-ooh-03.webp";
import es27 from "@/assets/projects/espro/27-estagio-ooh-04.webp";

const ES_IMG = (src: string, width: number, height: number, alt: string): CaseImage => ({ src, width, height, alt, fit: "contain" });

export const ESPRO: Project = {
  "id": "espro",
  "slug": "espro",
  "title": "Espro — Comunicação Integrada",
  "year": 2024,
  "categories": [
    "branding",
    "design-grafico"
  ],
  "thumbnail": ES_IMG(es0, 1388, 752, "Marca Espro sobre fundo azul-marinho"),
  "hero": ES_IMG(es1, 1920, 1080, "KV Avaliação de Desempenho com Impulse Up, retrato feminino e setas coloridas"),
  "featured": true,
  "demo": false,
  "accent": "electric",
  "description": "Direção de arte e criação de identidades visuais para iniciativas da Espro, em parceria com a Brivia. Key visuals e desdobramentos para comunicação interna, redes sociais, e-mail marketing e mídia exterior.",
  "sections": [
    {
      "id": "espro-contexto",
      "kind": "contexto",
      "title": "Contexto",
      "blocks": [
        {
          "type": "facts",
          "items": [
            {
              "label": "Cliente",
              "value": "Espro"
            },
            {
              "label": "Agência",
              "value": "Brivia"
            },
            {
              "label": "Meu papel",
              "value": "Direção de arte e criação de identidades visuais de campanhas internas"
            },
            {
              "label": "Entregas",
              "value": "Key visuals, desdobramentos para comunicação interna, redes sociais, e-mail marketing e mídia exterior"
            }
          ]
        },
        {
          "type": "text",
          "title": "Comunicação que conecta pessoas e transforma possibilidades",
          "body": "Desenvolvimento de identidades visuais e campanhas para diferentes iniciativas da Espro, em parceria com a Brivia. O trabalho explora formas de traduzir mensagens institucionais em linguagens visuais próprias, mantendo a unidade da marca."
        }
      ]
    },
    {
      "id": "espro-conceito",
      "kind": "conceito",
      "title": "Conceito",
      "blocks": [
        {
          "type": "text",
          "title": "Uma marca. Diferentes narrativas. Um mesmo propósito.",
          "body": "A direção de arte combina fotografia humanizada, tipografia expressiva, cores vibrantes e grafismos orgânicos. Cada campanha recebe um território visual próprio, articulado com a identidade institucional da Espro."
        }
      ]
    },
    {
      "id": "espro-processo",
      "kind": "processo",
      "title": "Processo",
      "blocks": [
        {
          "type": "text",
          "title": "Avaliação de Desempenho | Impulse Up",
          "body": "Explorações de key visual para a comunicação da avaliação de desempenho. As alternativas articulam retratos, setas, formas orgânicas e diferentes hierarquias tipográficas para dar visibilidade à iniciativa."
        },
        {
          "type": "image",
          "size": "natural",
          "image": ES_IMG(es2, 1920, 1080, "KV Avaliação de Desempenho com retrato masculino e formas geométricas")
        },
        {
          "type": "boards",
          "images": [
            ES_IMG(es4, 1920, 1080, "KV Avaliação de Desempenho com retrato feminino e grafismos verdes"),
            ES_IMG(es3, 1920, 1080, "KV Avaliação de Desempenho com retrato masculino e elementos amarelos")
          ]
        },
        {
          "type": "text",
          "title": "Gestores do Futuro",
          "body": "Duas propostas de identidade para o programa de desenvolvimento de lideranças, com tipografia de inspiração tecnológica, luzes, gradientes e fotografia."
        },
        {
          "type": "boards",
          "images": [
            ES_IMG(es5, 1920, 1080, "KV Gestores do Futuro com retrato feminino e efeitos luminosos"),
            ES_IMG(es6, 1920, 1080, "KV Gestores do Futuro com dois retratos e grafismos violetas")
          ]
        },
        {
          "type": "text",
          "title": "Ética, governança e controles internos",
          "body": "Uma família de peças institucionais com diferentes códigos cromáticos e símbolos, conectadas pelo tratamento de fotografia e pela estrutura editorial."
        },
        {
          "type": "image",
          "size": "natural",
          "image": ES_IMG(es7, 1920, 1080, "KV Espro Ético com retrato e composição verde e azul")
        },
        {
          "type": "boards",
          "images": [
            ES_IMG(es8, 1920, 1080, "KV Governança Corporativa com retrato e composição amarela e azul"),
            ES_IMG(es9, 1920, 1080, "KV Controles Internos com retrato e composição rosa e azul")
          ]
        }
      ]
    },
    {
      "id": "espro-aplicacoes",
      "kind": "aplicacoes",
      "title": "Aplicações",
      "blocks": [
        {
          "type": "text",
          "title": "Campanha de estágio | Mídia exterior",
          "body": "Mockups de aplicação em painéis e abrigos de rua demonstram como a comunicação visual pode se adaptar ao ambiente urbano e a diferentes proporções."
        },
        {
          "type": "boards",
          "images": [
            ES_IMG(es24, 1920, 1880, "Mockup de campanha de estágio em painel de mídia exterior"),
            ES_IMG(es25, 1404, 1500, "Mockup de campanha de estágio em painel vertical"),
            ES_IMG(es26, 1404, 1500, "Mockup de campanha de estágio em abrigo de rua, versão 3"),
            ES_IMG(es27, 1404, 1500, "Mockup de campanha de estágio em abrigo de rua, versão 4")
          ]
        },
        {
          "type": "text",
          "title": "Redes sociais | Grupo de Diálogos",
          "body": "Sequência de quatro peças para apresentar a iniciativa, seus temas e o convite à participação."
        },
        {
          "type": "boards",
          "columns": 4,
          "mockup": "feed",
          "images": [
            ES_IMG(es10, 1080, 1350, "Grupo de Diálogos, apresentação do programa"),
            ES_IMG(es11, 1080, 1350, "Grupo de Diálogos, explicação da iniciativa"),
            ES_IMG(es13, 1080, 1350, "Grupo de Diálogos, temas abordados"),
            ES_IMG(es15, 1080, 1350, "Grupo de Diálogos, futuro de possibilidades")
          ]
        },
        {
          "type": "text",
          "title": "Captação de recursos",
          "body": "Série de três peças que aproxima a mensagem de doação do público por meio de retratos, dados presentes nas artes e elementos gráficos institucionais."
        },
        {
          "type": "boards",
          "columns": 3,
          "mockup": "feed",
          "images": [
            ES_IMG(es18, 1080, 1350, "Captação de recursos, card 1"),
            ES_IMG(es16, 1080, 1350, "Captação de recursos, card 2"),
            ES_IMG(es17, 1080, 1350, "Captação de recursos, card 3")
          ]
        },
        {
          "type": "text",
          "title": "Educação, Jovens Embaixadores e Coral Espro",
          "body": "Desdobramentos verticais para diferentes iniciativas, incluindo variações da Semana da Educação e comunicações de evento."
        },
        {
          "type": "boards",
          "columns": 4,
          "mockup": "story",
          "images": [
            ES_IMG(es19, 1080, 1920, "Story Jovens Embaixadores Espro"),
            ES_IMG(es12, 1080, 1920, "Peça vertical Semana da Educação e Jovens Embaixadores, primeira versão"),
            ES_IMG(es20, 1080, 1920, "Peça vertical Semana da Educação, segunda versão"),
            ES_IMG(es14, 1080, 1920, "Story Coral Espro")
          ]
        },
        {
          "type": "text",
          "title": "Espresso | E-mail marketing",
          "body": "Três peças de comunicação editorial em formato vertical, organizando conteúdos, imagens e chamadas em uma linguagem coerente com a marca."
        },
        {
          "type": "boards",
          "columns": 3,
          "mockup": "email",
          "images": [
            ES_IMG(es21, 600, 2237, "E-mail Espresso, versão 1"),
            ES_IMG(es23, 600, 1819, "E-mail Espresso, versão 2"),
            ES_IMG(es22, 600, 2237, "E-mail Espresso, versão 3")
          ]
        }
      ]
    },
    {
      "id": "espro-resultado",
      "kind": "resultado",
      "title": "Resultado",
      "blocks": [
        {
          "type": "text",
          "title": "Consistência visual em diferentes pontos de contato",
          "body": "O conjunto de entregas evidencia a capacidade de desenvolver territórios de campanha próprios e adaptar a linguagem visual da Espro a diferentes mensagens, formatos e públicos, com unidade gráfica e clareza de comunicação. Os materiais apresentados documentam o trabalho criativo; não foram fornecidos dados de desempenho ou confirmação de veiculação."
        }
      ]
    }
  ],
  "credits": [
    {
      "label": "Cliente",
      "value": "Espro"
    },
    {
      "label": "Agência",
      "value": "Brivia"
    },
    {
      "label": "Direção de arte e criação de identidade visual",
      "value": "Bianca Andrade"
    },
    {
      "label": "Ano",
      "value": "2024"
    }
  ],
  "cta": {
    "title": "Vamos criar novas possibilidades para a sua marca?",
    "label": "Fale comigo",
    "href": "/contato"
  }
};
