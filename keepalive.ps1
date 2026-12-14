# ============================================================
# 梅花伞 · 常驻看护（开机自启用）
# ------------------------------------------------------------
# 每 30 秒检查一次，缺什么补什么：
#   1) 后端 node server.js 没在跑        -> 拉起来
#   2) serveo 固定子域隧道没在跑          -> 拉起来
#   3) 隧道进程在、但公网打不通（连续 4 次 ≈6 分钟）-> 杀掉重连
#
# 架构：serveo 固定子域（永久固定地址，0 元）
#   https://meihualong.serveousercontent.com
#     -> ssh -R meihualong:80:127.0.0.1:8080 serveo.net
#     -> 本机 http://127.0.0.1:8080（node server.js）
#
#   子域名记在 data\_serveo\subdomain.txt，密钥 data\_serveo\id_ed25519
#   换子域：双击「长期地址配置.bat」，选 A 时输入新名字
#
# 日志：D:\梅花伞\data\_keepalive.log（超过 1MB 自动截断）
# 停止：双击「开机自启设置.bat」选 2，或在任务管理器结束 powershell.exe
# ============================================================
$ErrorActionPreference = 'Continue'

$root    = 'D:\梅花伞'
$dataDir = Join-Path $root 'data'
$log     = Join-Path $dataDir '_keepalive.log'
$nodeExe = 'D:\node.exe'

$keyDir   = Join-Path $dataDir '_serveo'
$key      = Join-Path $keyDir 'id_ed25519'
$known    = Join-Path $dataDir '_serveo_known_hosts'
$subFile  = Join-Path $keyDir 'subdomain.txt'
$urlFile  = Join-Path $dataDir 'public-url.txt'
$cfgJs    = Join-Path $root 'assets\config.js'
$svOut    = Join-Path $dataDir '_ka_sv.out'
$svErr    = Join-Path $dataDir '_ka_sv.err'
$beOut    = Join-Path $dataDir '_ka_be.out'
$beErr    = Join-Path $dataDir '_ka_be.err'

# 子域名：优先读 data\_serveo\subdomain.txt，没有就用 meihualong
$sub = 'meihualong'
if (Test-Path $subFile) {
  $t = ([System.IO.File]::ReadAllText($subFile)).Trim()
  if ($t -match '^[a-z0-9][a-z0-9-]*$') { $sub = $t }
}
$publicUrl = "https://$sub.serveousercontent.com"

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

# 只认我们自己的 serveo 会话：命令行里同时有 serveo.net 和这个子域名。
# 注意不能只看 ssh.exe —— 用户自己开的其它 ssh 会话不该被误杀。
function ServeoProc {
  Get-CimInstance Win32_Process -Filter "Name='ssh.exe'" -ErrorAction SilentlyContinue |
    Where-Object {
      $_.CommandLine -and
      ($_.CommandLine -match 'serveo\.net') -and
      ($_.CommandLine -match ('-R[ =]' + [regex]::Escape($sub) + ':'))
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

function Start-ServeoTunnel {
  if (-not (Test-Path $key)) {
    W "ERROR 找不到 serveo 密钥 $key —— 请先双击「长期地址配置.bat」走一遍配置"
    return $false
  }

  Remove-Item $svOut, $svErr -Force -ErrorAction SilentlyContinue

  $sshArgs = @(
    '-T',
    '-o', 'StrictHostKeyChecking=accept-new',
    '-o', ('UserKnownHostsFile=' + $known),
    '-o', 'ServerAliveInterval=30',
    '-o', 'ServerAliveCountMax=3',
    '-o', 'ExitOnForwardFailure=yes',
    '-o', 'ConnectTimeout=25',
    '-o', 'IdentitiesOnly=yes',
    '-i', $key,
    '-R', ("{0}:80:127.0.0.1:8080" -f $sub),
    'serveo.net'
  )

  W "隧道没在跑 -> 启动 serveo 固定子域 $sub"
  try {
    $p = Start-Process -FilePath 'ssh' -ArgumentList $sshArgs -WorkingDirectory $root `
          -WindowStyle Hidden -RedirectStandardOutput $svOut -RedirectStandardError $svErr -PassThru
  } catch {
    W "ssh 启动失败: $($_.Exception.Message)"
    return $false
  }

  # 等 serveo 回报转发地址（最多 25 秒）
  for ($i = 0; $i -lt 25; $i++) {
    Start-Sleep -Seconds 1
    $txt = ''
    foreach ($f in @($svOut, $svErr)) {
      if (Test-Path $f) { $txt += (Get-Content $f -Raw -ErrorAction SilentlyContinue) }
    }
    if ($txt -match ('https://' + [regex]::Escape($sub) + '\.serveousercontent\.com')) {
      W "隧道已就绪 (ssh pid=$($p.Id))  $publicUrl -> 127.0.0.1:8080"
      return $true
    }
    if ($p.HasExited) { break }
  }

  $e = ''
  foreach ($f in @($svErr, $svOut)) {
    if (Test-Path $f) { $e += (Get-Content $f -Raw -ErrorAction SilentlyContinue) }
  }
  $e = (($e) -replace '\s+', ' ').Trim()
  if ($e.Length -gt 240) { $e = $e.Substring(0, 240) }

  if ($e -match 'remote port forwarding failed') {
    W "子域 $sub 这次没抢到（上次隧道刚断，serveo 还占着名字）: $e"
    if (-not $p.HasExited) { Stop-Process -Id $p.Id -Force -ErrorAction SilentlyContinue }
    return $false
  }
  if ($e -match 'To request a particular subdomain') {
    W "serveo 不认这把密钥（注册没做）-> 打开 data\_serveo\register-url.txt 里的链接注册: $e"
    if (-not $p.HasExited) { Stop-Process -Id $p.Id -Force -ErrorAction SilentlyContinue }
    return $false
  }
  if (-not $p.HasExited) {
    W "ssh 起来了但没等到转发地址，先留着观察。输出: $e"
    return $true
  }
  W "ssh 退出（pid=$($p.Id)）: $e"
  return $false
}

# 判断「公网到底通不通」。
#
# 这里是整个脚本最容易把好隧道误杀的地方，所以判据必须克制：
#   serveo 单次往返常态 0.5～1.2 秒，尖峰能到 8 秒；偶发一两次超时
#   完全正常。以前只打一次、12 秒超时就当失败，攒够 3 次就杀隧道 ——
#   杀掉之后 serveo 会把子域名锁住几分钟，于是「卡一下」被放大成
#   整站 7～10 分钟打不开（见 data\_keepalive.log 里 19:33 和 02:04 两段）。
#
# 现在：单次检查内部重试 3 遍（每遍 8 秒），任何一遍通就算通。
# 也就是说，要判一次「失败」，得连着 3 遍、约半分钟内一次都没通。
function PublicOk {
  for ($k = 1; $k -le 3; $k++) {
    try {
      $r = Invoke-WebRequest "$publicUrl/api/health" -TimeoutSec 8 -UseBasicParsing
      if ($r.StatusCode -eq 200) { return $true }
    } catch { }
    if ($k -lt 3) { Start-Sleep -Seconds 4 }
  }
  return $false
}

# 前端 apiBase 和正式地址不一致，页面就会连不上后端 —— 记一次，别每轮刷屏
function CheckFrontend {
  if (-not (Test-Path $cfgJs)) { return }
  $m = Select-String -Path $cfgJs -Pattern "apiBase:\s*'([^']*)'"
  if (-not $m) { return }
  $now = $m.Matches.Groups[1].Value.TrimEnd('/')
  if ($now -and $now -ne $publicUrl) {
    W "注意：assets/config.js 的 apiBase 是 $now，和正式地址 $publicUrl 不一致（页面会连不上后端）"
  }
}

function WritePublicUrl {
  try {
    [System.IO.File]::WriteAllText($urlFile, "$publicUrl`n", [System.Text.UTF8Encoding]::new($false))
  } catch { }
}

# ------------------------------------------------------------
$fail      = 0
$pubMiss   = 0
$cycle     = 0
$needStart = 0

WritePublicUrl
CheckFrontend
W "================ keepalive 启动  pid=$PID  子域=$sub  地址=$publicUrl ================"

while ($true) {
  $cycle++
  TrimLog

  # ---------- 1) 后端 ----------
  if (-not (BackendProc)) { Start-Backend | Out-Null }

  # ---------- 2) 隧道 ----------
  $tun = @(ServeoProc)
  if ($tun.Count -eq 0) {
    if ($needStart -gt 0) {
      # 刚杀掉的会话，serveo 还占着子域名，等够再抢
      W "等 ${needStart}s 再重连（让 serveo 释放子域 $sub）"
      Start-Sleep -Seconds $needStart
      $needStart = 0
    }
    if (Start-ServeoTunnel) {
      $fail = 0
      $pubMiss = 0
    } else {
      $fail++
      $backoff = switch ($fail) { 1 { 30 } 2 { 60 } 3 { 120 } default { 180 } }
      W "隧道启动失败第 $fail 次，${backoff}s 后再试"
      if ($fail -eq 3) {
        # 正常断线重连一两次就能抢回来；连着 3 次抢不到，多半是名字真被占了，
        # 或者刚断开的会话还被 serveo 锁着（它一般锁几分钟到十分钟）。
        W "!! 子域 $sub 连续抢不到：serveo 可能还在锁着这个名字，或已被别人占用。"
        W "!! 再等十分钟仍好不了，就双击「换固定地址.bat」换一个名字（脚本会自动改 config.js 并推送）。"
      }
      Start-Sleep -Seconds $backoff
      continue
    }
  } elseif ($tun.Count -gt 1) {
    # 重复实例只留一个（保留最早的，其余杀掉）
    $extra = $tun | Sort-Object CreationDate | Select-Object -Skip 1
    $extra | ForEach-Object {
      W "发现重复的 serveo 会话 pid=$($_.ProcessId) -> 结束"
      Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue
    }
  }

  # ---------- 3) 公网可达性（每 3 轮 ≈ 90 秒一次）----------
  #
  # 先说清楚为什么这里几乎不该杀隧道：
  #   ssh 自己带了 ServerAliveInterval=30 / CountMax=3，链路真断了，
  #   ssh 会在 90 秒内自行退出，下一轮就会被「隧道没在跑」分支补起来。
  #   反过来，我们主动杀掉一个还活着的会话，serveo 会锁住子域名几分钟，
  #   那才是真正让人打不开站的原因（日志里两次 7～10 分钟的空窗都是这么来的）。
  # 所以：只在「连续 4 次（≈6 分钟）都打不通」时才动手，且杀掉后多等一会儿。
  if (($cycle % 3) -eq 0) {
    if (PublicOk) {
      if ($pubMiss -gt 0) { W "公网已恢复（之前连续失败 $pubMiss 次）" }
      $pubMiss = 0
    } else {
      $pubMiss++
      W "公网健康检查失败（连续 $pubMiss 次，本轮已内部重试 3 遍）"
      if ($pubMiss -ge 4) {
        W "隧道连续 6 分钟打不通 -> 杀掉重连（注意：serveo 可能锁住 $sub 几分钟）"
        $tun | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
        $pubMiss = 0
        $needStart = 90
        continue
      }
    }
  }

  Start-Sleep -Seconds 30
}
