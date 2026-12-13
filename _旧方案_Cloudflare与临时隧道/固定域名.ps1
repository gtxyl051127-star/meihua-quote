# ============================================================================
#  梅花伞 · 固定域名（Cloudflare 命名隧道）配置向导
# ----------------------------------------------------------------------------
#  目标：把「每次重启就变的 trycloudflare.com 临时地址」换成
#        一个永久不变的 https://meihua.你的域名.com
#        发给客户的链接从此不用再改。
#
#  前置条件（只需做一次，脚本会检查并提示）：
#    1. 有一个域名，并且已经托管到 Cloudflare（免费套餐就行）
#    2. 在本机执行过一次： data\cloudflared.exe tunnel login
#       浏览器里登录 Cloudflare 并选中那个域名
#
#  用法：
#      双击运行本文件，按提示输入子域名即可。
#      想跳过提问： .\固定域名.ps1 -Sub meihua -Domain example.com
#
#  配置好后：
#      · 平时双击「固定域名启动.bat」启动（后端 + 隧道一起起来）
#      · 客户/业务员永远用 https://meihua.example.com
# ============================================================================

param(
  [string]$Sub,       # 子域名，例如 meihua
  [string]$Domain,    # 你的域名，例如 example.com
  [string]$TunnelName = 'meihua',
  [switch]$NoConfig,  # 只起隧道，不改 config.js、不推送
  [switch]$NoPause
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root

function Say($m, $c = 'White') { Write-Host $m -ForegroundColor $c }
function Head($m) { Say ''; Say ('─' * 60) DarkGray; Say $m Cyan; Say ('─' * 60) DarkGray }

$cfd    = Join-Path $root 'data\cloudflared.exe'
# 配置和凭据都放在 cloudflared 的标准位置 ~/.cloudflared，
# 这样官方的 `cloudflared service install`（开机自启）能直接找到它们。
$cfgDir = Join-Path $env:USERPROFILE '.cloudflared'
$cfDir  = $cfgDir
$cfgYml = Join-Path $cfgDir 'config.yml'

Say ''
Say '============================================' Cyan
Say '  梅花伞 · 固定域名配置向导' Cyan
Say '============================================' Cyan

# ---------------------------------------------------------------- 0. 环境检查
if (-not (Test-Path $cfd)) {
  Say "找不到 $cfd" Red
  Say '请先下载 cloudflared.exe 放到 data 目录：' Yellow
  Say '  https://github.com/cloudflare/cloudflared/releases/latest' Yellow
  if (-not $NoPause) { Read-Host '按回车退出' }
  exit 1
}

# ---------------------------------------------------------------- 1. 是否已登录
$cert = Join-Path $cfDir 'cert.pem'
if (-not (Test-Path $cert)) {
  Head '第一步：登录 Cloudflare（只需一次）'
  Say '接下来会打开浏览器。请：' Yellow
  Say '  1) 登录 Cloudflare 账号（没有就现场注册，免费）'
  Say '  2) 选中你要用的那个域名'
  Say '  3) 点「Authorize」授权'
  Say ''
  Say '如果浏览器没自动弹出，把下面命令打印的网址复制到浏览器打开。' DarkGray
  Say ''
  Read-Host '准备好了按回车，开始登录'
  & $cfd tunnel login
  if (-not (Test-Path $cert)) {
    Say ''
    Say '还没登录成功（没找到 cert.pem）。' Red
    Say '常见原因：浏览器里没选域名就关了页面，或者授权超时。' Yellow
    Say '重新运行本文件再试一次即可。' Yellow
    if (-not $NoPause) { Read-Host '按回车退出' }
    exit 1
  }
  Say '登录成功 ✔' Green
}

# ---------------------------------------------------------------- 2. 问子域名
if (-not $Sub -or -not $Domain) {
  Head '第二步：决定网址长什么样'
  Say '网址格式：  https://<子域名>.<你的域名>' Yellow
  Say '例如输入子域名 meihua、域名 example.com' Yellow
  Say '得到：      https://meihua.example.com' Green
  Say ''
  if (-not $Sub)    { $Sub    = (Read-Host '子域名（建议 meihua，只用小写字母数字和连字符）').Trim() }
  if (-not $Domain) { $Domain = (Read-Host '你的域名（例如 example.com，不要带 https:// 和末尾斜杠）').Trim() }
}

$Sub    = $Sub.Trim().ToLower() -replace '[^a-z0-9-]', ''
$Domain = $Domain.Trim().ToLower() -replace '^https?://', '' -replace '/+$', ''
if (-not $Sub -or -not $Domain -or $Domain -notmatch '\.') {
  Say '子域名或域名格式不对，退出。' Red
  if (-not $NoPause) { Read-Host '按回车退出' }
  exit 1
}
$hostname = "$Sub.$Domain"
Say ''
Say "目标网址： https://$hostname" Green

# ---------------------------------------------------------------- 3. 建隧道
Head '第三步：创建隧道'

$tunnelId = $null
$listJson = & $cfd tunnel list --output json 2>$null
if ($LASTEXITCODE -eq 0 -and $listJson) {
  try {
    $arr = $listJson | ConvertFrom-Json
    $hit = $arr | Where-Object { $_.name -eq $TunnelName } | Select-Object -First 1
    if ($hit) { $tunnelId = $hit.id; Say "已有同名隧道 $TunnelName（$tunnelId），直接复用" Green }
  } catch { }
}

if (-not $tunnelId) {
  Say "正在创建隧道 $TunnelName ..."
  $out = & $cfd tunnel create $TunnelName 2>&1 | Out-String
  Say $out.Trim() DarkGray
  # 从输出里抓 UUID；抓不到就列一次
  if ($out -match '([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})') {
    $tunnelId = $Matches[1]
  } else {
    $listJson = & $cfd tunnel list --output json 2>$null
    $arr = $listJson | ConvertFrom-Json
    $hit = $arr | Where-Object { $_.name -eq $TunnelName } | Select-Object -First 1
    if ($hit) { $tunnelId = $hit.id }
  }
}

if (-not $tunnelId) {
  Say '没能拿到隧道 ID，请把上面的输出发给我看看。' Red
  if (-not $NoPause) { Read-Host '按回车退出' }
  exit 1
}
Say "隧道 ID： $tunnelId" Green

$cred = Join-Path $cfDir "$tunnelId.json"
if (-not (Test-Path $cred)) {
  Say "缺少凭据文件 $cred" Red
  Say '试试： data\cloudflared.exe tunnel token ' + $TunnelName Yellow
  if (-not $NoPause) { Read-Host '按回车退出' }
  exit 1
}

# ---------------------------------------------------------------- 4. 绑域名
Head '第四步：把域名指向这条隧道'

$dnsOut = & $cfd tunnel route dns $TunnelName $hostname 2>&1 | Out-String
Say $dnsOut.Trim() DarkGray
if ($dnsOut -match 'already exists|already configured|exists') {
  Say "DNS 记录 $hostname 已存在，跳过" Green
} elseif ($LASTEXITCODE -ne 0) {
  Say 'DNS 绑定可能没成功，见上面的输出。' Yellow
  Say '如果提示域名不在这个账号下，说明第一步登录时选错了域名。' Yellow
} else {
  Say "已把 $hostname 指向隧道 ✔" Green
}

# ---------------------------------------------------------------- 5. 写配置
Head '第五步：写 cloudflared 配置'

New-Item -ItemType Directory -Force -Path $cfgDir | Out-Null
$cfgText = @"
# 由「固定域名.ps1」生成，改网址后重跑一次脚本即可
tunnel: $tunnelId
credentials-file: $($cred -replace '\\', '/')

ingress:
  - hostname: $hostname
    service: http://127.0.0.1:8080
  - service: http_status:404
"@
[System.IO.File]::WriteAllText($cfgYml, ($cfgText -replace "`r`n", "`n"), [System.Text.UTF8Encoding]::new($false))
Say "已写入 $cfgYml" Green
Say ''
Say '配置内容：' DarkGray
Say $cfgText DarkGray

# ---------------------------------------------------------------- 6. 改前端地址
if (-not $NoConfig) {
  Head '第六步：把前端指向这个固定域名'

  $cfgJs = Join-Path $root 'assets\config.js'
  $newBase = "https://$hostname"
  $js = [System.IO.File]::ReadAllText($cfgJs, [System.Text.UTF8Encoding]::new($false))
  $js2 = [regex]::Replace($js, "apiBase:\s*'[^']*'", "apiBase: '$newBase'")
  if ($js2 -ne $js) {
    [System.IO.File]::WriteAllText($cfgJs, $js2, [System.Text.UTF8Encoding]::new($false))
    Say "assets/config.js 的 apiBase 已改成 $newBase" Green
  } else {
    Say 'assets/config.js 里没找到 apiBase 这一行，请手动改。' Yellow
  }

  # 顺便把域名记到 data 目录，供启动脚本读取
  [System.IO.File]::WriteAllText(
    (Join-Path $root 'data\public-url.txt'), "https://$hostname`n", [System.Text.UTF8Encoding]::new($false))

  $git = Get-Command git -ErrorAction SilentlyContinue
  if ($git) {
    Say ''
    Say '正在提交并推送前端（GitHub Pages 会自动重新发布）...' Yellow
    git add -- assets/config.js 2>&1 | Out-Null
    git -c user.name=meihua -c user.email=meihua@users.noreply.github.com `
        commit -q -m "固定域名：$newBase" 2>&1 | Out-Null
    $env:GIT_SSH_COMMAND = 'ssh -i "' + ($root -replace '\\', '/') + '/data/_gh_ed25519" -o StrictHostKeyChecking=accept-new -o UserKnownHostsFile="' + ($root -replace '\\', '/') + '/data/_known_hosts"'
    git push -q origin main 2>&1 | Out-Null
    if ($LASTEXITCODE -eq 0) { Say '已推送 ✔' Green } else { Say '推送失败，可稍后手动 git push' Yellow }
  }
}

# ---------------------------------------------------------------- 7. 起隧道
Head '第七步：启动隧道'

# 先看后端在不在
$backendOk = $false
try {
  $req = [System.Net.HttpWebRequest]::Create('http://127.0.0.1:8080/api/health')
  $req.Proxy = $null; $req.Timeout = 4000
  $resp = $req.GetResponse(); $backendOk = ([int]$resp.StatusCode -eq 200); $resp.Close()
} catch { }

if (-not $backendOk) {
  Say '后端没在跑，正在启动 ...' Yellow
  Start-Process -FilePath 'node' -ArgumentList 'server.js' -WorkingDirectory $root -WindowStyle Hidden `
    -RedirectStandardOutput (Join-Path $root 'data\_server.out.log') `
    -RedirectStandardError  (Join-Path $root 'data\_server.err.log')
  for ($i = 0; $i -lt 25; $i++) {
    Start-Sleep -Milliseconds 700
    try {
      $req = [System.Net.HttpWebRequest]::Create('http://127.0.0.1:8080/api/health')
      $req.Proxy = $null; $req.Timeout = 3000
      $resp = $req.GetResponse(); $backendOk = ([int]$resp.StatusCode -eq 200); $resp.Close()
      if ($backendOk) { break }
    } catch { }
  }
  if ($backendOk) { Say '后端已启动 ✔' Green } else { Say '后端启动失败，请看 data\_server.err.log' Red }
}

# 关掉旧的隧道进程，免得端口/连接打架
Get-Process cloudflared -ErrorAction SilentlyContinue | ForEach-Object {
  Say "结束旧隧道进程 PID $($_.Id)" DarkGray
  Stop-Process -Id $_.Id -Force -ErrorAction SilentlyContinue
}
Start-Sleep -Seconds 1

Say '正在后台启动隧道 ...' Yellow
$logOut = Join-Path $root 'data\_tunnel.out.log'
$logErr = Join-Path $root 'data\_tunnel.err.log'
Start-Process -FilePath $cfd `
  -ArgumentList @('tunnel', '--config', $cfgYml, 'run', $tunnelId) `
  -WorkingDirectory $root -WindowStyle Hidden `
  -RedirectStandardOutput $logOut -RedirectStandardError $logErr | Out-Null

# 等隧道连上并验证
Say '等待隧道上线（最多 40 秒）...' Yellow
$ok = $false
for ($i = 1; $i -le 20; $i++) {
  Start-Sleep -Seconds 2
  try {
    $req = [System.Net.HttpWebRequest]::Create("https://$hostname/api/health")
    $req.Proxy = $null; $req.Timeout = 8000
    $resp = $req.GetResponse()
    $reader = New-Object System.IO.StreamReader($resp.GetResponseStream())
    $body = $reader.ReadToEnd(); $reader.Close(); $resp.Close()
    if ($body -match '"ok"\s*:\s*true') { $ok = $true; break }
  } catch { }
}
if ($ok) {
  Say ''
  Say '============================================' Green
  Say "  上线成功： https://$hostname" Green
  Say '============================================' Green
  Say '把上面这个网址发给客户和业务员，以后就不用再改了。' Green
} else {
  Say ''
  Say "隧道已启动，但 https://$hostname 暂时没验证通。" Yellow
  Say '可能原因：' Yellow
  Say '  · DNS 刚改，全球生效要 1~3 分钟，等一会儿再刷新' Yellow
  Say '  · 本机装了代理软件，代理把请求劫走了（换手机流量试一下）' Yellow
  Say "  · 日志：data\_tunnel.err.log" Yellow
}

Say ''
Say '以后启动用「固定域名启动.bat」，它会同时拉起后端和隧道。' Cyan
Say '想开机自启（需要管理员权限）：' DarkGray
Say '  data\cloudflared.exe service install' DarkGray
Say ''
if (-not $NoPause) { Read-Host '按回车退出（关掉这个窗口不影响隧道运行）' }
