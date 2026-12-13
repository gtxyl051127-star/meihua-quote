# ============================================================================
#  局域网访问：让同一个 WiFi 下的同事 / 手机直接用 IP 地址打开报价系统
# ----------------------------------------------------------------------------
#  用法：先双击「启动.bat」把服务跑起来，再双击本文件。
#        本文件会打印这台电脑的局域网 IP，把它发给同事即可，
#        例如 http://192.168.2.55:8080/
#
#  说明：为什么不用域名 —— 局域网里直接用 IP 就行，不需要域名、不需要备案。
#        但 IP 只在同一个 WiFi / 同一个路由器下有效，外网打不开。
#        要给外地客户用，请用「公网访问.bat」或「一键上线.ps1」。
# ============================================================================

$ErrorActionPreference = 'Continue'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root

function Say($m, $c = 'White') { Write-Host $m -ForegroundColor $c }

Say ''
Say '============================================' Cyan
Say '  梅花伞 · 局域网访问（IP 地址，不用域名）' Cyan
Say '============================================' Cyan
Say ''

# ---------- 1. 服务是否在跑 ----------
$up = $false
try {
  if ((Invoke-WebRequest 'http://127.0.0.1:8080/api/health' -UseBasicParsing -TimeoutSec 3).StatusCode -eq 200) { $up = $true }
} catch { }

if (-not $up) {
  Say '服务没在跑，正在帮你启动 ...' Yellow
  Start-Process -FilePath 'node' -ArgumentList 'server.js' -WorkingDirectory $root -WindowStyle Hidden `
    -RedirectStandardOutput (Join-Path $root 'data\_server.out.log') `
    -RedirectStandardError  (Join-Path $root 'data\_server.err.log')
  for ($i = 0; $i -lt 25; $i++) {
    Start-Sleep -Milliseconds 700
    try { if ((Invoke-WebRequest 'http://127.0.0.1:8080/api/health' -UseBasicParsing -TimeoutSec 3).StatusCode -eq 200) { $up = $true; break } } catch { }
  }
  if (-not $up) { Say '启动失败，请看 data\_server.err.log' Red; Read-Host '按回车退出'; exit 1 }
  Say '服务已启动' Green
} else {
  Say '服务正在运行' Green
}
Say ''

# ---------- 2. 列出可用的局域网地址 ----------
# 只取真实网卡：VMware / VirtualBox / Hyper-V 的虚拟网卡别人连不上，排除掉
$skip = 'VMware|VirtualBox|Hyper-V|Loopback|Teredo|isatap|vEthernet|Bluetooth|WAN Miniport'
$ips = Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue |
  Where-Object {
    $_.IPAddress -notlike '127.*' -and
    $_.IPAddress -notlike '169.254.*' -and
    $_.InterfaceAlias -notmatch $skip
  } |
  Sort-Object InterfaceAlias

if (-not $ips) {
  Say '没有找到局域网 IP —— 请确认电脑连上了 WiFi 或网线。' Red
  Read-Host '按回车退出'
  exit 1
}

Say '把这个地址发给同一个 WiFi 的同事 / 手机：' Cyan
Say ''
foreach ($ip in $ips) {
  Say ("   http://{0}:8080/     （{1}）" -f $ip.IPAddress, $ip.InterfaceAlias) Green
}
Say ''

# ---------- 3. 自检 ----------
# 注意：本机开了代理软件（如 Clash / v2ray）时，Invoke-WebRequest 会走系统代理去连
# 内网 IP，必然失败——这不是服务的问题。这里显式绕开代理直连一次。
function Test-Local($url) {
  try {
    $req = [System.Net.HttpWebRequest]::Create($url)
    $req.Proxy = $null
    $req.Timeout = 6000
    $resp = $req.GetResponse()
    $code = [int]$resp.StatusCode
    $resp.Close()
    return $code
  } catch { return $null }
}

$first = $ips[0].IPAddress
$code = Test-Local "http://${first}:8080/api/health"
if ($code -eq 200) {
  Say "自检通过：http://${first}:8080/api/health 返回 200" Green
} else {
  Say "自检没连上（$first:8080）" Yellow
  Say '  · 常见原因：本机装了代理软件（Clash / v2ray 等），把内网 IP 也代理走了。' Yellow
  Say '    你自己的浏览器可能打不开，但别人的电脑通常正常，可以直接让对方试。' Yellow
  Say '  · 若别人也打不开，多半是 Windows 防火墙挡住了 Node.js：' Yellow
  Say '    首次运行 node 时系统会弹「允许访问」，要勾选「专用网络」并允许。' Yellow
}
Say ''

Say '几点说明：' Yellow
Say '  · 这个 IP 只在同一个 WiFi / 同一个路由器下有效，外网打不开。' Yellow
Say '  · 电脑换 WiFi 或路由器重启后 IP 可能变，重新跑一次本文件看新地址。' Yellow
Say '  · 这台电脑要一直开着、别睡眠，别人才能访问。' Yellow
Say '  · 要给外地客户用，请用「公网访问.bat」或「一键上线.ps1」。' Yellow
Say ''
Say '登录账号：客户 13800000001 / 8888   业务员 1024 / 8888   管理员 admin / admin888' DarkGray
Say '上线前务必改掉这些演示密码。' DarkGray
Say ''
if (-not $env:MEIHUA_NO_PAUSE) { Read-Host '按回车退出（关掉这个窗口不影响服务运行）' }
