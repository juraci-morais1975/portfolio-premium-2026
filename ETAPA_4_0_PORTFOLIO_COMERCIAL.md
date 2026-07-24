# ETAPA 4.0 — Portfólio Comercial

Status da entrega: implementada e validada.

## Implementações

- Camada comercial integrada às páginas dinâmicas dos projetos.
- Benefícios orientados ao negócio.
- Indicadores de qualidade e confiança.
- CTA comercial personalizado com o nome de cada projeto.
- Solicitação de orçamento por e-mail com assunto e mensagem preenchidos.
- Compartilhamento da solicitação pelo WhatsApp.
- Bloco de contato responsivo.
- Estrutura modular em `src/features/project-commercial`.
- Preservação das etapas 3.5 a 3.9.
- Versão do projeto atualizada para 4.0.0.

## Validação

Executar:

```bash
npm install
npm run build
npm run dev
```

Acesse qualquer página em `/projetos/:slug` para revisar a nova camada comercial.

## Registro técnico da entrega

- Compilação TypeScript (`tsc -b`): aprovada, sem erros.
- A geração local do `dist` deve ser executada no Windows com `npm install` e `npm run build`, pois o `node_modules` recebido contém binários da plataforma Windows e não o binding nativo Linux usado neste ambiente de validação.
