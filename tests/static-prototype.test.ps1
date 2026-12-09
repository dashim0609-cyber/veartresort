$ErrorActionPreference = 'Stop'
node (Join-Path $PSScriptRoot 'site-audit.cjs')
if ($LASTEXITCODE -ne 0) { throw 'Site audit failed' }
