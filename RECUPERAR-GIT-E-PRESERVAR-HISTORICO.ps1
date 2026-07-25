param(
    [string]$ProjectPath = "C:\Users\trabalho\projetos\portfolio-premium-2026",
    [string]$RepositoryUrl = "https://github.com/juraci-morais1975/portfolio-premium-2026.git"
)

$ErrorActionPreference = "Stop"

function Write-Step([string]$Message) {
    Write-Host "`n==> $Message" -ForegroundColor Cyan
}

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    throw "O Git não está instalado ou não está disponível no PATH."
}

$project = [System.IO.Path]::GetFullPath($ProjectPath).TrimEnd('\')
if (-not (Test-Path -LiteralPath $project)) {
    throw "Pasta do projeto não encontrada: $project"
}

$parent = Split-Path -Parent $project
$name = Split-Path -Leaf $project
$timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
$backup = Join-Path $parent "$name-BACKUP-$timestamp"
$temp = Join-Path $parent "$name-GIT-RECOVERY-$timestamp"

Write-Step "Verificando o estado atual"
if (Test-Path -LiteralPath (Join-Path $project ".git")) {
    Write-Host "A pasta atual já possui .git. Nenhuma recuperação é necessária." -ForegroundColor Green
    Set-Location $project
    git remote -v
    git status
    exit 0
}

Write-Step "Clonando o repositório oficial para recuperar o histórico"
git clone $RepositoryUrl $temp
if ($LASTEXITCODE -ne 0) {
    throw "Não foi possível clonar o repositório. Verifique a internet e a autenticação do GitHub."
}

Write-Step "Limpando a cópia de trabalho clonada sem remover o histórico .git"
Get-ChildItem -LiteralPath $temp -Force |
    Where-Object { $_.Name -ne ".git" } |
    Remove-Item -Recurse -Force

Write-Step "Aplicando os arquivos reais da versão atual sobre o repositório clonado"
$robocopyArgs = @(
    $project,
    $temp,
    "/E",
    "/COPY:DAT",
    "/DCOPY:DAT",
    "/R:2",
    "/W:2",
    "/XD", ".git", "node_modules", "dist",
    "/NFL", "/NDL", "/NJH", "/NJS", "/NP"
)
& robocopy @robocopyArgs | Out-Null
if ($LASTEXITCODE -gt 7) {
    throw "Falha ao copiar os arquivos do projeto. Código do Robocopy: $LASTEXITCODE"
}

Write-Step "Criando backup da pasta atual"
Set-Location $parent
Rename-Item -LiteralPath $project -NewName (Split-Path -Leaf $backup)

Write-Step "Ativando a nova pasta com o histórico preservado"
Rename-Item -LiteralPath $temp -NewName $name
Set-Location $project

Write-Step "Conferindo o repositório recuperado"
git remote set-url origin $RepositoryUrl
git remote -v
git status

Write-Host "`nRECUPERAÇÃO CONCLUÍDA." -ForegroundColor Green
Write-Host "Histórico Git preservado a partir do repositório oficial." -ForegroundColor Green
Write-Host "Backup criado em: $backup" -ForegroundColor Yellow
Write-Host "`nPróximos comandos:" -ForegroundColor Cyan
Write-Host "npm install"
Write-Host "npm run build"
Write-Host "git add ."
Write-Host 'git commit -m "Refatora apresentação para o padrão White Label Premium v7.0.0"'
Write-Host "git push"
