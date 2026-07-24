# ETAPA 3.2.1 — Refatoração estrutural da Home

## Objetivo

Retirar a página inicial de `App.tsx` e preparar uma arquitetura organizada para a integração dos Case Studies.

## Alterações realizadas

- Criação de `src/pages/Home/HomePage.tsx`.
- Criação de `src/pages/Home/index.ts`.
- Preparação da pasta `src/pages/Home/sections`.
- Preparação das pastas compartilhadas:
  - `src/components/navigation`
  - `src/components/layout`
- Redução de `App.tsx` para o controle de página atual.
- Preservação do Brand Book.
- Preservação integral do layout e do CSS da Home.
- Backup automático antes das alterações.
- Build de produção validado automaticamente.

## Rotas preservadas

```text
/
 /brand-book
```

## Próxima etapa

ETAPA 3.2.2 — Router central e integração das rotas de Case Studies.