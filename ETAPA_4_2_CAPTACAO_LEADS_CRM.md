# ETAPA 4.2 — Captação de Leads e CRM Comercial

Versão oficial: 4.2.0

## Implementações

- Registro automático das solicitações validadas no formulário de contato.
- Protocolo comercial único para cada lead.
- Origem, projeto de interesse, solução, investimento e data de criação.
- Status: Novo, Em análise, Contatado, Proposta enviada, Em negociação, Convertido e Encerrado.
- Prioridades: Baixa, Média e Alta.
- Central administrativa em `/admin/leads`.
- Indicadores, busca, filtros, detalhes, observações internas e exclusão.
- Contato direto por e-mail e WhatsApp.
- Exportação CSV das oportunidades filtradas.
- Persistência local no navegador, preparada para futura substituição por Firebase/CRM remoto.

## Observação técnica

Nesta etapa, os dados são armazenados no `localStorage` do navegador. Isso permite homologar todo o fluxo comercial sem credenciais externas. A arquitetura em `src/features/leads` centraliza a persistência para facilitar uma futura integração com Firebase ou API.
