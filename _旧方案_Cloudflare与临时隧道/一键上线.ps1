# ============================================================================
#  一键上线：起后端 → 开公网隧道 → 自动把隧道地址写进 config.js → 推 GitHub
# ----------------------------------------------------------------------------
#  用法：右键「用 PowerShell 运行」，或在终端执行
#        powershell -ExecutionPolicy Bypass -File .\一键上线.ps1
#
#  为什么需要它：Cloudflare 免费隧道每次启动地址都不一样，而 GitHub Pages
#  上的页面是静态的，必须知道后端地址。这个脚本把"拿地址→改配置→推送"
#  三步自动串起来，你只要双击一次。
#
#  推送走 SSH 部署密钥（data\_gh_ed25519），不需要令牌，也不会因网络抖动
#  走 https 失败。
# ============================================================================

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root

$gitCmd = 'C:\Program Files\Git\cmd'
if (Test-Path $gitCmd) { $env:PATH = "$gitCmd;$env:PATH" }

$repo  = 'gtxyl051127-star/meihua-quote'
$pages = 'https://gtxyl051127-star.github.io/meihua-quote/'
$key   = Join-Path $root 'data\_gh_ed25519'
$known = Join-Path $root 'data\_known_hosts'

function Say($msg, $color = 'White') { Write-Host $msg -ForegroundColor $color }

Say ''
Say '============================================' Cyan
Say '  梅花伞 · 一键上线（后端 + 公网 + 发布）' Cyan
Say '============================================' Cyan
Say ''

# ---------- 1. 检查部署密钥 ----------
if (-not (Test-Path $key)) {
  Say "[错误] 找不到部署密钥 $key" Red
  Say '       没有它就没法自动更新线上页面。请把密钥文件放回 data 目录。' Red
  exit 1
}
$env:GIT_SSH_COMMAND = "ssh -i `"$key`" -o StrictHostKeyChecking=accept-new -o UserKnownHostsFile=`"$known`""

# ---------- 2. 起后端 ----------
$running = $false
try {
  $h = Invoke-WebRequest 'http://127.0.0.1:8080/api/health' -UseBasicParsing -TimeoutSec 3
  if ($h.StatusCode -eq 200) { $running = $true }
} catch { }

if ($running) {
  Say '[1/4] 后端已在运行，跳过启动' Green
} else {
  Say '[1/4] 启动后端 ...' Yellow
  # 允许 GitHub Pages 跨域访问接口；不加这个，线上页面登录会被浏览器拦掉
  $env:CORS_ORIGINS = 'https://gtxyl051127-star.github.io'
  Start-Process -FilePath 'node' -ArgumentList 'server.js' `
    -WorkingDirectory $root -WindowStyle Hidden `
    -RedirectStandardOutput (Join-Path $root 'data\_server.out.log') `
    -RedirectStandardError  (Join-Path $root 'data\_server.err.log')
  $ok = $false
  for ($i = 0; $i -lt 20; $i++) {
    Start-Sleep -Milliseconds 700
    try {
      if ((Invoke-WebRequest 'http://127.0.0.1:8080/api/health' -UseBasicParsing -TimeoutSec 3).StatusCode -eq 200) { $ok = $true; break }
    } catch { }
  }
  if (-not $ok) { Say '      后端启动失败，看 data\_server.err.log' Red; exit 1 }
  Say '      后端已就绪 http://127.0.0.1:8080' Green
}

# ---------- 3. 开隧道并抓地址 ----------
Say '[2/4] 建立公网隧道（约 5-10 秒）...' Yellow

# 先清掉上一次遗留的 cloudflared，避免同时挂两条隧道、配置指向废弃的那条
Get-Process cloudflared -ErrorAction SilentlyContinue | ForEach-Object {
  Say "      关闭旧隧道进程 PID $($_.Id)" DarkGray
  Stop-Process -Id $_.Id -Force -ErrorAction SilentlyContinue
}
Start-Sleep -Milliseconds 500

$cf = Join-Path $root 'data\cloudflared.exe'
if (-not (Test-Path $cf)) { Say "      [错误] 找不到 $cf" Red; exit 1 }

$logFile = Join-Path $root 'data\_tunnel.log'
Remove-Item $logFile, "$logFile.err" -Force -ErrorAction SilentlyContinue

$url = $null
# Cloudflare 免费隧道对同一网络有频率限制，撞上 429 时等一会儿再试，最多 5 轮
for ($round = 1; $round -le 5; $round++) {
  $proc = Start-Process -FilePath $cf `
    -ArgumentList 'tunnel','--url','http://127.0.0.1:8080','--no-autoupdate' `
    -WorkingDirectory $root -WindowStyle Hidden `
    -RedirectStandardOutput $logFile -RedirectStandardError "$logFile.err" -PassThru

  for ($i = 0; $i -lt 45; $i++) {
    Start-Sleep -Milliseconds 900
    foreach ($f in @($logFile, "$logFile.err")) {
      if (Test-Path $f) {
        $m = Select-String -Path $f -Pattern 'https://[a-z0-9-]+\.trycloudflare\.com' -AllMatches -ErrorAction SilentlyContinue
        if ($m) { $url = $m.Matches[0].Value; break }
      }
    }
    if ($url) { break }
    if ((Test-Path "$logFile.err") -and (Select-String -Path "$logFile.err" -Pattern 'status 429' -Quiet -ErrorAction SilentlyContinue)) { break }
  }

  if ($url) { break }

  $limited = (Test-Path "$logFile.err") -and (Select-String -Path "$logFile.err" -Pattern 'status 429' -Quiet -ErrorAction SilentlyContinue)
  Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
  if ($limited) {
    $wait = 60 * $round
    Say "      Cloudflare 限流（429），等 $wait 秒后重试（第 $round/5 轮）" Yellow
    Start-Sleep -Seconds $wait
    Remove-Item $logFile, "$logFile.err" -Force -ErrorAction SilentlyContinue
  } else {
    Say '      没抓到隧道地址，看 data\_tunnel.log*' Red
    exit 1
  }
}
if (-not $url) { Say '      试了 5 轮仍被限流，过 10 分钟再跑一次本脚本即可' Red; exit 1 }
Say "      隧道地址：$url" Green

# 等隧道真正可用
$ready = $false
for ($i = 0; $i -lt 15; $i++) {
  try {
    $r = Invoke-WebRequest "$url/api/health" -UseBasicParsing -TimeoutSec 8
    if ($r.StatusCode -eq 200) { $ready = $true; break }
  } catch { Start-Sleep -Seconds 2 }
}
if (-not $ready) { Say '      隧道已建立但还连不通，通常再等十几秒就好' Yellow }

# ---------- 4. 写入 config.js 并推送 ----------
Say '[3/4] 更新前端配置并推送 ...' Yellow
$cfg = Join-Path $root 'assets\config.js'
# 必须显式按 UTF-8 读写：PowerShell 5.1 的 Get-Content/Set-Content 默认用系统
# 代码页（中文系统是 GBK），会把 config.js 里的中文注释写成乱码。
$utf8 = New-Object System.Text.UTF8Encoding($false)   # 不带 BOM
$text = [System.IO.File]::ReadAllText($cfg, [System.Text.Encoding]::UTF8)
$new = [regex]::Replace($text, "apiBase:\s*'[^']*'", "apiBase: '$url'")
if ($new -ne $text) {
  [System.IO.File]::WriteAllText($cfg, $new, $utf8)
  Say "      已写入 apiBase = $url" Green
} else {
  Say '      地址没变，跳过' DarkGray
}

Push-Location $root
try {
  # 只提交 config.js 这一个文件，绝不把 data/、日志、临时文件带上去
  git -c user.name=meihua -c user.email=meihua@users.noreply.github.com add -- assets/config.js 2>$null | Out-Null
  $dirty = git status --porcelain -- assets/config.js
  if ($dirty) {
    git -c user.name=meihua -c user.email=meihua@users.noreply.github.com commit -q -m "更新后端地址：$url" -- assets/config.js 2>$null | Out-Null
    $pushed = $false
    for ($i = 1; $i -le 4; $i++) {
      git push -q "git@github.com:$repo.git" main 2>&1 | Out-Null
      if ($LASTEXITCODE -eq 0) { $pushed = $true; break }
      Say "      推送失败，第 $i 次重试 ..." Yellow
      Start-Sleep -Seconds 5
    }
    if ($pushed) { Say '      已推送，GitHub Actions 正在重新发布（约 40 秒）' Green }
    else { Say '      推送失败，请检查网络后手动跑一次 git push' Red }
  } else {
    Say '      没有改动，无需推送' DarkGray
  }
} finally { Pop-Location }

Say '[4/4] 完成' Green
Say ''
Say '============================================' Cyan
Say "  公开网址：$pages" Cyan
Say '============================================' Cyan
Say ''
Say '重要提醒：' Yellow
Say '  · 这台电脑必须一直开着、这个脚本窗口别关，别人才能访问。' Yellow
Say '  · 每次重启电脑都要重新跑一次本脚本（隧道地址会变，脚本会自动更新）。' Yellow
Say '  · 业务员登录：工号 1024 / 密码 8888   管理员：admin / admin888' Yellow
Say '  · 上线前务必改掉演示密码。' Yellow
Say ''
Say "（隧道进程 PID $($proc.Id)，关闭窗口不会停它；要停请用任务管理器结束 cloudflared.exe）" DarkGray
Say ''
if (-not $env:MEIHUA_NO_PAUSE) { Read-Host '按回车退出' }
