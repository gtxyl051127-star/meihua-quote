# ============================================================================
#  梅花伞 · 长期地址启动（后端 + 隧道，断线自动重连）
# ----------------------------------------------------------------------------
#  用法：双击「长期地址启动.bat」。
#
#  它做三件事：
#    1) 后端没跑就拉起来（已经在跑就跳过，不会重复开）
#    2) 用固定子域把隧道接上，客户/业务员用的地址永远不变
#    3) 隧道断了自动重连，这个窗口别关 —— 关掉网站就下线
#
#  注意：电脑关机、睡眠、断网，网站都会下线。
#        免费版 serveo 的隧道，客户第一次打开会看到一层提示页，点 Continue 即可。
# ============================================================================

param(
  [switch]$NoPause,        # 出错也不停住等回车（被别的脚本调用时用）
  [switch]$SkipBackend     # 只起隧道，不管后端
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root
# 让中文在任意代码页的控制台和管道里都按 UTF-8 输出，避免乱码
[Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false)

function Say($m, $c = 'White') { Write-Host $m -ForegroundColor $c }
function Head($m) { Say ''; Say ('-' * 62) DarkGray; Say $m Cyan; Say ('-' * 62) DarkGray }
function Pause-Exit($code = 0) {
  if (-not $NoPause) { Read-Host '按回车关闭这个窗口（关掉窗口不会停掉已经在跑的后端）' | Out-Null }
  exit $code
}

$keyDir  = Join-Path $root 'data\_serveo'
$key     = Join-Path $keyDir 'id_ed25519'
$known   = Join-Path $root 'data\_serveo_known_hosts'
$subFile = Join-Path $keyDir 'subdomain.txt'
$urlFile = Join-Path $root 'data\public-url.txt'
$cfgJs   = Join-Path $root 'assets\config.js'
$logOut  = Join-Path $root 'data\_serveo.out'
$logErr  = Join-Path $root 'data\_serveo.err'

# ---------------------------------------------------------------- 后端
function Test-Backend {
  try {
    $req = [System.Net.HttpWebRequest]::Create('http://127.0.0.1:8080/api/health')
    $req.Proxy = $null; $req.Timeout = 4000
    $resp = $req.GetResponse()
    $ok = ([int]$resp.StatusCode -eq 200)
    $resp.Close()
    return $ok
  } catch { return $false }
}

function Start-Backend {
  if (Test-Backend) { Say '  后端已经在跑，跳过启动。' Green; return $true }
  Say '  后端没在跑，正在启动 ...' Yellow
  Start-Process -FilePath 'node' -ArgumentList 'server.js' -WorkingDirectory $root -WindowStyle Hidden `
    -RedirectStandardOutput (Join-Path $root 'data\_server.out.log') `
    -RedirectStandardError  (Join-Path $root 'data\_server.err.log') | Out-Null
  for ($i = 0; $i -lt 25; $i++) {
    Start-Sleep -Milliseconds 700
    if (Test-Backend) { Say '  后端已就绪 ✔' Green; return $true }
  }
  Say '  [警告] 后端 20 秒内没起来，请看 data\_server.err.log。' Red
  Say '         仍然尝试起隧道，但页面可能会报错。' Yellow
  return $false
}

# serveo 的输出带 ANSI 颜色控制码（[33m 之类），在 Windows 控制台里会显示成乱码，去掉
function Convert-Ansi([string]$s) {
  if (-not $s) { return '' }
  return [regex]::Replace($s, '\x1B\[[0-9;]*[A-Za-z]', '')
}

# 读日志文件里新追加的部分（ssh 输出是 UTF-8），返回新文本
function Read-New([string]$path, $offset) {  if (-not (Test-Path $path)) { return '' }
  try {
    $fs = [System.IO.File]::Open($path, [System.IO.FileMode]::Open,
                                 [System.IO.FileAccess]::Read, [System.IO.FileShare]::ReadWrite)
    try {
      if ($fs.Length -le $offset.Value) { return '' }
      $fs.Position = $offset.Value
      $sr = New-Object System.IO.StreamReader($fs, [System.Text.UTF8Encoding]::new($false))
      $txt = $sr.ReadToEnd()
      $offset.Value = $fs.Position
      return $txt
    } finally { $fs.Dispose() }
  } catch { return '' }
}

# ---------------------------------------------------------------- 前置检查
Say ''
Say '============================================' Cyan
Say '  梅花伞 · 长期地址启动' Cyan
Say '============================================' Cyan

if (-not (Test-Path $key)) {
  Say ''
  Say '  还没配置过。请先双击「长期地址配置.bat」走一遍配置。' Red
  Say '  配置只需要做一次，之后都用本文件启动。' Yellow
  Pause-Exit 1
}

$nodeCmd = Get-Command node -ErrorAction SilentlyContinue
if (-not $nodeCmd) {
  Say ''
  Say '  没找到 Node.js。请先安装 Node.js 22 或更高版本：https://nodejs.org/' Red
  Pause-Exit 1
}

# ---------------------------------------------------------------- 子域 & 地址
$sub = 'meihua2026'
if (Test-Path $subFile) {
  $t = (Get-Content $subFile -Raw).Trim()
  if ($t) { $sub = $t }
}
# serveo 固定子域的真实域名是 <子域>.serveousercontent.com，
# 不是 <子域>.serveo.net（后者是官网落地页，会把人误导）。
$publicUrl = 'https://' + $sub + '.serveousercontent.com'
[System.IO.File]::WriteAllText($urlFile, "$publicUrl`n", [System.Text.UTF8Encoding]::new($false))

Say ''
Say ('  对外网址（长期不变）：' + $publicUrl) Green
Say '  这个地址发给客户和业务员，以后一直用它。' Gray

# 前端 apiBase 和这个地址不一致的话，页面连不上后端
if (Test-Path $cfgJs) {
  $m = Select-String -Path $cfgJs -Pattern "apiBase:\s*'([^']*)'"
  $nowBase = ''
  if ($m) { $nowBase = $m.Matches.Groups[1].Value }
  if ($nowBase -and $nowBase.TrimEnd('/') -ne $publicUrl) {
    Say ''
    Say '  [注意] 前端 apiBase 和这个地址不一致：' Yellow
    Say ('         现在写的：' + $nowBase) DarkGray
    Say ('         应该是　：' + $publicUrl) DarkGray
    Say '         页面会连不上后端，请跑一次「长期地址配置.bat」改过来。' Yellow
  }
}

# ---------------------------------------------------------------- 启动后端
Say ''
if (-not $SkipBackend) {
  Say '[1/2] 检查后端 ...' Cyan
  Start-Backend | Out-Null
} else {
  Say '[1/2] 跳过后端检查（-SkipBackend）' DarkGray
}

# ---------------------------------------------------------------- 隧道
Say ''
Say '[2/2] 启动隧道 ...' Cyan
Say '      隧道断了会自动重连，这个窗口别关。按 Ctrl+C 退出。' Gray

# 清掉上次残留的 serveo 会话（只动命令行里含 serveo.net 的 ssh）
Get-Process ssh -ErrorAction SilentlyContinue | ForEach-Object {
  $cl = (Get-CimInstance Win32_Process -Filter "ProcessId=$($_.Id)" -ErrorAction SilentlyContinue).CommandLine
  if ($cl -and $cl -match 'serveo\.net') {
    Stop-Process -Id $_.Id -Force -ErrorAction SilentlyContinue
  }
}

$sshArgs = @(
  '-T',
  '-o', 'StrictHostKeyChecking=accept-new',
  '-o', ('UserKnownHostsFile=' + $known),
  '-o', 'ServerAliveInterval=30',
  '-o', 'ServerAliveCountMax=3',
  '-o', 'ExitOnForwardFailure=yes',
  '-i', $key,
  '-R', ("{0}:80:127.0.0.1:8080" -f $sub),
  'serveo.net'
)

$round = 0
$subFail = 0
while ($true) {
  $round++
  Say ''
  Say ('---------- 第 ' + $round + ' 次连接隧道 ----------') DarkGray

  foreach ($f in @($logOut, $logErr)) {
    if (Test-Path $f) { Remove-Item $f -Force -ErrorAction SilentlyContinue }
  }

  $proc = Start-Process -FilePath 'ssh' -ArgumentList $sshArgs -WorkingDirectory $root `
            -WindowStyle Hidden -RedirectStandardOutput $logOut `
            -RedirectStandardError $logErr -PassThru

  # 边跑边把 ssh 的输出实时打出来，同时攒全文用于判断失败原因。
  # 注意：serveo 在「密钥没注册」时不报错也不断开，它会改发一个随机地址并保持连接，
  #      所以判断必须在流式读取里做，不能等进程退出。
  $offOut = 0; $offErr = 0
  $allText = ''
  $stopReason = ''
  $urlReported = $false

  while (-not $proc.HasExited) {
    Start-Sleep -Milliseconds 500
    $a = Read-New $logOut ([ref]$offOut)
    if ($a) { $a = Convert-Ansi $a; Write-Host ($a.TrimEnd()) -ForegroundColor DarkGray; $allText += $a }
    $b = Read-New $logErr ([ref]$offErr)
    if ($b) { $b = Convert-Ansi $b; Write-Host ($b.TrimEnd()) -ForegroundColor DarkGray; $allText += $b }

    if ($allText -match 'To request a particular subdomain') { $stopReason = 'unregistered'; break }
    if ($allText -match 'remote port forwarding failed')     { $stopReason = 'subdomain';    break }

    # 把 ssh 实际回报的地址抓出来写回文件，避免我们推导的地址和真实地址不一致
    if (-not $urlReported -and $allText -match 'https://([a-z0-9][a-z0-9-]*)\.serveousercontent\.com') {
      $urlReported = $true
      $actualUrl = 'https://' + $Matches[1] + '.serveousercontent.com'
      if ($Matches[1] -eq $sub) {
        if ($actualUrl -ne $publicUrl) {
          $publicUrl = $actualUrl
          try {
            [System.IO.File]::WriteAllText($urlFile, "$publicUrl`n", [System.Text.UTF8Encoding]::new($false))
          } catch { }
        }
        Say ''
        Say ('  [隧道已就绪] ' + $publicUrl) Green
        $subFail = 0
      } else {
        Say ''
        Say ('  [注意] serveo 给的地址不是固定子域：' + $actualUrl) Yellow
        Say ('         说明密钥没被认到，固定子域 ' + $sub + ' 没抢到。') Yellow
        Say '         请双击「长期地址配置.bat」把公钥注册到 serveo 后再试。' Yellow
      }
    }
    # 正常建好了（拿到了固定子域地址）就只打印，不打断
  }
  # 进程退出后再收一次尾巴
  $a = Read-New $logOut ([ref]$offOut); if ($a) { Write-Host ((Convert-Ansi $a).TrimEnd()) -ForegroundColor DarkGray; $allText += $a }
  $b = Read-New $logErr ([ref]$offErr); if ($b) { Write-Host ((Convert-Ansi $b).TrimEnd()) -ForegroundColor DarkGray; $allText += $b }
  if (-not $stopReason) {
    if ($allText -match 'To request a particular subdomain') { $stopReason = 'unregistered' }
    elseif ($allText -match 'remote port forwarding failed') { $stopReason = 'subdomain' }
  }

  if ($stopReason -eq 'unregistered') {
    if (-not $proc.HasExited) { Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue }
    # 把注册直链存下来，省得用户回头翻窗口
    if ($allText -match '(https://console\.serveo\.net/ssh/keys\?add=[^\s]+)') {
      try {
        [System.IO.File]::WriteAllText((Join-Path $keyDir 'register-url.txt'), "$($Matches[1])`n",
                                       [System.Text.UTF8Encoding]::new($false))
      } catch { }
    }
    Say ''
    Say 'serveo 还不认识这把密钥 —— 注册那一步没做完。' Red
    Say '请双击「长期地址配置.bat」，按提示用 GitHub 或 Google 账号登录 serveo 一次。' Yellow
    Say '（注册页面地址就在上面，也记在 data\_serveo\register-url.txt）' Gray
    Pause-Exit 1
  }
  if ($stopReason -eq 'subdomain') {
    if (-not $proc.HasExited) { Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue }
    $subFail++
    Say ''
    Say ('子域 ' + $sub + ' 这次没抢到（第 ' + $subFail + ' 次）。') Yellow
    Say '最常见的原因：上一个隧道刚断，serveo 还占着这个名字几十秒，等一会就能拿回来。' Gray
    if ($subFail -ge 6) {
      Say '连试 6 次都没拿到，说明这个名字被别人占了。' Red
      Say '换一个子域：双击「长期地址配置.bat」，选 A 时换个名字（例如 meihua888）。' Yellow
      Pause-Exit 1
    }
    Say '60 秒后自动重试（按 Ctrl+C 可以退出）...' Gray
    Start-Sleep -Seconds 60
    continue
  }

  Say ''
  Say '[隧道断开] 5 秒后自动重连 ... 按 Ctrl+C 可以退出。' Yellow
  Start-Sleep -Seconds 5
}
