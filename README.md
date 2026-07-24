# Portfólio Premium 2026

Portfólio profissional de **Juraci Morais**, desenvolvido em React, TypeScript e Vite para apresentar projetos, estudos de caso, competências e serviços de desenvolvimento Full Stack Freelancer.

## Recursos

- Página inicial institucional e comercial.
- Catálogo de projetos com páginas dinâmicas.
- Estudos de caso completos.
- Galerias responsivas e mockups premium.
- Central de contato e solicitação de orçamento.
- Gestão local de leads e oportunidades.
- SEO por rota, Open Graph, sitemap e dados estruturados.
- Configuração pronta para GitHub Actions e Netlify.

## Requisitos

- Node.js 22 ou superior.
- npm 10 ou superior.

## Instalação

```bash
npm install
npm run dev
```

## Validação

```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

## Publicação no Netlify

- Build command: `npm run build`
- Publish directory: `dist`
- O arquivo `netlify.toml` já contém build, redirecionamento de SPA, cache e cabeçalhos de segurança.

## Estrutura principal

```text
src/
  components/       Componentes compartilhados
  features/         Módulos de projetos, mídia, cases e leads
  pages/            Páginas públicas e administrativas
  router/           Roteamento da aplicação
  styles/           Estilos globais e por área
public/
  images/           Imagens dos projetos
  manifest.webmanifest
  robots.txt
  sitemap.xml
```

## Versão

**6.1.0 — Revisão final e preparação para publicação**


## Versão atual

**7.0.0 — White Label Premium**
