# clean_windows_update_cache.ps1 - clean Windows Update download cache (green tier, pause service -> clean -> resume)
# Phase 2 (v1.2.0): new script. Requires administrator.
# Download is system-managed cache; hard-delete (not recycle bin) is appropriate here.
# Usage: run without args to detect -> after user confirms, add -Execute to clean.
param([switch]$Execute)
. $PSScriptRoot\lib_disk.ps1
$ErrorActionPreference = 'SilentlyContinue'
if (-not (Test-IsAdmin)) { Write-Output "NEED_ADMIN"; exit }
$dl = 'C:\Windows\SoftwareDistribution\Download'
if (-not (Test-Path -LiteralPath $dl)) { Write-Output "WU_DOWNLOAD_ABSENT"; exit }
$sz = Get-DirBytesRobocopy $dl
Write-Output "WU_CACHE|$([math]::Round($sz/1MB,1))MB|$dl"
if (-not $Execute) {
  Write-Output "DRYRUN_windows_update_download_cache_is_safe (service paused then restarted). confirm_then_add_-Execute"
  exit
}
net stop wuauserv 2>&1 | Out-Null; Write-Output "WU_SERVICE_STOPPED"
$freed = 0; $opt = [System.IO.SearchOption]::AllDirectories
foreach ($f in [System.IO.Directory]::EnumerateFiles($dl, '*', $opt)) {
  try { $len=[System.IO.FileInfo]::new($f).Length } catch { $len=0 }
  try { [System.IO.File]::SetAttributes($f,'Normal'); [System.IO.File]::Delete($f); $freed+=$len; Add-DDLog ("DELETE FILE "+$f) } catch { Add-DDLog ("FAIL FILE "+$f) }
}
foreach ($d in ([System.IO.Directory]::EnumerateDirectories($dl,'*',$opt) | Sort-Object -Descending)) {
  try { [System.IO.Directory]::Delete($d,$false); Add-DDLog ("DELETE DIR "+$d) } catch { Add-DDLog ("FAIL DIR "+$d) }
}
Write-Output "WU_CLEANED_FREED_MB=$([math]::Round($freed/1MB,1))"
net start wuauserv 2>&1 | Out-Null; Write-Output "WU_SERVICE_STARTED"
Write-Output ("CLEANED_LOG|" + (Get-DDLogPath))
