#requires -Version 5.1
<#
  梅花伞 · 公网访问隧道启动器（serveo / OpenSSH 版）
  ---------------------------------------------------------------------------
  为什么用 serveo：
    Cloudflare 免费隧道（trycloudflare）现在对本机 IP 返回 429，拿不到地址；
    serveo 走系统自带的 OpenSSH，实测可用，且注册公钥后可以用「固定子域名」。

  它做的事：
    1) 确保后端 node server.js 在 8080 上跑着（没跑就自动拉起来）
    2) 用 ssh 建一条隧道，把 8080 暴露到公网
    3) 抓到公网地址 → 写进 data\public-url.txt + 追加 data\public-url-history.log
    4) 断了自动重连（退避 3/5/10/20/30 秒）

  三种工作模式（脚本自动判断）：
    A. 固定域名   —— 已注册公钥（见下），用 -R meihua2026:80:... 拿固定子域
    B. 匿名隧道   —— 没注册公钥，用 -R 80:... 拿随机子域，但【10 分钟会过期】
    C. 只开不报 —— 后端没起来时直接退出

  一次性准备（约 2 分钟，只需做一次）：
    1. 打开 https://console.serveo.net/ssh/keys
    2. 用 GitHub 或 Google 登录
    3. 把下面这行公钥整行粘贴进去并保存：
         ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIC4PI9c1zjmEFCSWn7H9Hot8+5bAUeeJVz8GQ/B952oR meihua-quote-serveo
       （私钥在本机 %USERPROFILE%\.ssh\meihua_serveo，不要外传）
    4. 登录后在 console.serveo.net → Domains 把 meihua2026 占下来
    做完这 4 步，以后地址就永远不变，也不会 10 分钟掉线。

  用法：
    双击  隧道启动.bat                正常运行（窗口别关）
    双击  隧道启动.bat -Anonymous     不看密钥，直接开匿名隧道
    隧道启动.bat -Sub 我的名字         换一个子域名
    隧道启动.bat -Restart             先杀掉旧的 ssh 隧道再起
    隧道启动.bat -Install             装开机自启
#>

[CmdletBinding()]
param(
    [int]$Port = 8080,
    [string]$Sub = '',
    [string]$KeyPath = '',
    [switch]$Anonymous,
    [switch]$Restart,
    [switch]$NoBackend,
    [switch]$Install,
    [switch]$Uninstall
)

$ErrorActionPreference = 'Stop'
try { [Console]::OutputEncoding = [System.Text.Encoding]::UTF8 } catch { }
$ProgressPreference = 'SilentlyContinue'

$Root      = Split-Path -Parent $MyInvocation.MyCommand.Definition
$DataDir   = Join-Path $Root 'data'
$UrlFile   = Join-Path $DataDir 'public-url.txt'
$HistFile  = Join-Path $DataDir 'public-url-history.log'
$SubFile   = Join-Path $DataDir 'subdomain.txt'
$OutLog    = Join-Path $DataDir '_tunnel.out.log'
$ErrLog    = Join-Path $DataDir '_tunnel.err.log'
$BatPath   = Join-Path $Root '隧道启动.bat'

if (-not (Test-Path $DataDir)) { New-Item -ItemType Directory -Path $DataDir -Force | Out-Null }

function Say([string]$Text, [string]$Color = 'Gray') { Write-Host $Text -ForegroundColor $Color }
function Rule { Say ('-' * 74) 'DarkGray' }
function Stamp { (Get-Date).ToString('yyyy-MM-dd HH:mm:ss') }

$SSH = 'C:\Windows\System32\OpenSSH\ssh.exe'
if (-not (Test-Path $SSH)) {
    $g = Get-Command ssh -ErrorAction SilentlyContinue
    if (-not $g) { Say '  [错误] 找不到 ssh.exe（Windows 自带的 OpenSSH 客户端）' 'Red'; exit 1 }
    $SSH = $g.Source
}

$DefaultPub = 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIC4PI9c1zjmEFCSWn7H9Hot8+5bAUeeJVz8GQ/B952oR meihua-quote-serveo'

# ===========================================================================
# 开机自启
# ===========================================================================
$StartupDir = [Environment]::GetFolderPath('Startup')
$LnkPath    = Join-Path $StartupDir '梅花伞-公网隧道.lnk'

if ($Install -or $Uninstall) {
    Rule
    if ($Uninstall) {
        if (Test-Path $LnkPath) { Remove-Item $LnkPath -Force; Say "  已取消开机自启：$LnkPath" 'Green' }
        else { Say '  本来就没有装开机自启。' 'Yellow' }
        Rule; exit 0
    }
    if (-not (Test-Path $BatPath)) { Say "  [错误] 找不到 $BatPath" 'Red'; exit 1 }
    $ws = New-Object -ComObject WScript.Shell
    $lnk = $ws.CreateShortcut($LnkPath)
    $lnk.TargetPath       = $BatPath
    $lnk.WorkingDirectory = $Root
    $lnk.WindowStyle      = 1
    $lnk.Description      = '梅花伞 定制报价系统 - 公网访问隧道'
    $lnk.Save()
    Say "  已装好开机自启：$LnkPath" 'Green'
    Say '  下次开机约 1 分钟后，地址会自动出现在 data\public-url.txt' 'DarkGray'
    Rule; exit 0
}

# ===========================================================================
# 后端
# ===========================================================================
function Test-Backend {
    try {
        $r = Invoke-WebRequest -Uri "http://127.0.0.1:$Port/api/health" -UseBasicParsing -TimeoutSec 3
        return ($r.StatusCode -eq 200)
    } catch { return $false }
}

function Start-Backend {
    if (Test-Backend) { Say "  后端 :$Port 已在运行" 'DarkGreen'; return $true }
    $node = $null
    foreach ($c in @('D:\node.exe', (Join-Path $env:ProgramFiles 'nodejs\node.exe'))) {
        if (Test-Path $c) { $node = $c; break }
    }
    if (-not $node) { $g = Get-Command node -ErrorAction SilentlyContinue; if ($g) { $node = $g.Source } }
    if (-not $node) { Say '  [错误] 找不到 node.exe' 'Red'; return $false }

    Say "  正在启动后端（$node server.js）..." 'Gray'
    Start-Process -FilePath $node -ArgumentList 'server.js' -WorkingDirectory $Root -WindowStyle Hidden `
        -RedirectStandardOutput (Join-Path $DataDir '_server.out.log') `
        -RedirectStandardError  (Join-Path $DataDir '_server.err.log') | Out-Null
    for ($i = 0; $i -lt 40; $i++) {
        Start-Sleep -Milliseconds 500
        if (Test-Backend) { Say '  后端已就绪' 'DarkGreen'; return $true }
    }
    Say '  [错误] 后端 20 秒内没起来，看 data\_server.err.log' 'Red'
    return $false
}

# ===========================================================================
# 隧道
# ===========================================================================
function Read-Shared([string]$Path) {
    # ssh.exe 会一直占着日志文件，普通 ReadAllText 会抛「正由另一进程使用」。
    # 必须用 FileShare.ReadWrite 打开才能边写边读。
    if (-not (Test-Path $Path)) { return '' }
    try {
        $fs = [System.IO.File]::Open($Path, [System.IO.FileMode]::Open,
                                     [System.IO.FileAccess]::Read,
                                     [System.IO.FileShare]::ReadWrite)
        try {
            $sr = New-Object System.IO.StreamReader($fs, [System.Text.Encoding]::UTF8)
            return $sr.ReadToEnd()
        } finally { $fs.Dispose() }
    } catch { return '' }
}

function Get-Url {
    $text = (Read-Shared $OutLog) + "`n" + (Read-Shared $ErrLog)
    $m = [regex]::Matches($text, 'https://[a-z0-9][a-z0-9-]*\.serveousercontent\.com')
    if ($m.Count -gt 0) { return $m[$m.Count - 1].Value }
    return $null
}

function Stop-OldTunnels {
    $n = 0
    foreach ($p in (Get-Process ssh -ErrorAction SilentlyContinue)) {
        try { $p | Stop-Process -Force; $n++ } catch { }
    }
    if ($n -gt 0) { Say "  已清理 $n 个旧 ssh 隧道进程" 'DarkYellow' }
}

# ===========================================================================
# 开跑
# ===========================================================================
Rule
Say '  梅花伞 · 定制报价系统 —— 公网访问启动器' 'Cyan'
Say '  通道：serveo（系统自带 OpenSSH）' 'DarkGray'
Rule

Say '  [1/3] 检查后端' 'White'
if (-not $NoBackend) {
    if (-not (Start-Backend)) { Say '  后端起不来，先退出。' 'Red'; Rule; exit 1 }
} else { Say '  已跳过' 'DarkGray' }

Say '  [2/3] 检查身份与子域名' 'White'
if (-not $KeyPath) {
    $KeyPath = Join-Path $env:USERPROFILE '.ssh\meihua_serveo'
}
if (-not $Sub -and (Test-Path $SubFile)) {
    $Sub = (Get-Content $SubFile -Raw -ErrorAction SilentlyContinue).Trim()
}

$useKey = (-not $Anonymous) -and (Test-Path $KeyPath)
$fixed  = $false   # 是否走「固定子域名」模式

if ($useKey) {
    Say "  私钥：$KeyPath" 'DarkGray'
    if ($Sub) {
        Say "  目标子域名：$Sub（需要已在 console.serveo.net → Domains 认领）" 'DarkGray'
        $fixed = $true
        Set-Content -Path $SubFile -Value $Sub -Encoding ASCII
    } else {
        Say '  未指定子域名，将使用 serveo 分配的随机子域（仍保持登录身份，不掉线）' 'DarkGray'
    }
} else {
    Say '  [提示] 未使用密钥 = 匿名隧道，10 分钟会过期' 'Yellow'
    Say "  一次性注册（2 分钟）可永久解决，公钥如下：" 'Gray'
    Say "    $DefaultPub" 'DarkCyan'
    Say '  粘贴到 https://console.serveo.net/ssh/keys' 'DarkCyan'
    Say '  做完后重跑本脚本即可。' 'Gray'
}

if ($Restart) { Stop-OldTunnels }

Say '  [3/3] 建立公网隧道' 'White'
Rule

$lastUrl = $null
if (Test-Path $UrlFile) { $lastUrl = (Get-Content $UrlFile -EA SilentlyContinue | Select-Object -First 1) }
if ($lastUrl) { Say "  上次的地址：$lastUrl" 'DarkGray' }

$attempt    = 0
$currentUrl = $null
$proc       = $null
$fallback   = $false

try {
    while ($true) {
        $attempt++
        if ($attempt -gt 1) {
            $waits = @(3, 5, 10, 20, 30, 30)
            $w = $waits[[Math]::Min($attempt - 2, $waits.Count - 1)]
            Say ''
            Say "  第 $attempt 次尝试，${w} 秒后重连 ..." 'Yellow'
            Start-Sleep -Seconds $w
        }

        Remove-Item $OutLog, $ErrLog -Force -ErrorAction SilentlyContinue

        if ($fixed -and -not $fallback) { $fwd = "$Sub`:80`:127.0.0.1:$Port" }
        else { $fwd = "80:127.0.0.1:$Port" }

        $sshArgs = @(
            '-o', 'StrictHostKeyChecking=accept-new',
            '-o', 'UserKnownHostsFile=NUL',
            '-o', 'ServerAliveInterval=20',
            '-o', 'ServerAliveCountMax=3',
            '-o', 'ExitOnForwardFailure=yes',
            '-o', 'ConnectTimeout=20'
        )
        if ($useKey) { $sshArgs += @('-i', "`"$KeyPath`"", '-o', 'IdentitiesOnly=yes') }
        $sshArgs += @('-R', $fwd, 'serveo.net')

        Say ("  模式：" + $(if ($fixed -and -not $fallback) { "固定子域名 $Sub" } else { '随机子域名' })) 'Gray'
        Say '  正在连接 serveo.net ...' 'Gray'

        $proc = Start-Process -FilePath $SSH -ArgumentList $sshArgs -WindowStyle Hidden -PassThru `
            -RedirectStandardOutput $OutLog -RedirectStandardError $ErrLog

        # 等地址
        $url = $null
        for ($i = 0; $i -lt 60; $i++) {
            Start-Sleep -Milliseconds 500
            $url = Get-Url
            if ($url) { break }
            if ($proc.HasExited) { break }
        }

        if (-not $url) {
            $errText = (Read-Shared $ErrLog) + "`n" + (Read-Shared $OutLog)

            # 密钥没注册 → 退回匿名模式
            if ($useKey -and $errText -match 'Permission denied') {
                Say '  [提示] serveo 不认这把密钥（还没在控制台注册）' 'Yellow'
                Say '         本次改用匿名隧道（10 分钟过期），并记住不要再试密钥。' 'Yellow'
                $useKey = $false
                $fixed  = $false
                try { if (-not $proc.HasExited) { $proc | Stop-Process -Force } } catch { }
                continue
            }
            # 固定子域被占 → 退回随机
            if ($fixed -and -not $fallback -and $errText -match 'remote port forwarding failed') {
                Say "  [提示] 子域名 $Sub 不可用（没认领 / 已被占用），改用随机子域" 'Yellow'
                $fallback = $true
                try { if (-not $proc.HasExited) { $proc | Stop-Process -Force } } catch { }
                continue
            }

            Say '  [失败] 这次没拿到地址' 'Red'
            foreach ($l in ($errText -split "`r?`n" | Where-Object { $_.Trim() } | Select-Object -Last 4)) {
                Say "    $($l.Trim())" 'DarkGray'
            }
            try { if (-not $proc.HasExited) { $proc | Stop-Process -Force } } catch { }
            if ($attempt -ge 6) { $attempt = 1 }
            continue
        }

        # 固定子域模式下，serveo 有时不报错、直接甩一个随机 *.serveousercontent.com 地址。
        # 这种情况必须明确告诉用户「固定域名没生效」，否则他以为地址已经固定了。
        if ($fixed -and -not $fallback -and $Sub -and ($url -notmatch "^https://$([regex]::Escape($Sub))\.serveousercontent\.com")) {
            Say ''
            Say "  [重要] 没拿到固定地址 https://$Sub.serveousercontent.com" 'Red'
            Say '         这次给的是临时地址，会变。原因：serveo 还不认这台电脑的密钥。' 'Yellow'

            # serveo 会把「注册公钥」的一次性链接打出来，直接转给用户，省得他自己找。
            $allText = (Read-Shared $OutLog) + "`n" + (Read-Shared $ErrLog)
            $reg = [regex]::Match($allText, 'https://console\.serveo\.net/ssh/keys\?add=[A-Za-z0-9%\.\-_]+')
            Say ''
            Say '  第 1 步：浏览器打开下面这个链接，用 GitHub 或 Google 登录一次' 'White'
            Say '           （登录后公钥就登记了，以后不用再登）' 'Gray'
            if ($reg.Success) { Say "           $($reg.Value)" 'Cyan' }
            else { Say '           https://console.serveo.net/ssh/keys' 'Cyan' }
            Say ''
            Say "  第 2 步：同一网站进 Domains，把 $Sub 加成你的子域" 'White'
            Say '  第 3 步：回来重跑本脚本，就会得到固定地址' 'White'
            Say ''
            $fixed = $false
        }

        $currentUrl = $url
        Set-Content -Path $UrlFile -Value $url -Encoding ASCII
        Add-Content -Path $HistFile -Value ("{0}`t{1}" -f (Stamp), $url) -Encoding UTF8

        Say ''
        Say '  ==================================================================' 'Green'
        Say '   公网地址（发给别人就发这个）' 'Green'
        Say '' 'Green'
        Say "   $url" 'White'
        Say '' 'Green'
        Say '  ==================================================================' 'Green'
        Say "   本机：http://127.0.0.1:$Port" 'DarkGray'
        Say "   已存：data\public-url.txt" 'DarkGray'
        if (-not $useKey) {
            Say '' 'DarkGray'
            Say '   [注意] 匿名隧道 10 分钟会断开，脚本会自动重连，但地址可能会变。' 'Yellow'
            Say '          注册公钥+认领子域名后地址就固定了（见文件开头说明）。' 'Yellow'
        }
        Say '' 'DarkGray'
        Say '   * 这个窗口不要关，关了别人就打不开了。' 'Yellow'
        Say ''
        if ($lastUrl -and $lastUrl -ne $url) {
            Say "   [注意] 和上次不同，旧的 $lastUrl 已失效。" 'DarkYellow'
            Say ''
        }

        # 监视
        while (-not $proc.HasExited) {
            Start-Sleep -Seconds 2
            $n = Get-Url
            if ($n -and $n -ne $currentUrl) {
                $currentUrl = $n
                Set-Content -Path $UrlFile -Value $n -Encoding ASCII
                Add-Content -Path $HistFile -Value ("{0}`t{1}" -f (Stamp), $n) -Encoding UTF8
                Say ''
                Say "   地址更新为：$n" 'Cyan'
                Say ''
            }
        }

        Say ''
        Say "  [断开] 隧道退出（code=$($proc.ExitCode)）" 'Red'
        $lastUrl = $currentUrl
    }
}
finally {
    if ($proc -and -not $proc.HasExited) { try { $proc | Stop-Process -Force } catch { } }
    Rule
    Say '  已退出。' 'DarkGray'
}
