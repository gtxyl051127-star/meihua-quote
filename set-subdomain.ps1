# ============================================================
# 梅花伞 · 换固定地址（serveo 子域）
# ------------------------------------------------------------
#   用法：  powershell -ExecutionPolicy Bypass -File set-subdomain.ps1 -Sub 新名字
#   一般不用手敲，双击「换固定地址.bat」输入新名字即可。
#
#   做的事（按顺序，任何一步失败就停下，不改后面的东西）：
#     1) 校验名字合法（a-z 0-9 短横线，不能被别人占了 - 先实拨一次）
#     2) 写 data\_serveo\subdomain.txt
#     3) 改 assets\config.js 的 apiBase
#     4) 重启隧道 + 看护
#     5) 提交并推送 GitHub（触发 Pages 重新发布）
#     6) 等 Pages 真的更新了再报成功
# ============================================================
param(
  [Parameter(Mandatory = $true)][string]$Sub,
  [switch]$NoPush
)

$ErrorActionPreference = 'Stop'
$root    = 'D:\梅花伞'
$dataDir = Join-Path $root 'data'
$keyDir  = Join-Path $dataDir '_serveo'
$key     = Join-Path $keyDir 'id_ed25519'
$known   = Join-Path $dataDir '_serveo_known_hosts'
$subFile = Join-Path $keyDir 'subdomain.txt'
$cfgJs   = Join-Path $root 'assets\config.js'
$pagesUrl = 'https://gtxyl051127-star.github.io/meihua-quote/'
$gitKey  = Join-Path $dataDir '_gh_ed25519'
$ghKnown = Join-Path $dataDir '_known_hosts'

function Say($m, $c = 'Gray') { Write-Host "  $m" -ForegroundColor $c }
function Head($m) { Write-Host ""; Write-Host "== $m" -ForegroundColor Cyan }

$Sub = $Sub.Trim().ToLower()
Say "" 'Black'

Head "第一步：检查名字"
if ($Sub -notmatch '^[a-z0-9][a-z0-9-]{2,40}$') {
  Say "名字不合法：$Sub" Red
  Say "只能用 a-z、0-9、短横线，3-40 个字符，不能以短横线开头。" Yellow
  exit 2
}
Say "名字：$Sub" Green

if (-not (Test-Path $key)) {
  Say "找不到 serveo 密钥：$key" Red
  exit 3
}

# 实拨一次，确认这个名字能拿到（serveo 不校验归属，但可能被别人占着）
Head "第二步：试拨一次，确认名字可用"
$out = Join-Path $dataDir '_sub_probe.out'
$err = Join-Path $dataDir '_sub_probe.err'
Remove-Item $out, $err -Force -ErrorAction SilentlyContinue
$probeArgs = @(
  '-T', '-o', 'StrictHostKeyChecking=accept-new', '-o', ("UserKnownHostsFile=" + $known),
  '-o', 'ExitOnForwardFailure=yes', '-o', 'ConnectTimeout=25', '-o', 'IdentitiesOnly=yes',
  '-i', $key, '-R', ("{0}:80:127.0.0.1:8080" -f $Sub), 'serveo.net'
)
$p = Start-Process -FilePath 'ssh' -ArgumentList $probeArgs -WindowStyle Hidden `
      -RedirectStandardOutput $out -RedirectStandardError $err -PassThru
$ok = $false
for ($i = 0; $i -lt 25; $i++) {
  Start-Sleep -Seconds 1
  $t = ''
  foreach ($f in @($out, $err)) { if (Test-Path $f) { $t += (Get-Content $f -Raw -ErrorAction SilentlyContinue) } }
  if ($t -match ('https://' + [regex]::Escape($Sub) + '\.serveousercontent\.com')) { $ok = $true; break }
  if ($p.HasExited) { break }
}
if (-not $p.HasExited) { Stop-Process -Id $p.Id -Force -ErrorAction SilentlyContinue }

if (-not $ok) {
  $e = ''
  foreach ($f in @($err, $out)) { if (Test-Path $f) { $e += (Get-Content $f -Raw -ErrorAction SilentlyContinue) } }
  Say "这个名字这次没拨通，什么都没改。" Red
  if ($e -match 'remote port forwarding failed') {
    Say "serveo 说子域被占：$Sub 已经有人用了（或者你刚才那条隧道还没释放）。换一个名字，或等 60 秒重试。" Yellow
  } elseif ($e -match 'To request a particular subdomain') {
    Say "serveo 要你先注册公钥：打开 data\_serveo\register-url.txt 里的链接，注册一次即可。" Yellow
  } else {
    Say ("原始输出：" + (($e -replace '\s+', ' ').Trim())) DarkGray
  }
  exit 4
}
Say "名字可用，已拿到 https://$Sub.serveousercontent.com" Green

Head "第三步：写配置"
[System.IO.File]::WriteAllText($subFile, "$Sub`n", [System.Text.UTF8Encoding]::new($false))
Say "data\_serveo\subdomain.txt  = $Sub"

if (-not (Test-Path $cfgJs)) {
  Say "找不到 $cfgJs" Red
  exit 5
}
$newUrl = "https://$Sub.serveousercontent.com"
$js = [System.IO.File]::ReadAllText($cfgJs, [System.Text.UTF8Encoding]::new($false))
$js2 = [regex]::Replace($js, "apiBase:\s*'[^']*'", "apiBase: '$newUrl'")
if ($js2 -ne $js) {
  [System.IO.File]::WriteAllText($cfgJs, $js2, [System.Text.UTF8Encoding]::new($false))
  Say "assets\config.js  apiBase = $newUrl"
} else {
  Say "assets\config.js  已经是 $newUrl，没改"
}

Head "第四步：重启隧道和看护"
$old = @(Get-CimInstance Win32_Process -Filter "Name='ssh.exe'" -ErrorAction SilentlyContinue |
         Where-Object { $_.CommandLine -and $_.CommandLine -match 'serveo\.net' })
foreach ($o in $old) {
  Say "结束旧隧道 pid=$($o.ProcessId)"
  Stop-Process -Id $o.ProcessId -Force -ErrorAction SilentlyContinue
}
$ka = @(Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" -ErrorAction SilentlyContinue |
        Where-Object { $_.CommandLine -and $_.CommandLine -match '-File\s+[^\s]*keepalive\.ps1' })
foreach ($o in $ka) {
  Say "结束旧看护 pid=$($o.ProcessId)"
  Stop-Process -Id $o.ProcessId -Force -ErrorAction SilentlyContinue
}
Start-Sleep -Seconds 3

& "$env:WINDIR\System32\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -ExecutionPolicy Bypass `
  -File (Join-Path $root 'keepalive-setup.ps1') -Action start | Out-Null

$up = $false
for ($i = 0; $i -lt 30; $i++) {
  Start-Sleep -Seconds 2
  try {
    $r = Invoke-WebRequest "$newUrl/api/health" -TimeoutSec 8 -UseBasicParsing
    if ($r.StatusCode -eq 200) { $up = $true; break }
  } catch { }
}
if ($up) { Say "新地址已能访问：$newUrl" Green }
else { Say "新地址暂时还不通，看护会继续重连；稍后可双击「公网上线.bat」选 2 看状态。" Yellow }

Head "第五步：推送 GitHub"
if ($NoPush) {
  Say "跳过了（-NoPush）"
} else {
  $env:GIT_SSH_COMMAND = 'ssh -i "' + $gitKey + '" -o IdentitiesOnly=yes -o StrictHostKeyChecking=no -o UserKnownHostsFile="' + $ghKnown + '"'
  Push-Location $root
  try {
    & git add assets/config.js 2>&1 | Out-Null
    $st = (& git status --porcelain) -join ''
    if ($st -match 'config\.js') {
      & git -c user.name="meihua" -c user.email="meihua@local" commit -m "chore: 固定地址改为 $Sub" 2>&1 | Out-Null
      & git push origin main 2>&1 | Out-Null
      Say "已提交并推送"
    } else {
      Say "config.js 没有变化，不用推"
    }
  } catch {
    Say "推送失败：$($_.Exception.Message)" Red
    Say "可以手动执行：git push origin main" Yellow
  } finally {
    Pop-Location
  }
}

Head "第六步：等页面更新"
$hit = $false
for ($i = 0; $i -lt 30; $i++) {
  Start-Sleep -Seconds 6
  try {
    $c = (Invoke-WebRequest ($pagesUrl + 'assets/config.js') -UseBasicParsing -TimeoutSec 12 -Headers @{ 'Cache-Control' = 'no-cache' }).Content
    if ($c -match [regex]::Escape($Sub)) { $hit = $true; break }
  } catch { }
}
if ($hit) { Say "页面已更新，可以用了。" Green }
else { Say "页面还没更新（GitHub 偶尔慢），过一两分钟刷新即可。" Yellow }

Write-Host ""
Write-Host "  新的固定地址：$newUrl" -ForegroundColor Green
Write-Host "  页面地址    ：$pagesUrl" -ForegroundColor Green
Write-Host "  记得通知客户用新地址。" -ForegroundColor Yellow
Write-Host ""
