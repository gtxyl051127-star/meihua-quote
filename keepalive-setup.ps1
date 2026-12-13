# ============================================================
# 梅花伞 · 开机自启 开关（配合 开机自启设置.bat 使用）
#   -Action on     开启：写启动项 + 立刻拉起看护
#   -Action off    关闭：删启动项 + 结束看护（后端和隧道保持运行）
#   -Action start  只拉起看护（不动启动项），已在跑就不重复
#   -Action status 查看当前状态（默认）
# ------------------------------------------------------------
# 隧道：Cloudflare 命名隧道 meihua -> 永久固定地址 https://api.gtxyl.com
# 看护逻辑在 keepalive.ps1（每 30 秒补后端 / 补隧道）。
# ============================================================
param([ValidateSet('on', 'off', 'start', 'status')][string]$Action = 'status')

$ErrorActionPreference = 'Continue'
$root      = 'D:\梅花伞'
$dataDir   = Join-Path $root 'data'
$log       = Join-Path $dataDir '_keepalive.log'
$script    = Join-Path $root 'keepalive.ps1'
$psExe     = Join-Path $env:WINDIR 'System32\WindowsPowerShell\v1.0\powershell.exe'
$startup   = Join-Path $env:APPDATA 'Microsoft\Windows\Start Menu\Programs\Startup'
$lnk       = Join-Path $startup '梅花伞报价系统.lnk'
$pageUrl   = 'https://gtxyl051127-star.github.io/meihua-quote/'

$cfName    = 'meihua'
$cfConfig  = Join-Path $dataDir 'cloudflared\config.yml'
$publicUrl = 'https://api.gtxyl.com'

function TunnelProcs {
  # 只认「命名隧道」：命令行 run meihua，且不是 --url 临时隧道
  Get-CimInstance Win32_Process -Filter "Name='cloudflared.exe'" -ErrorAction SilentlyContinue |
    Where-Object {
      $_.CommandLine -and
      ($_.CommandLine -match ('\brun\b.*' + [regex]::Escape($cfName))) -and
      ($_.CommandLine -notmatch '--url')
    }
}

function QuickTunnelProcs {
  # 临时的 --url 隧道（trycloudflare.com），只作为备用，不计入正式隧道
  Get-CimInstance Win32_Process -Filter "Name='cloudflared.exe'" -ErrorAction SilentlyContinue |
    Where-Object { $_.CommandLine -and ($_.CommandLine -match '--url') }
}

function KeepaliveProcs {
  # 只认「-File ...\keepalive.ps1」这种真正的看护进程；
  # 命令行里只是提到 keepalive.ps1 的（比如 grep、状态查询）不算。
  Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" -ErrorAction SilentlyContinue |
    Where-Object { $_.CommandLine -and $_.CommandLine -match '-File\s+\S*keepalive\.ps1' }
}

function BackendProcs {
  Get-CimInstance Win32_Process -Filter "Name='node.exe'" -ErrorAction SilentlyContinue |
    Where-Object { $_.CommandLine -and $_.CommandLine -match 'server\.js' }
}

function MakeShortcut {
  $ws = New-Object -ComObject WScript.Shell
  $s  = $ws.CreateShortcut($lnk)
  $s.TargetPath       = $psExe
  $s.Arguments        = '-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "' + $script + '"'
  $s.WorkingDirectory = $root
  $s.WindowStyle      = 7
  $s.Description      = '梅花伞定制报价系统 - 后端与固定地址隧道常驻看护'
  $s.IconLocation     = "$psExe,0"
  $s.Save()
}

function Start-Keepalive {
  if (-not (Test-Path $script)) { Write-Host "  找不到 $script" -ForegroundColor Red; return }
  Start-Process -FilePath $psExe `
    -ArgumentList '-NoProfile', '-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden', '-File', $script `
    -WindowStyle Hidden -WorkingDirectory $root
}

function Show-Status {
  Write-Host ""
  Write-Host "---------------- 当前状态 ----------------" -ForegroundColor Cyan

  if (Test-Path $lnk) {
    Write-Host "  开机自启      : 已开启" -ForegroundColor Green
  } else {
    Write-Host "  开机自启      : 未开启" -ForegroundColor Yellow
  }

  $ka = @(KeepaliveProcs)
  if ($ka.Count -eq 1) {
    Write-Host "  常驻看护      : 运行中 (pid $($ka[0].ProcessId))" -ForegroundColor Green
  } elseif ($ka.Count -gt 1) {
    Write-Host "  常驻看护      : 有 $($ka.Count) 个实例（重复了，建议关掉自启再开一次）" -ForegroundColor Yellow
  } else {
    Write-Host "  常驻看护      : 未运行" -ForegroundColor Yellow
  }

  if ((BackendProcs | Measure-Object).Count -gt 0) {
    Write-Host "  本机后端 8080 : 运行中" -ForegroundColor Green
  } else {
    Write-Host "  本机后端 8080 : 未运行" -ForegroundColor Yellow
  }

  $tp = @(TunnelProcs)
  if ($tp.Count -gt 0) {
    Write-Host "  Cloudflare 隧道: 运行中 ($cfName, pid $($tp[0].ProcessId))" -ForegroundColor Green
  } else {
    Write-Host "  Cloudflare 隧道: 未运行（看护会自动拉起）" -ForegroundColor Yellow
  }

  $qp = @(QuickTunnelProcs)
  if ($qp.Count -gt 0) {
    Write-Host "  临时隧道      : 有 $($qp.Count) 个 --url 实例（备用，可停）" -ForegroundColor DarkGray
  }

  try {
    $r = Invoke-WebRequest "$publicUrl/api/health" -TimeoutSec 12 -UseBasicParsing
    if ($r.StatusCode -eq 200) {
      Write-Host "  公网接口      : 通 ($publicUrl)" -ForegroundColor Green
    }
  } catch {
    Write-Host "  公网接口      : 暂时不通 ($publicUrl)" -ForegroundColor Yellow
    Write-Host "                  （域名解析还没切到 Cloudflare 时这是正常的）" -ForegroundColor DarkGray
  }

  Write-Host ""
  Write-Host "  页面地址      : $pageUrl"
  Write-Host "  接口地址      : $publicUrl"
  Write-Host "  隧道配置      : $cfConfig"
  Write-Host "  看护日志      : $log"
  Write-Host "------------------------------------------" -ForegroundColor Cyan
  Write-Host ""
}

switch ($Action) {
  'on' {
    MakeShortcut
    if (@(KeepaliveProcs).Count -eq 0) { Start-Keepalive }
    Write-Host ""
    Write-Host "  已开启开机自启。以后开机会自动启动后端和隧道，不用再双击任何 bat。" -ForegroundColor Green
  }
  'off' {
    if (Test-Path $lnk) { Remove-Item $lnk -Force; Write-Host "  已删除开机启动项。" -ForegroundColor Green }
    else { Write-Host "  本来就没有开机启动项。" -ForegroundColor Yellow }
    $ka = @(KeepaliveProcs)
    if ($ka.Count -gt 0) {
      $ka | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
      Write-Host "  已结束常驻看护（后端和当前隧道仍在运行）。" -ForegroundColor Green
    }
  }
  'start' {
    $ka = @(KeepaliveProcs)
    if ($ka.Count -ge 1) {
      Write-Host "  常驻看护已在运行 (pid $($ka[0].ProcessId))，不重复启动。" -ForegroundColor Green
    } else {
      Start-Keepalive
      Start-Sleep -Seconds 3
      $ka2 = @(KeepaliveProcs)
      if ($ka2.Count -ge 1) {
        Write-Host "  常驻看护已启动 (pid $($ka2[0].ProcessId))。" -ForegroundColor Green
      } else {
        Write-Host "  启动失败，请检查 $script" -ForegroundColor Red
      }
    }
  }
}
Show-Status
