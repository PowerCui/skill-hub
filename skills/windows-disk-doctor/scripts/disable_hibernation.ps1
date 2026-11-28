# disable_hibernation.ps1 - 关闭/删除休眠文件 hiberfil.sys（释放数 GB，可逆）
# 用法：先无参查看状态 -> 用户确认后加 -Execute 运行
param([switch]$Execute)
. $PSScriptRoot\lib_disk.ps1
$hp = 'C:\hiberfil.sys'
if (Test-Path $hp) {
  $sz = [math]::Round([System.IO.FileInfo]::new($hp).Length / 1GB, 2)
  Write-Output "HIBER_EXISTS|${sz}GB"
} else {
  Write-Output "HIBER_ABSENT"
}
if (-not $Execute) {
  Write-Output "DRYRUN_hibernation_off_is_reversible (restore: powercfg /h on). confirm_then_add_-Execute"
  exit
}
$res = powercfg /h off 2>&1
Write-Output "POWERCFG_EXIT=$LASTEXITCODE"
if (-not (Test-Path $hp)) { Write-Output "HIBER_REMOVED" } else { Write-Output "HIBER_STILL_PRESENT" }
