# Portfólio Premium 2026 — V7.1.0 Capturas Reais

## Implementado
- Integração de capturas reais em 7 projetos.
- Capas premium geradas exclusivamente a partir das interfaces reais.
- Galerias em WebP para páginas de detalhes e Case Studies.
- White Label Premium, White Label Economy, AdriJu Mov, AdriJu Utilidades, Portfólio Premium, Zanchetta Marmitaria e Landing Pages Premium.
- Cards principais configurados para usar capas WebP reais.

## Validação
- TypeScript (`tsc -b`) validado sem erros.
- A compilação final do Vite deve ser executada no Windows após `npm install`, pois o ambiente de empacotamento Linux não possui o binding nativo opcional correspondente ao pacote Rolldown presente no lockfile do projeto.

## Comandos no Windows
```powershell
npm install
npm run build
npm run dev
```
