# scan_disk.ps1 - read-only scan of a drive's top-level usage, structured ASCII output (deletes nothing)
# Phase 2 (v1.2.0): added -Drive param for multi-drive support; emits RESCUE_NEEDED when free < 10% (for rescue mode).
param([string]$Drive='C')
try { . "$PSScriptRoot\lib_disk.ps1" } catch { Write-Output "LIB_LOAD_ERR=$($_.Exception.Message)" }
$ErrorActionPreference = 'SilentlyContinue'
$root = $Drive + ':\'
if (-not (Test-Path -LiteralPath $root)) { Write-Output "DRIVE_MISSING=$Drive"; exit }
$systemDirs = @('Windows','Program Files','Program Files (x86)','ProgramData','Users','PerfLogs','Documents and Settings','$Recycle.Bin','System Volume Information','Recovery','Boot','ESD','Intel','Dell','MSOCache')
$di = New-Object System.IO.DriveInfo($Drive)
Write-Output "=== DRIVE_SCAN ==="
Write-Output "DRIVE=$Drive"
Write-Output "TOTAL_GB=$([math]::Round($di.TotalSize/1GB,2))"
Write-Output "FREE_MB=$([math]::Round($di.AvailableFreeSpace/1MB,1))"
Write-Output "FREE_PCT=$([math]::Round($di.AvailableFreeSpace/$di.TotalSize*100,2))"
Write-Output "IS_ADMIN=$(Test-IsAdmin)"
$freePct = [math]::Round($di.AvailableFreeSpace/$di.TotalSize*100,2)
if ($freePct -lt 10) { Write-Output "RESCUE_NEEDED" }
foreach ($item in [System.IO.Directory]::GetFileSystemEntries($root)) {
  $name = [System.IO.Path]::GetFileName($item)
  if ([System.IO.Directory]::Exists($item)) {
    if ($systemDirs -contains $name) { Write-Output "DIR|SYSTEM|$name"; continue }
    $sz = Get-DirBytesRobocopy $item
    Write-Output "DIR|APP|$([math]::Round($sz/1MB,1))MB|$name"
  } else {
    try { $len = [System.IO.FileInfo]::new($item).Length } catch { $len = 0 }
    Write-Output "FILE|$([math]::Round($len/1MB,1))MB|$name"
  }
}
$w = Find-WeChatDataRoot; $q = Find-QQDataRoot
Write-Output "WECHAT_ROOT=$w"; Write-Output "QQ_ROOT=$q"
