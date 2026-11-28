# build_report.ps1 - turn scan_disk.ps1 output into a filled HTML report
# Usage: build_report.ps1 -ScanFile <path> [-OutFile <path>]
param(
  [string]$ScanFile,
  [string]$GreenFile,
  [string]$OutFile = "$env:USERPROFILE\Desktop\C盘空间分析与清理清单.html"
)
$ErrorActionPreference = 'SilentlyContinue'
$tmplPath = Join-Path $PSScriptRoot '..\assets\report_template.html'
$template = [System.IO.File]::ReadAllText((Resolve-Path $tmplPath).Path)
if ($ScanFile) { $scan = [System.IO.File]::ReadAllText($ScanFile) } else { $scan = $input | Out-String }

$total = ''; $free = ''; $pct = ''
$green = New-Object System.Collections.ArrayList
$yellow = New-Object System.Collections.ArrayList
$red = New-Object System.Collections.ArrayList

if ($GreenFile -and (Test-Path $GreenFile)) {
  $greenRaw = [System.IO.File]::ReadAllText($GreenFile)
  foreach ($line in $greenRaw -split "`n") {
    if ($line.Trim() -match '^GREEN\|(.+)$') { [void]$green.Add("$($Matches[1]) <span class='sz'>safe</span>") }
  }
}

$greenPatterns = @('Temp','Logs','Cache','pip','npm','Explorer','DeliveryOptimization','RecycleBin')
foreach ($line in $scan -split "`n") {
  $l = $line.Trim()
  if ($l -match '^TOTAL_GB=(.+)$') { $total = $Matches[1] }
  elseif ($l -match '^FREE_MB=(.+)$') { $free = $Matches[1] }
  elseif ($l -match '^FREE_PCT=(.+)$') { $pct = $Matches[1] }
  elseif ($l -match '^(DIR|FILE)\|(.+)$') {
    $kind = $Matches[1]; $rest = $Matches[2]
    if ($rest -match '^(SYSTEM)\|(.+)$') {
      [void]$red.Add($Matches[2])
    } elseif ($rest -match '^(APP|FILE)\|(.+?)(MB)?\|(.+)$') {
      $sz = if ($Matches[2]) { "$($Matches[2])MB" } else { '0MB' }
      $nm = $Matches[4]
      $isGreen = $false
      foreach ($p in $greenPatterns) { if ($nm -match [regex]::Escape($p)) { $isGreen = $true; break } }
      if ($nm -match 'pagefile|swapfile|hiberfil') { [void]$red.Add("$nm ($sz)") }
      elseif ($isGreen) { [void]$green.Add("$nm <span class='sz'>$sz</span>") }
      else { [void]$yellow.Add("$nm <span class='sz'>$sz</span>") }
    } elseif ($rest -match '^(APP|FILE)\|(.+)$') {
      [void]$yellow.Add($Matches[2])
    }
  }
}

function Format-Items($list) {
  if ($list.Count -eq 0) { return "<div class='empty'>(none)</div>" }
  $s = ''
  foreach ($i in $list) { $s += "<div class='item'>$i</div>" }
  return $s
}

$html = $template
$html = $html.Replace('{{SCAN_TIME}}', [System.DateTime]::Now.ToString('yyyy-MM-dd HH:mm'))
$html = $html.Replace('{{TOTAL_GB}}', $total)
$html = $html.Replace('{{FREE_MB}}', $free)
$html = $html.Replace('{{FREE_PCT}}', $pct)
$html = $html.Replace('{{GREEN_ITEMS}}', (Format-Items $green))
$html = $html.Replace('{{YELLOW_ITEMS}}', (Format-Items $yellow))
$html = $html.Replace('{{RED_ITEMS}}', (Format-Items $red))

[System.IO.File]::WriteAllText($OutFile, $html, [System.Text.Encoding]::UTF8)
Write-Output "REPORT_WRITTEN|$OutFile"
