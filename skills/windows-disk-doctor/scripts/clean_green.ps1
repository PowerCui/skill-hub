# clean_green.ps1 - 绿级安全清理（缓存/临时/日志/回收站）
# 用法：先无参运行列出将清理项 -> 用户确认后加 -Execute 运行
#   -Permanent : 永久删除（硬删 + 清空回收站）；默认=送回收站（可恢复，不清空回收站）
param([switch]$Execute, [switch]$Permanent)
. $PSScriptRoot\lib_disk.ps1
$ErrorActionPreference = 'SilentlyContinue'
$targets = @(
  "$env:LOCALAPPDATA\Temp",
  "$env:LOCALAPPDATA\pip\cache",
  "$env:LOCALAPPDATA\npm-cache",
  "$env:LOCALAPPDATA\Microsoft\Windows\Explorer",
  'C:\Windows\Temp',
  'C:\Windows\Logs',
  'C:\ProgramData\Package Cache',
  'C:\Windows\ServiceProfiles\NetworkService\AppData\Local\Microsoft\Windows\DeliveryOptimization\Cache'
)
$found = @()
foreach ($t in $targets) { if (Test-Path $t) { $found += $t } }
Write-Output "=== GREEN cleanup targets (cache/temp/log, auto-rebuilt by system, safe) ==="
foreach ($t in $found) { Write-Output "GREEN|$t" }
Write-Output "GREEN|RecycleBin(C:)"
if (-not $Execute) {
  Write-Output "DRYRUN_DONE_confirm_then_add_-Execute"
  exit
}
$di = New-Object System.IO.DriveInfo('C'); $before = $di.AvailableFreeSpace
$freed = 0
foreach ($t in $found) {
  $freed += (Remove-DirTreeSafe $t -Permanent:$Permanent)
}
if ($Permanent) {
  # 永久模式才清空回收站；可恢复模式保留回收站以便回查
  try { Clear-RecycleBin -DriveLetter C -Force -ErrorAction SilentlyContinue } catch {}
}
$di = New-Object System.IO.DriveInfo('C'); $after = $di.AvailableFreeSpace
Write-Output ("EXECUTED|FreedMB=" + [math]::Round($freed/1MB,1) + "|BeforeMB=" + [math]::Round($before/1MB,1) + "|AfterMB=" + [math]::Round($after/1MB,1))
Write-Output ("CLEANED_LOG|" + (Get-DDLogPath))
