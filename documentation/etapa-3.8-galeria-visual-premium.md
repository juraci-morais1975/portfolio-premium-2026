# ETAPA 3.8 — Galeria Visual Premium e Mídias dos Projetos

## Implementação

- Galeria dinâmica compartilhada pelas páginas de projetos e Case Studies.
- Imagem principal, miniaturas, navegação anterior/próxima e contador.
- Lightbox em tela cheia com fechamento por botão, clique externo ou tecla Escape.
- Navegação por teclado com as setas esquerda e direita.
- Tipagem preparada para imagens e vídeos com poster.
- Capas visuais individuais e quatro mídias iniciais para cada projeto.
- Estado vazio preparado para projetos sem mídia.
- Layout responsivo para desktop, tablet e celular.

## Organização das mídias

`public/images/projects/<slug>/`

Arquivos iniciais:

- `cover.svg`
- `desktop-01.svg`
- `dashboard.svg`
- `mobile.svg`
- `details.svg`

As artes iniciais são vetoriais e podem ser substituídas por capturas reais mantendo os mesmos nomes ou alterando apenas os dados centralizados do projeto.

## Validação

- ESLint
- TypeScript
- build de produção Vite
- versão 3.8.0
