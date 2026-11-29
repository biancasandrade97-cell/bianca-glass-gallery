# Redesign visual — Bianca Andrade

## Direção
Trocar o scrapbook claro por uma experiência escura, tecnológica e fluida, usando a paleta oficial da marca, vidro, mesh gradient e movimento. Manter intactos textos, ordem das seções, três rotas, projetos/categorias, links e toda a lógica de acessibilidade e navegação dos cases.

## Implementação
1. **Sistema visual:** remapear os tokens existentes e acrescentar `red`, degradês, vidro, foco amarelo e contraste AA em `src/styles.css`; trocar a fonte de apoio por Lexend sem alterar Anton e Space Mono.
2. **Atmosfera global:** criar fundo fixo com cinco orbes animados, noise sutil, cursor-glow apenas no desktop e header de vidro compacto na rolagem; incluir fallback sem `backdrop-filter` e modo de movimento reduzido.
3. **Componentes:** modernizar tags, botões, filtros, ticker, cartões do Sobre, marcas, contato, rodapé e molduras de imagens; remover fitas, rabiscos, rotações e sombras duras, mantendo símbolos e logos originais.
4. **Movimento:** instalar `framer-motion`; animar título do Hero palavra por palavra, destaque “forma.”, colagem com parallax sutil e revelações escalonadas das seções. Nos cards, adicionar inclinação 3D, luz do cursor, borda em degradê e zoom de imagem.
5. **Cases:** preservar `useCaseViewer`, Radix Dialog, teclado, foco e aria. Animar overlay, painel de vidro, entrada escalonada e transição anterior/próximo; usar `layoutId` compartilhado entre imagem do card e abertura do modal, com fechamento reverso e fallback para movimento reduzido.
6. **Validação:** revisar Home, `/cases` (filtros, mosaico e modal) e `/contato` no navegador em desktop e celular; testar abertura/fechamento, setas, foco, âncoras e reduced motion. Rodar os testes existentes, conferir build e corrigir qualquer erro.
7. **Documentação:** atualizar somente as regras visuais de memória/AGENTS que deixarem de descrever o scrapbook; não alterar dados nem copy.

## Detalhes técnicos
- Animações limitadas a transform, opacity e filter; orbes em camada fixa com `will-change`.
- Sem mudanças em `src/data/*`, `src/config/site.ts`, rotas ou metadados de conteúdo.
- A pasta e os nomes dos componentes atuais serão mantidos para minimizar impacto; suas aparências serão modernizadas.
