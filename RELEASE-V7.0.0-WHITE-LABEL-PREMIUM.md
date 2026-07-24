# Portfólio Premium 2026 — v7.0.0

## White Label Premium

Esta versão refatora as áreas de apresentação de projetos para utilizar artes completas como unidade visual.

### Implementado

- Cards do showcase em arte completa, sem reconstrução interna de textos e mockups.
- Listagem dos Case Studies em arte completa.
- Projetos relacionados em arte completa.
- Proporção controlada, sem cortes, com `object-fit: contain`.
- Layout responsivo em duas colunas no desktop e uma coluna em telas menores.
- Páginas internas de Project Details e Case Study preservadas em HTML/React.
- Busca, filtros, navegação e acessibilidade preservados.

### Publicação

Após validação local:

```powershell
npm install
npm run typecheck
npm run lint
npm run build
npm run dev
```

Depois:

```powershell
git add .
git commit -m "Refatora apresentação para o padrão White Label Premium v7.0.0"
git push
```
