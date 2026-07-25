# Implementação real — White Label Premium v7.0.0

Esta entrega contém arquivos reais do projeto React e um procedimento seguro para recuperar o diretório `.git` sem criar um histórico separado.

## O que está implementado

- Cards do showcase exibindo artes completas.
- Grade responsiva em duas colunas no desktop e uma coluna em telas menores.
- Capas apresentadas sem recorte por `object-fit: contain`.
- Case Studies e projetos relacionados usando o mesmo padrão visual.
- Busca, filtros, rotas e páginas internas preservados.
- Conteúdo técnico das páginas Project Details e Case Study mantido em HTML/React.

## Por que o `.git` não está dentro do ZIP

O diretório `.git` representa o histórico local do repositório e não deve ser distribuído dentro de atualizações ZIP. O script `RECUPERAR-GIT-E-PRESERVAR-HISTORICO.ps1` clona o repositório oficial e aplica esta versão sobre ele, mantendo o histórico remoto existente.

## Uso recomendado

Execute no PowerShell:

```powershell
powershell -ExecutionPolicy Bypass -File .\RECUPERAR-GIT-E-PRESERVAR-HISTORICO.ps1
```

Depois:

```powershell
npm install
npm run build
git add .
git commit -m "Refatora apresentação para o padrão White Label Premium v7.0.0"
git push
```
