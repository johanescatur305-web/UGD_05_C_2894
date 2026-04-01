$nodePath = "C:\Program Files\Adobe\Adobe Creative Cloud Experience\libs\node.exe"
$npmCliPath = Join-Path $PSScriptRoot ".tools\npm\package\bin\npm-cli.js"

if (-not (Test-Path $nodePath)) {
  Write-Error "Node tidak ditemukan di: $nodePath"
  exit 1
}

if (-not (Test-Path $npmCliPath)) {
  Write-Error "npm lokal tidak ditemukan di: $npmCliPath"
  exit 1
}

$env:PATH = "C:\Program Files\Adobe\Adobe Creative Cloud Experience\libs;$env:PATH"

& $nodePath $npmCliPath run dev -- --host 127.0.0.1 --port 5173
