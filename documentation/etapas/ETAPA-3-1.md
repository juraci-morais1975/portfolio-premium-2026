# ETAPA 3.1 — Infraestrutura dos Case Studies

## Implementado

- Tipagem central dos Case Studies.
- Registro central dos projetos.
- Layout reutilizavel.
- Utilitario de SEO.
- Pagina inicial do White Label Premium.
- Exportacoes centralizadas.
- Backup automatico antes de sobrescrever arquivos.

## Estrutura

```text
src/features/case-studies/
├── components/
│   └── index.ts
├── data/
│   └── caseRegistry.ts
├── pages/
│   ├── CaseStudyLayout.tsx
│   └── WhiteLabelPremium.tsx
├── types/
│   └── CaseStudy.ts
├── utils/
│   └── seo.ts
└── index.ts
```

## Backup

Os arquivos anteriores ficam em:

```text
backups/etapa-3-1/AAAAMMDD-HHMMSS/
```