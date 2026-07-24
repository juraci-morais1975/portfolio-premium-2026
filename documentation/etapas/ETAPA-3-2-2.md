# ETAPA 3.2.2 — Router central e integração dos Case Studies

## Objetivo

Centralizar o controle de rotas do Portfolio Premium 2026 e disponibilizar os Case Studies por URLs próprias.

## Estrutura criada

```text
src/
├── router/
│   ├── AppRouter.tsx
│   └── index.ts
├── pages/
│   ├── Cases/
│   │   ├── CasesPage.tsx
│   │   ├── CaseStudyPage.tsx
│   │   └── index.ts
│   └── NotFound/
│       ├── NotFoundPage.tsx
│       └── index.ts
└── styles/
    └── case-studies.css
```

## Rotas homologadas

```text
/
 /brand-book
 /cases
 /cases/white-label-premium
 /cases/:slug
```

Endereços inexistentes exibem a página 404.

## Decisões técnicas

- Router próprio, sem nova dependência.
- Normalização de barra final.
- Rota dinâmica baseada no `caseRegistry`.
- Tratamento de case inexistente.
- SEO individual preservado no `CaseStudyLayout`.
- Estilos responsivos exclusivos para Case Studies.
- Backup e build automáticos.

## Próxima etapa

ETAPA 3.3 — Desenvolvimento visual completo do Case Study White Label Premium.