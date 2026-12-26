# Renders every page listed in <OutDir>\jobs.txt to PNG with Microsoft Edge headless.
# Usage: powershell -File render-social.ps1 -OutDir <folder written by social-kit.cjs> [-Only <substring>]
param([Parameter(Mandatory = $true)][string]$OutDir, [string]$Only = '')
$edge = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
$profileDir = Join-Path $env:TEMP 'kreativid-social-edge'
$jobLines = Get-Content (Join-Path $OutDir 'jobs.txt')
foreach ($jobLine in $jobLines) {
  if ($Only -and ($jobLine -notlike "*$Only*")) { continue }
  $parts = $jobLine -split '\|'
  $htmlPath = Join-Path $OutDir ('src\' + $parts[0])
  $pngPath = Join-Path $OutDir ($parts[1] -replace '/', '\')
  New-Item -ItemType Directory -Force (Split-Path $pngPath) | Out-Null
  if (Test-Path $pngPath) { Remove-Item $pngPath -Force }
  $url = 'file:///' + (($htmlPath -replace '\\', '/') -replace ' ', '%20')
  $edgeArgs = @('--headless=new', '--disable-gpu', '--no-first-run', "--user-data-dir=`"$profileDir`"", '--hide-scrollbars',
    '--allow-file-access-from-files', "--window-size=$($parts[2]),$($parts[3])", '--virtual-time-budget=5000',
    "--screenshot=`"$pngPath`"", $url)
  Start-Process -FilePath $edge -ArgumentList $edgeArgs -Wait -NoNewWindow
  if (Test-Path $pngPath) { Write-Output "ok  $($parts[1])" } else { Write-Output "ERR $($parts[1])" }
}
