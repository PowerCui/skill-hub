# lib_disk.ps1 - common helpers, dot-sourced by other scripts
# Phase 1 (v1.1.0): parallel+timeout directory sizing, recycle-bin safe delete, deletion log.

function Test-IsAdmin {
  $id = [System.Security.Principal.WindowsIdentity]::GetCurrent()
  $p = New-Object System.Security.Principal.WindowsPrincipal($id)
  return $p.IsInRole([System.Security.Principal.WindowsBuiltInRole]::Administrator)
}

# ---------- deletion log ----------
$script:DDLogPath = $null
function Get-DDLogPath {
  if (-not $script:DDLogPath) {
    $tmp = if ($env:TEMP) { $env:TEMP } else { '.' }
    $script:DDLogPath = Join-Path $tmp ("diskdoctor_" + (Get-Date -Format 'yyyyMMdd_HHmmss') + ".log")
  }
  return $script:DDLogPath
}
function Add-DDLog {
  param([string]$Msg)
  try { Add-Content -Path (Get-DDLogPath) -Value ((Get-Date -Format 'HH:mm:ss') + " " + $Msg) -Encoding UTF8 } catch {}
}

# ---------- directory size: robocopy fast path + runspace parallel fallback + timeout ----------
function Get-DirBytesParallel {
  param([string]$Path, [int]$TimeoutSec = 120)
  if (-not (Test-Path -LiteralPath $Path)) { return 0 }
  # fast path: robocopy /L only lists; summary "Bytes :" line carries the total in bytes
  # (numeric, encoding-safe, no Chinese regex / GBK pitfall).
  try {
    $raw = robocopy $Path $Path /L /S /BYTES /XJ /R:0 /W:0 /NFL /NDL /NJH 2>$null
    foreach ($line in $raw) {
      if ($line -match 'Bytes\s*:\s*(\d+)') { return [long]$Matches[1] }
    }
  } catch {}
  # fallback: runspace-parallel enumeration per top-level subdir (PS 5.1 compatible)
  try {
    $total = 0
    foreach ($f in [System.IO.Directory]::EnumerateFiles($Path, '*', [System.IO.SearchOption]::TopDirectoryOnly)) {
      try { $total += [System.IO.FileInfo]::new($f).Length } catch {}
    }
    $sub = [System.IO.Directory]::GetDirectories($Path)
    if ($sub.Count -eq 0) {
      foreach ($f in [System.IO.Directory]::EnumerateFiles($Path, '*', [System.IO.SearchOption]::AllDirectories)) {
        try { $total += [System.IO.FileInfo]::new($f).Length } catch {}
      }
      return $total
    }
    $pool = [runspacefactory]::CreateRunspacePool(1, [math]::Min(8, $sub.Count))
    $pool.Open()
    $tasks = @()
    foreach ($d in $sub) {
      $ps = [powershell]::Create().AddScript({
        param($p); $s = 0
        foreach ($f in [System.IO.Directory]::EnumerateFiles($p, '*', [System.IO.SearchOption]::AllDirectories)) {
          try { $s += [System.IO.FileInfo]::new($f).Length } catch {}
        }
        $s
      }).AddArgument($d)
      $ps.RunspacePool = $pool
      $tasks += [PSCustomObject]@{ PS = $ps; IH = $ps.BeginInvoke() }
    }
    $timedOut = $false
    foreach ($t in $tasks) {
      if ($t.IH.AsyncWaitHandle.WaitOne($TimeoutSec * 1000)) {
        try { $total += $t.PS.EndInvoke($t.IH) } catch { $timedOut = $true }
      } else { $timedOut = $true }
      try { $t.PS.Dispose() } catch {}
    }
    $pool.Close(); $pool.Dispose()
    if ($timedOut) { Add-DDLog ("SIZE_PARTIAL " + $Path) }
    return $total
  } catch { return 0 }
}

# backward-compatible alias for existing callers
# (scan_disk.ps1, clean_wechat_cache.ps1, clean_uninstall_residue.ps1)
function Get-DirBytesRobocopy { param([string]$Path) return (Get-DirBytesParallel $Path) }

# ---------- recycle bin (recoverable delete) ----------
function Move-ToTrash {
  param([string]$Path)
  try {
    Add-Type -AssemblyName Microsoft.VisualBasic -ErrorAction SilentlyContinue
    $p = $Path
    if ($p.Length -gt 3 -and $p.EndsWith('\')) { $p = $p.Substring(0, $p.Length - 1) }
    if ([System.IO.Directory]::Exists($p)) {
      [Microsoft.VisualBasic.FileIO.FileSystem]::DeleteDirectory($p,
        [Microsoft.VisualBasic.FileIO.UIOption]::DoNothing,
        [Microsoft.VisualBasic.FileIO.RecycleOption]::SendToRecycleBin)
    } else {
      [Microsoft.VisualBasic.FileIO.FileSystem]::DeleteFile($p,
        [Microsoft.VisualBasic.FileIO.UIOption]::DoNothing,
        [Microsoft.VisualBasic.FileIO.RecycleOption]::SendToRecycleBin)
    }
    return $true
  } catch { return $false }
}

# ---------- safe delete (recoverable by default; -Permanent for hard delete) ----------
function Remove-FileSafe {
  param([string]$Path, [switch]$Permanent)
  if ([System.IO.Directory]::Exists($Path)) { return $false }
  if (-not (Test-Path -LiteralPath $Path)) { return $false }
  try {
    [System.IO.File]::SetAttributes($Path, 'Normal')
    if (-not $Permanent) {
      if (Move-ToTrash $Path) { Add-DDLog ("TRASH FILE " + $Path); return $true }
      Add-DDLog ("HARD FILE (recycle unavailable) " + $Path)
    }
    [System.IO.File]::Delete($Path)
    Add-DDLog ("DELETE FILE " + $Path)
    return $true
  } catch {
    Add-DDLog ("FAIL FILE " + $Path)
    return $false
  }
}

function Remove-DirTreeSafe {
  param([string]$Path, [switch]$Permanent)
  if (-not (Test-Path -LiteralPath $Path)) { return 0 }
  $sizeBefore = Get-DirBytesParallel $Path
  # default: move the whole tree to recycle bin in one operation (recoverable, fast)
  if (-not $Permanent) {
    if (Move-ToTrash $Path) {
      Add-DDLog ("TRASH TREE " + $Path + " bytes=" + $sizeBefore)
      return $sizeBefore
    }
    Add-DDLog ("RECYCLE_UNAVAILABLE, hard-deleting " + $Path)
  }
  # hard delete fallback / -Permanent: resilient, divide-and-conquer by depth
  $freed = 0
  $opt = [System.IO.SearchOption]::AllDirectories
  try {
    foreach ($f in [System.IO.Directory]::EnumerateFiles($Path, '*', $opt)) {
      try { $len = [System.IO.FileInfo]::new($f).Length } catch { $len = 0 }
      try {
        [System.IO.File]::SetAttributes($f, 'Normal')
        [System.IO.File]::Delete($f)
        $freed += $len
        Add-DDLog ("DELETE FILE " + $f)
      } catch { Add-DDLog ("FAIL FILE " + $f) }
    }
    foreach ($d in ([System.IO.Directory]::EnumerateDirectories($Path, '*', $opt) | Sort-Object -Descending)) {
      try { [System.IO.Directory]::Delete($d, $false); Add-DDLog ("DELETE DIR " + $d) } catch { Add-DDLog ("FAIL DIR " + $d) }
    }
    try { [System.IO.Directory]::Delete($Path, $false); Add-DDLog ("DELETE DIR " + $Path) } catch {}
  } catch {}
  return $freed
}

function Get-FreeSpaceMB {
  $di = New-Object System.IO.DriveInfo('C')
  return [math]::Round($di.AvailableFreeSpace / 1MB, 1)
}

function Find-WeChatDataRoot {
  $candidates = @('HKCU:\Software\Tencent\WeChat', 'HKLM:\Software\Tencent\WeChat')
  foreach ($k in $candidates) {
    if (Test-Path $k) {
      $v = (Get-ItemProperty $k -Name 'FileSavePath' -ErrorAction SilentlyContinue).FileSavePath
      if ($v -and (Test-Path $v)) {
        return $v
      }
    }
  }
  $doc = [System.Environment]::GetFolderPath('MyDocuments')
  $def = Join-Path $doc 'WeChat Files'
  if (Test-Path $def) {
    return $def
  }
  $def2 = Join-Path $env:LOCALAPPDATA 'WeChat'
  if (Test-Path $def2) {
    return $def2
  }
  return $null
}

function Find-QQDataRoot {
  $doc = [System.Environment]::GetFolderPath('MyDocuments')
  $def = Join-Path $doc 'Tencent Files'
  if (Test-Path $def) {
    return $def
  }
  $def2 = Join-Path $env:LOCALAPPDATA 'Tencent\QQ'
  if (Test-Path $def2) {
    return $def2
  }
  return $null
}
