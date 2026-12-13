# ============================================================================
#  梅花伞 · 长期地址配置向导（两条路，任选一条）
# ----------------------------------------------------------------------------
#  要解决的问题：现在用的是 Cloudflare 临时隧道，电脑一重启地址就变，
#  发给客户的链接第二天就打不开了。
#
#  这个脚本给你两条路，都是「配一次，以后地址永远不变」：
#
#    A. serveo 固定子域（0 元）      https://meihua2026.serveousercontent.com
#       代价：要在 serveo 控制台用 GitHub 或 Google 账号登录一次，把我的公钥粘进去。
#       缺点：免费账号的隧道，客户第一次打开会看到 serveo 的一层提示页，
#             点「Continue」才能进（付费 $60/年 可去掉）。
#
#    B. Cloudflare 命名隧道（推荐）  https://meihua.你的域名.com
#       代价：要有一个域名（阿里云/腾讯云新域名首年约 1~30 元，之后几十元一年），
#             并在浏览器里登录 Cloudflare 一次。
#       优点：地址干净、没有提示页、Cloudflare 免费套餐足够，长期最稳。
#
#  用法：
#     双击本文件，按提示选择 A 或 B。
#     只是想看看现在什么状态、不改任何东西：  .\longaddr.ps1 -Check
#
#  配好之后：
#     · 平时双击「长期地址启动.bat」启动（后端 + 隧道，断了会自动重连）
#     · 客户/业务员永远用同一个网址
# ============================================================================

param(
  [ValidateSet('A', 'B', '')][string]$Route = '',
  [string]$Sub = 'meihua2026',   # A 路线用的 serveo 子域
  [switch]$Check,                # 只体检，不改任何文件、不启动隧道
  [switch]$NoPause
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root
# 让中文在任意代码页的控制台和管道里都按 UTF-8 输出，避免乱码
[Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false)

function Say($m, $c = 'White') { Write-Host $m -ForegroundColor $c }
function Head($m) { Say ''; Say ('-' * 62) DarkGray; Say $m Cyan; Say ('-' * 62) DarkGray }
function Pause-Exit($code = 0) { if (-not $NoPause) { Read-Host '按回车退出（关掉这个窗口不影响已启动的隧道）' | Out-Null }; exit $code }

$keyDir  = Join-Path $root 'data\_serveo'
$key     = Join-Path $keyDir 'id_ed25519'
$pubKey  = "$key.pub"
$urlFile = Join-Path $root 'data\public-url.txt'
$cfgJs   = Join-Path $root 'assets\config.js'

# ---------------------------------------------------------------- 公共函数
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

function Get-PublicUrl {
  if (Test-Path $urlFile) { return (Get-Content $urlFile -Raw).Trim() }
  return ''
}

# 把前端指向新地址：改 assets/config.js，提交并推送（GitHub Pages 会自动重新发布）
function Set-FrontendBase([string]$base) {
  $newBase = $base.TrimEnd('/')

  $js = [System.IO.File]::ReadAllText($cfgJs, [System.Text.UTF8Encoding]::new($false))
  $js2 = [regex]::Replace($js, "apiBase:\s*'[^']*'", "apiBase: '$newBase'")
  if ($js2 -ne $js) {
    [System.IO.File]::WriteAllText($cfgJs, $js2, [System.Text.UTF8Encoding]::new($false))
    Say "  assets/config.js 的 apiBase 已改成 $newBase" Green
  } else {
    Say '  assets/config.js 里没找到 apiBase 这一行，请手动改。' Yellow
  }

  [System.IO.File]::WriteAllText($urlFile, "$newBase`n", [System.Text.UTF8Encoding]::new($false))
  Say "  已记录到 data\public-url.txt" Green

  $git = Get-Command git -ErrorAction SilentlyContinue
  if (-not $git) { Say '  没装 git，跳过推送；稍后手动提交 assets/config.js 也行。' Yellow; return }

  Say '  正在提交并推送前端（GitHub Pages 会自动重新发布，约 1 分钟）...' Yellow
  git add -- assets/config.js 2>&1 | Out-Null
  git -c user.name=meihua -c user.email=meihua@users.noreply.github.com `
      commit -q -m "长期地址：$newBase" 2>&1 | Out-Null
  $env:GIT_SSH_COMMAND = 'ssh -i "' + ($root -replace '\\', '/') + '/data/_gh_ed25519" -o StrictHostKeyChecking=accept-new -o UserKnownHostsFile="' + ($root -replace '\\', '/') + '/data/_known_hosts"'
  git push -q origin main 2>&1 | Out-Null
  if ($LASTEXITCODE -eq 0) { Say '  已推送 ✔' Green } else { Say '  推送失败，可稍后手动 git push' Yellow }
}

# 拉起后端（没在跑才拉）
function Start-Backend {
  if (Test-Backend) { Say '  后端已在运行' Green; return $true }
  Say '  后端没在跑，正在启动 ...' Yellow
  Start-Process -FilePath 'node' -ArgumentList 'server.js' -WorkingDirectory $root -WindowStyle Hidden `
    -RedirectStandardOutput (Join-Path $root 'data\_server.out.log') `
    -RedirectStandardError  (Join-Path $root 'data\_server.err.log')
  for ($i = 0; $i -lt 25; $i++) {
    Start-Sleep -Milliseconds 700
    if (Test-Backend) { Say '  后端已启动 ✔' Green; return $true }
  }
  Say '  后端启动失败，请看 data\_server.err.log' Red
  return $false
}

# ================================================================ 体检模式
if ($Check) {
  Head '梅花伞 · 长期地址体检'
  Say ("后端 (127.0.0.1:8080)      : " + $(if (Test-Backend) { '正常' } else { '没在运行' })) $(if (Test-Backend) { 'Green' } else { 'Yellow' })
  Say ("当前对外地址               : " + $(if ((Get-PublicUrl)) { Get-PublicUrl } else { '(未配置)' })) Gray
  Say ("前端 apiBase               : " + (((Select-String -Path $cfgJs -Pattern "apiBase:\s*'([^']*)'").Matches.Groups[1].Value))) Gray
  Say ("serveo 密钥                : " + $(if (Test-Path $key) { '已生成' } else { '未生成' })) Gray
  $cfCfg = Join-Path $env:USERPROFILE '.cloudflared\config.yml'
  Say ("Cloudflare 配置            : " + $(if (Test-Path $cfCfg) { '已存在' } else { '未配置' })) Gray
  Say ("cloudflared.exe            : " + $(if (Test-Path (Join-Path $root 'data\cloudflared.exe')) { '已就位' } else { '缺失' })) Gray
  Say ("目录里的启动脚本           : " + ((Get-ChildItem $root -Filter '*.bat' | ForEach-Object Name) -join ' / ')) DarkGray
  Pause-Exit 0
}

# ================================================================ 选择路线
Say ''
Say '============================================' Cyan
Say '  梅花伞 · 长期地址配置向导' Cyan
Say '============================================' Cyan

if (-not $Route) {
  Head '选一条路'
  Say '  A. serveo 固定子域   0 元' Green
  Say ('     -> https://' + $Sub + '.serveousercontent.com') Green
  Say '     需要在浏览器里用 GitHub 或 Google 账号登录 serveo 一次（免费注册，一分钟）' DarkGray
  Say '     客户第一次打开会看到 serveo 的一层提示页，点一下「Continue」才进页面' DarkGray
  Say ''
  Say '  B. Cloudflare 命名隧道   需要一个域名（首年约 1~30 元）' Yellow
  Say '     -> https://meihua.你的域名.com' Yellow
  Say '     地址干净、没有提示页，长期最稳；需要在浏览器里登录 Cloudflare 一次' DarkGray
  Say ''
  Say '  输入 A 或 B 后按回车：' White
  $Route = (Read-Host).Trim().ToUpper()
  if ($Route -notin @('A', 'B')) { Say '没选 A 也没选 B，退出。' Red; Pause-Exit 1 }
}

# ================================================================ 路线 B
if ($Route -eq 'B') {
  Head '路线 B：Cloudflare 命名隧道'
  Say '接下来交给你已经有的脚本，它会的步骤：' Gray
  Say '  1) 打开浏览器登录 Cloudflare 并选中你的域名' Gray
  Say '  2) 创建隧道 meihua、把 meihua.你的域名.com 指过去' Gray
  Say '  3) 自动改 assets/config.js、提交推送、起后端和隧道、验证能访问' Gray
  Say ''
  $cfScript = Join-Path $root '固定域名.ps1'
  if (-not (Test-Path $cfScript)) { Say "找不到 $cfScript" Red; Pause-Exit 1 }
  # 传 -NoPause 进去，免得两层脚本各暂停一次
  & powershell -NoProfile -ExecutionPolicy Bypass -File $cfScript -NoPause
  Pause-Exit 0
}

# ================================================================ 路线 A
Head '路线 A：serveo 固定子域'

# --- A1. 密钥
New-Item -ItemType Directory -Force -Path $keyDir | Out-Null
if (-not (Test-Path $key)) {
  Say '正在生成一对专用密钥（只给 serveo 用，不影响别的）...' Yellow
  if (Test-Path 'D:\梅花伞\data\_tunnelkey\id_ed25519') {
    Copy-Item 'D:\梅花伞\data\_tunnelkey\id_ed25519' $key -Force
    Copy-Item 'D:\梅花伞\data\_tunnelkey\id_ed25519.pub' "$key.pub" -Force
  } else {
    ssh-keygen -t ed25519 -N '""' -f $key -C 'meihua-quote-tunnel' | Out-Null
  }
}
if (-not (Test-Path $pubKey)) { Say "密钥生成失败：$pubKey 不存在" Red; Pause-Exit 1 }

$pubText = (Get-Content $pubKey -Raw).Trim()
$fpLine  = (ssh-keygen -l -f $key 2>&1 | Out-String).Trim()
Say ''
Say '你的公钥（等会儿要粘到 serveo 控制台）：' White
Say ('  ' + $pubText) Green
Say ''
Say '指纹：' Gray
Say ('  ' + $fpLine) Gray

# --- A2. 注册（只需一次）
# serveo 接受一个「已把公钥填好」的注册直链：?add=<指纹>。
# 用指纹拼出来，省掉用户自己复制粘贴公钥这一步（粘贴最容易出错）。
$fpOnly = ''
if ($fpLine -match '(SHA256:[A-Za-z0-9+/=]+)') { $fpOnly = $Matches[1] }
if ($fpOnly) {
  $regUrl = 'https://console.serveo.net/ssh/keys?add=' + [uri]::EscapeDataString($fpOnly)
} else {
  $regUrl = 'https://console.serveo.net/ssh/keys'
}

Head '第一步：把公钥交给 serveo（只需一次）'
Say '接下来会打开浏览器。页面上公钥已经替你填好了，你只需要：' Yellow
Say '  1) 用 GitHub 或 Google 账号登录（免费，不用填卡）' Yellow
Say '  2) 看到那串 ssh-ed25519 ... 已经填在框里，点保存 / Add key' Yellow
Say ''
Say '打开的就是这个地址（浏览器没弹出来就手动复制）：' DarkGray
Say ('  ' + $regUrl) Cyan
Say ''
Say '万一页面没自动填公钥，就把下面这行整行粘进去：' DarkGray
Say ('  ' + $pubText) Green
Say ''
try { Start-Process $regUrl } catch { }
Read-Host '弄好了按回车，我来验证'

# --- A3. 验证能不能拿到固定子域
Head '第二步：验证固定子域'
Say ('正在连接 serveo 试试 ' + $Sub + '.serveousercontent.com ...') Yellow

$logOut = Join-Path $root 'data\_serveo.out'
$logErr = Join-Path $root 'data\_serveo.err'
Get-Process ssh -ErrorAction SilentlyContinue | Where-Object { $_.Path -like '*System32*OpenSSH*' } | ForEach-Object {
  # 只杀掉我们自己的 serveo 会话：靠命令行里是否含 serveo.net 判断
  $cl = (Get-CimInstance Win32_Process -Filter "ProcessId=$($_.Id)" -ErrorAction SilentlyContinue).CommandLine
  if ($cl -and $cl -match 'serveo\.net') { Stop-Process -Id $_.Id -Force -ErrorAction SilentlyContinue }
}

$sshArgs = @(
  '-T',
  '-o', 'StrictHostKeyChecking=accept-new',
  '-o', ('UserKnownHostsFile=' + (Join-Path $root 'data\_serveo_known_hosts')),
  '-o', 'ServerAliveInterval=30',
  '-o', 'ServerAliveCountMax=3',
  '-o', 'ExitOnForwardFailure=yes',
  '-i', $key,
  '-R', ("{0}:80:127.0.0.1:8080" -f $Sub),
  'serveo.net'
)
$proc = Start-Process -FilePath 'ssh' -ArgumentList $sshArgs -WorkingDirectory $root -WindowStyle Hidden `
  -RedirectStandardOutput $logOut -RedirectStandardError $logErr -PassThru

$publicUrl = ''
for ($i = 0; $i -lt 15; $i++) {
  Start-Sleep -Seconds 2
  $txt = ''
  foreach ($f in @($logOut, $logErr)) {
    if (Test-Path $f) { $txt += (Get-Content $f -Raw -ErrorAction SilentlyContinue) }
  }
  if ($txt -match 'https://([a-z0-9-]+)\.serveousercontent\.com') { $publicUrl = $Matches[0]; break }
  if ($txt -match 'To request a particular subdomain') { break }
  if ($txt -match 'remote port forwarding failed') { break }
}

$fail = $false
$txtAll = ''
foreach ($f in @($logOut, $logErr)) { if (Test-Path $f) { $txtAll += (Get-Content $f -Raw -ErrorAction SilentlyContinue) } }

if ($txtAll -match 'To request a particular subdomain') {
  Say ''
  Say 'serveo 还不认识这把密钥 —— 说明注册那一步没完成。' Red
  Say '再打开一次下面这个地址，登录后点保存，然后重跑本文件：' Yellow
  Say ('  ' + $regUrl) Cyan
  $fail = $true
} elseif ($txtAll -match 'remote port forwarding failed') {
  Say ''
  Say ('子域 ' + $Sub + ' 被占了（可能别人已用，或者你的免费账号已开满 3 条隧道）。') Red
  Say '换一个名字再试，例如：  .\longaddr.ps1 -Route A -Sub meihua888' Yellow
  $fail = $true
} elseif (-not $publicUrl) {
  Say ''
  Say '15 秒内没看到 serveo 分配地址。原始输出：' Yellow
  Say ($txtAll.Trim()) DarkGray
  $fail = $true
}

if ($fail) {
  if ($proc -and -not $proc.HasExited) { Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue }
  Pause-Exit 1
}

Say ('  拿到地址：' + $publicUrl) Green

# --- A4. 验证真能打开页面
Head '第三步：验证地址真的能用'
$ok = $false
for ($i = 0; $i -lt 10; $i++) {
  Start-Sleep -Seconds 2
  try {
    $req = [System.Net.HttpWebRequest]::Create($publicUrl + '/api/health')
    $req.Proxy = $null; $req.Timeout = 8000
    $resp = $req.GetResponse()
    $reader = New-Object System.IO.StreamReader($resp.GetResponseStream())
    $body = $reader.ReadToEnd(); $reader.Close(); $resp.Close()
    if ($body -match '"ok"\s*:\s*true') { $ok = $true; break }
  } catch { }
}

$finalUrl = $publicUrl
if (-not $finalUrl) { $finalUrl = 'https://' + $Sub + '.serveousercontent.com' }

if ($ok) {
  Say '  接口通 ✔' Green
} else {
  Say '  隧道起来了但接口还没通，先继续（客户端可能仍能打开，稍后刷新试试）。' Yellow
}

# 验证完先停掉临时会话，正式启动交给 bat（它会带自动重连）
if ($proc -and -not $proc.HasExited) { Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue }

# --- A5. 记下子域（启动 bat 读它）+ 改前端
Head '第四步：把前端指向这个地址'
[System.IO.File]::WriteAllText(
  (Join-Path $keyDir 'subdomain.txt'), "$Sub`n", [System.Text.UTF8Encoding]::new($false))
Say "  已记下子域 $Sub（data\_serveo\subdomain.txt）" Green
Set-FrontendBase $finalUrl

# --- A6. 起后端
Head '第五步：启动后端'
Start-Backend | Out-Null

Say ''
Say '============================================' Green
Say '  配置完成' Green
Say '============================================' Green
Say '客户/业务员以后都用这个地址（长期不变）：' White
Say ('  ' + $finalUrl) Green
Say ''
Say '以后开机这样启动：' Cyan
Say '  双击「长期地址启动.bat」' Cyan
Say '它会把后端和隧道一起拉起来，隧道断了会自动重连。' Gray
Say ''
Say '注意：电脑关机、睡眠、断网，网站就下线。' Yellow
Say '      电源选项里把「睡眠」设为「从不」。' Yellow
Say '      免费账号的隧道，客户首次打开会看到 serveo 的提示页，点一下 Continue 即可。' DarkGray
Say ''
Pause-Exit 0
