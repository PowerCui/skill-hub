# clean_browser_cache.ps1 - clean Chrome/Edge/Firefox browser caches (green tier, auto-rebuilt by browsers)
# Phase 2 (v1.2.0): new script.
# Usage: run without args to detect & list -> after user confirms, add -Execute to clean.
param([switch]$Execute)
. $PSScriptRoot\lib_disk.ps1
$ErrorActionPreference = 'SilentlyContinue'
$la = if ($env:LOCALAPPDATA) { $env:LOCALAPPDATA } else { '' }
$cacheRoots = @(
  @{Name='Chrome'; Path=Join-Path $la 'Google\Chrome\User Data'},
  @{Name='Edge';   Path=Join-Path $la 'Microsoft\Edge\User Data'},
  @{Name='Firefox';Path=Join-Path $la 'Mozilla\Firefox\Profiles'}
)
$cacheSubdirs = @('Cache','Cache2','GPUCache','Media Cache','Code Cache','Service Worker\CacheStorage','thumbnails')
$found = @()
foreach ($b in $cacheRoots) {
  if (-not (Test-Path -LiteralPath $b.Path)) { continue }
  foreach ($p in [System.IO.Directory]::GetDirectories($b.Path)) {
    $pname = [System.IO.Path]::GetFileName($p)
    foreach ($sub in $cacheSubdirs) {
      $c = Join-Path $p $sub
      if (Test-Path -LiteralPath $c) {
        $sz = Get-DirBytesRobocopy $c
        $found += [PSCustomObject]@{Browser=$b.Name; Profile=$pname; Size=$sz; Path=$c}
      }
    }
  }
}
if ($found.Count -eq 0) { Write-Output "NO_BROWSER_CACHE_FOUND"; exit }
Write-Output "TIP|close browser apps before cleaning for best result"
Write-Output "=== Browser cache (green: safe, browsers rebuild automatically) ==="
$total = 0
foreach ($f in $found) {
  Write-Output "BCACHE|$($f.Browser)|$($f.Profile)|$([math]::Round($f.Size/1MB,1))MB|$($f.Path)"
  $total += $f.Size
}
Write-Output "BCACHE_TOTAL_MB=$([math]::Round($total/1MB,1))"
if (-not $Execute) { Write-Output "DRYRUN_confirm_then_add_-Execute"; exit }
$actual = 0
foreach ($f in $found) { $actual += (Remove-DirTreeSafe $f.Path) }
Write-Output "EXECUTED|FreedMB=$([math]::Round($actual/1MB,1))"
Write-Output ("CLEANED_LOG|" + (Get-DDLogPath))
