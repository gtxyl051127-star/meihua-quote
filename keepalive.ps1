# ============================================================
# 梅花伞 · 常驻看护（开机自启用）
# ------------------------------------------------------------
# 每 30 秒检查一次，缺什么补什么：
#   1) 后端 node server.js 没在跑      -> 拉起来
#   2) cloudflared 命名隧道没在跑      -> 拉起来（隧道名 meihua）
#   3) 隧道在、DNS 也生效、但公网打不通 -> 杀掉重连
#
# 架构：Cloudflare 命名隧道（永久固定地址）
#   https://api.gtxyl.com  ->  cloudflared -> 本机 http://127.0.0.1:8080
#   隧道名 meihua，配置 data\cloudflared\config.yml，凭据 data\cloudflared\meihua.json
#   前提：gtxyl.com 的 NS 已指向 Cloudflare（colette / sage.ns.cloudflare.com）
#
# 注意：DNS 还没切换时，公网地址打不通是正常的，这里会自动跳过公网检查，
#       只记一条提示，不会反复重启隧道。
#
# 日志：D:\梅花伞\data\_keepalive.log（超过 1MB 自动截断）
# 停止：双击「开机自启设置.bat」选 2，或在任务管理器结束 powershell.exe
# ============================================================
$ErrorActionPreference = 'Continue'

$root    = 'D:\梅花伞'
$dataDir = Join-Path $root 'data'
$log     = Join-Path $dataDir '_keepalive.log'
$nodeExe = 'D:\node.exe'

$cfExe    = Join-Path $dataDir 'cloudflared.exe'
$cfConfig = Join-Path $dataDir 'cloudflared\config.yml'
$cfName   = 'meihua'
$cfLog    = Join-Path $dataDir 'cf_tunnel.log'
$cfOut    = Join-Path $dataDir '_ka_cf.out'
$cfErr    = Join-Path $dataDir '_ka_cf.err'
$beOut    = Join-Path $dataDir '_ka_be.out'
$beErr    = Join-Path $dataDir '_ka_be.err'

$publicHost = 'api.gtxyl.com'
$publicUrl  = "https://$publicHost"

function W($m) {
  Add-Content -Path $log -Value ("$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')  $m") -Encoding utf8 -ErrorAction SilentlyContinue
}

function TrimLog {
  if ((Test-Path $log) -and ((Get-Item $log).Length -gt 1048576)) {
    $tail = Get-Content $log -Tail 300 -ErrorAction SilentlyContinue
    Set-Content -Path $log -Value $tail -Encoding utf8 -ErrorAction SilentlyContinue
  }
}

function BackendProc {
  Get-CimInstance Win32_Process -Filter "Name='node.exe'" -ErrorAction SilentlyContinue |
    Where-Object { $_.CommandLine -and $_.CommandLine -match 'server\.js' }
}

# 只认「命名隧道」进程：命令行里有 run meihua，且不是 --url 的临时隧道
function TunnelProc {
  Get-CimInstance Win32_Process -Filter "Name='cloudflared.exe'" -ErrorAction SilentlyContinue |
    Where-Object {
      $_.CommandLine -and
      ($_.CommandLine -match ('\brun\b.*' + [regex]::Escape($cfName))) -and
      ($_.CommandLine -notmatch '--url')
    }
}

function Start-Backend {
  if (-not (Test-Path $nodeExe)) { W "ERROR 找不到 $nodeExe，无法启动后端"; return $false }
  W "后端没在跑 -> 启动 node server.js"
  try {
    Start-Process -FilePath $nodeExe -ArgumentList 'server.js' -WorkingDirectory $root `
      -WindowStyle Hidden -RedirectStandardOutput $beOut -RedirectStandardError $beErr | Out-Null
  } catch { W "后端启动失败: $($_.Exception.Message)"; return $false }
  for ($i = 0; $i -lt 20; $i++) {
    Start-Sleep -Seconds 1
    try {
      $r = Invoke-WebRequest 'http://127.0.0.1:8080/api/health' -TimeoutSec 3 -UseBasicParsing
      if ($r.StatusCode -eq 200) { W "后端已就绪（127.0.0.1:8080）"; return $true }
    } catch { }
  }
  W "后端进程起来了，但本机健康检查没通过（可能端口被占）"
  return $false
}

function Start-Tunnel {
  if (-not (Test-Path $cfExe))    { W "ERROR 找不到 $cfExe"; return $false }
  if (-not (Test-Path $cfConfig)) { W "ERROR 找不到 $cfConfig"; return $false }

  Remove-Item $cfOut, $cfErr -Force -ErrorAction SilentlyContinue
  $before = 0
  if (Test-Path $cfLog) { $before = (Get-Item $cfLog).Length }

  W "隧道没在跑 -> 启动 cloudflared 命名隧道 $cfName"
  try {
    $p = Start-Process -FilePath $cfExe `
          -ArgumentList @('tunnel', '--config', $cfConfig, 'run', $cfName) `
          -WindowStyle Hidden -RedirectStandardOutput $cfOut -RedirectStandardError $cfErr -PassThru
  } catch {
    W "cloudflared 启动失败: $($_.Exception.Message)"
    return $false
  }

  # 等隧道注册成功（最多 25 秒）
  for ($i = 0; $i -lt 25; $i++) {
    Start-Sleep -Seconds 1
    $hit = $false
    foreach ($f in @($cfOut, $cfErr)) {
      if (Test-Path $f) {
        $c = Get-Content $f -Raw -ErrorAction SilentlyContinue
        if ($c -and ($c -match 'Registered tunnel connection|Connection registered')) { $hit = $true }
      }
    }
    if (-not $hit -and (Test-Path $cfLog)) {
      try {
        $fs = [System.IO.File]::Open($cfLog, 'Open', 'Read', 'ReadWrite')
        if ($fs.Length -gt $before) {
          $fs.Position = $before
          $sr = New-Object System.IO.StreamReader($fs)
          $c = $sr.ReadToEnd(); $sr.Close(); $fs.Close()
          if ($c -match 'Registered tunnel connection|Connection registered') { $hit = $true }
        } else { $fs.Close() }
      } catch { }
    }
    if ($hit) {
      W "隧道已注册 (cloudflared pid=$($p.Id))  $publicUrl -> 127.0.0.1:8080"
      return $true
    }
    if ($p.HasExited) { break }
  }

  $e = ''
  foreach ($f in @($cfErr, $cfOut)) {
    if (Test-Path $f) { $e += (Get-Content $f -Raw -ErrorAction SilentlyContinue) }
  }
  $e = (($e) -replace '\s+', ' ').Trim()
  if ($e.Length -gt 240) { $e = $e.Substring(0, 240) }
  if (-not $p.HasExited) {
    W "cloudflared 起来了但没等到注册成功，先留着观察。输出: $e"
    return $true
  }
  W "cloudflared 退出（pid=$($p.Id)）: $e"
  return $false
}

function DnsReady {
  try {
    $a = Resolve-DnsName $publicHost -Type A -ErrorAction Stop
    return (@($a | Where-Object { $_.Type -in 'A', 'CNAME' }).Count -gt 0)
  } catch { return $false }
}

function PublicOk {
  try {
    $r = Invoke-WebRequest "$publicUrl/api/health" -TimeoutSec 12 -UseBasicParsing
    return ($r.StatusCode -eq 200)
  } catch { return $false }
}

# ------------------------------------------------------------
$fail       = 0
$pubMiss    = 0
$cycle      = 0
$dnsWarned  = $false
W "================ keepalive 启动  pid=$PID  隧道=$cfName  地址=$publicUrl ================"

while ($true) {
  $cycle++
  TrimLog

  # ---------- 1) 后端 ----------
  if (-not (BackendProc)) { Start-Backend | Out-Null }

  # ---------- 2) 隧道 ----------
  $tun = @(TunnelProc)
  if ($tun.Count -eq 0) {
    if (Start-Tunnel) {
      $fail = 0
      $pubMiss = 0
    } else {
      $fail++
      $backoff = switch ($fail) { 1 { 30 } 2 { 60 } 3 { 120 } default { 180 } }
      W "隧道启动失败第 $fail 次，${backoff}s 后再试"
      Start-Sleep -Seconds $backoff
      continue
    }
  } elseif ($tun.Count -gt 1) {
    # 重复实例只留一个（保留最早的，其余杀掉）
    $extra = $tun | Sort-Object CreationDate | Select-Object -Skip 1
    $extra | ForEach-Object {
      W "发现重复的 cloudflared 实例 pid=$($_.ProcessId) -> 结束"
      Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue
    }
  }

  # ---------- 3) 公网可达性（每 3 轮 ≈ 90 秒一次）----------
  if (($cycle % 3) -eq 0) {
    if (-not (DnsReady)) {
      if (-not $dnsWarned) {
        W "DNS 还没切到 Cloudflare（$publicHost 无解析记录）-> 暂时跳过公网检查。请到 Bluehost 把 NS 改成 colette.ns.cloudflare.com / sage.ns.cloudflare.com"
        $dnsWarned = $true
      }
      $pubMiss = 0
    } else {
      if ($dnsWarned) { W "DNS 已生效（$publicHost 有解析记录）"; $dnsWarned = $false }
      if (PublicOk) {
        if ($pubMiss -gt 0) { W "公网已恢复" }
        $pubMiss = 0
      } else {
        $pubMiss++
        W "公网健康检查失败（连续 $pubMiss 次）"
        if ($pubMiss -ge 3) {
          W "隧道假活 -> 杀掉重连"
          $tun | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
          $pubMiss = 0
          Start-Sleep -Seconds 5
          continue
        }
      }
    }
  }

  Start-Sleep -Seconds 30
}
