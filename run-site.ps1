$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $projectRoot

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "Node.js nao encontrado. Instale uma versao Node.js suportada (24 ou superior)." -ForegroundColor Red
    exit 1
}

if (-not (Get-Command corepack -ErrorAction SilentlyContinue)) {
    Write-Host "Corepack nao encontrado. Atualize ou instale o Node.js." -ForegroundColor Red
    exit 1
}

if (-not (Test-Path "node_modules\.bin\next.cmd")) {
    Write-Host "Instalando dependencias..." -ForegroundColor Cyan
    corepack pnpm@10 install --config.engine-strict=false
    if ($LASTEXITCODE -ne 0) {
        exit $LASTEXITCODE
    }
}

Write-Host "Iniciando o site em http://localhost:3000" -ForegroundColor Green
corepack pnpm@10 dev
