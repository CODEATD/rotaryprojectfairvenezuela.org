param(
  [string]$SshHost = "rotary-cpanel",
  [string]$RemoteDocroot = "public_html",
  [switch]$SkipBuild
)

$ErrorActionPreference = "Stop"

Write-Host "==> 1/5 Verificando proyecto Astro..." -ForegroundColor Cyan
if (-not $SkipBuild) {
  npm run build
  if ($LASTEXITCODE -ne 0) {
    throw "Error en 'npm run build'. Despliegue cancelado."
  }
}

if (-not (Test-Path "dist\index.html")) {
  throw "No se encontró dist\index.html. Ejecuta 'npm run build' primero."
}

$archiveName = "dist_deploy.tar.gz"
if (Test-Path $archiveName) { Remove-Item $archiveName -Force }

Write-Host "==> 2/5 Empaquetando dist/ en $archiveName..." -ForegroundColor Cyan
tar -czf $archiveName -C dist .
if ($LASTEXITCODE -ne 0) {
  throw "Error al crear $archiveName."
}

try {
  Write-Host "==> 3/5 Subiendo paquete por SCP a $SshHost..." -ForegroundColor Cyan
  scp $archiveName "${SshHost}:~/$archiveName"
  if ($LASTEXITCODE -ne 0) {
    throw "Falló la subida por SCP. Verifica que la clave pública esté importada y AUTORIZADA en cPanel -> SSH Access -> Manage SSH Keys."
  }

  Write-Host "==> 4/5 Respaldando y desplegando en ~/$RemoteDocroot (preservando .well-known y .htaccess)..." -ForegroundColor Cyan
  $remoteCmd = @'
set -e
mkdir -p ~/backups
TS=$(date +%Y%m%d_%H%M%S)
if [ -d ~/__DOCROOT__ ]; then
  tar -czf ~/backups/public_html_${TS}.tar.gz -C ~/__DOCROOT__ . 2>/dev/null || true
  ls -1t ~/backups/public_html_*.tar.gz 2>/dev/null | tail -n +4 | xargs -r rm -f
fi
mkdir -p ~/__DOCROOT__
find ~/__DOCROOT__ -mindepth 1 -maxdepth 1 ! -name '.well-known' ! -name '.htaccess' ! -name 'cgi-bin' ! -name 'error_log' -exec rm -rf {} +
tar -xzf ~/__ARCHIVE__ -C ~/__DOCROOT__
rm -f ~/__ARCHIVE__
ls -la ~/__DOCROOT__ | head -n 20
'@
  $remoteCmd = $remoteCmd.Replace('__DOCROOT__', $RemoteDocroot).Replace('__ARCHIVE__', $archiveName) -replace "`r`n", "`n"

  ssh $SshHost $remoteCmd
  if ($LASTEXITCODE -ne 0) {
    throw "Error ejecutando despliegue remoto por SSH."
  }

  Write-Host "==> 5/5 Verificando sitio en vivo (https://rotaryprojectfairvenezuela.org)..." -ForegroundColor Cyan
  try {
    $resp = Invoke-WebRequest -Uri "https://rotaryprojectfairvenezuela.org/" -Method Head -UseBasicParsing -TimeoutSec 15
    Write-Host "    HTTP $($resp.StatusCode) OK — ¡Despliegue completado con éxito!" -ForegroundColor Green
  } catch {
    Write-Warning "El despliegue finalizó, pero la verificación HTTP falló: $($_.Exception.Message)"
  }
} finally {
  if (Test-Path $archiveName) { Remove-Item $archiveName -Force }
}
