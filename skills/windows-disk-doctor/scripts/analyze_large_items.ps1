# analyze_large_items.ps1 - find largest files / directories (yellow suggestion, report only, never auto-delete)
# Phase 2 (v1.2.0): new script. Default scope C:\Users. Excludes red-zone items.
param([string]$Scope='C:\Users', [int]$TopFiles=50, [int]$TopDirs=20)
. $PSScriptRoot\lib_disk.ps1
$ErrorActionPreference = 'SilentlyContinue'
if (-not (Test-Path -LiteralPath $Scope)) { Write-Output "SCOPE_MISSING=$Scope"; exit }
$redDirs = @('Windows','Program Files','Program Files (x86)','ProgramData','$Recycle.Bin','System Volume Information','Recovery','Boot','EFI','MSOCache','PerfLogs')
$redFiles = @('pagefile.sys','swapfile.sys','hiberfil.sys')
function Is-Red($p) {
  $n = [System.IO.Path]::GetFileName($p)
  if ($redFiles -contains $n) { return $true }
  foreach ($r in $redDirs) { if ($p -like "*\$r" -or $p -like "*\$r\*") { return $true } }
  return $false
}
# --- TOP N files (bounded min-heap by replacement, avoids loading millions of entries into memory) ---
$heap = New-Object System.Collections.ArrayList
foreach ($f in [System.IO.Directory]::EnumerateFiles($Scope,'*',[System.IO.SearchOption]::AllDirectories)) {
  if (Is-Red $f) { continue }
  try { $len=[System.IO.FileInfo]::new($f).Length } catch { continue }
  if ($heap.Count -lt $TopFiles) {
    [void]$heap.Add([PSCustomObject]@{Size=$len; Path=$f})
    if ($heap.Count -eq $TopFiles) { $heap = $heap | Sort-Object Size -Descending }
  } else {
    if ($len -gt $heap[-1].Size) {
      $heap[$heap.Count-1] = [PSCustomObject]@{Size=$len; Path=$f}
      $heap = $heap | Sort-Object Size -Descending
    }
  }
}
Write-Output "=== LARGE_FILES_TOP$($TopFiles) (yellow suggestion, DO NOT auto-delete) ==="
foreach ($f in ($heap | Sort-Object Size -Descending)) {
  Write-Output "LARGE_FILE|$([math]::Round($f.Size/1MB,1))MB|$($f.Path)"
}
# --- TOP N directories (sum of sizes under each top-level subdir) ---
Write-Output "=== LARGE_DIRS_TOP$($TopDirs) (sum of sizes) ==="
$dirSizes = New-Object System.Collections.ArrayList
foreach ($d in [System.IO.Directory]::GetDirectories($Scope)) {
  if (Is-Red $d) { continue }
  [void]$dirSizes.Add([PSCustomObject]@{Size=(Get-DirBytesParallel $d); Path=$d})
}
foreach ($d in ($dirSizes | Sort-Object Size -Descending | Select-Object -First $TopDirs)) {
  Write-Output "LARGE_DIR|$([math]::Round($d.Size/1MB,1))MB|$($d.Path)"
}
