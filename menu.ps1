# ============================================================
# 梅花伞 · 各个 .bat 入口的中文界面
# ------------------------------------------------------------
#   为什么中文放在这里而不在 .bat 里：
#   Windows 的命令解释器按系统 OEM 代码页（中文系统是 936/GBK）逐字节
#   读 .bat 文件。UTF-8 的中文是 3 字节，被当成 GBK 读会把后面的换行
#   一起吃掉，cmd 于是把下一行的半截当命令执行 —— 屏幕上就是
#   'utionPolicy' is not recognized as an internal command 这种鬼东西。
#   所以所有 .bat 只写英文（纯 ASCII），中文界面一律由本脚本打印。
#
#   用法（都由对应的 .bat 调用，不用手敲）：
#     menu.ps1 -Action online      公网上线 / 看状态 / 停公网
#     menu.ps1 -Action subdomain   换固定地址
#     menu.ps1 -Action autostart   开关开机自启
#     menu.ps1 -Action local       本机启动
# ============================================================
param([Parameter(Mandatory = $true)][ValidateSet('start', 'online', 'subdomain', 'autostart', 'local')][string]$Action)

$ErrorActionPreference = 'Continue'
$root    = 'D:\梅花伞'
$dataDir = Join-Path $root 'data'
$setup   = Join-Path $root 'keepalive-setup.ps1'
$subSet  = Join-Path $root 'set-subdomain.ps1'
$subFile = Join-Path $dataDir '_serveo\subdomain.txt'
$urlFile = Join-Path $dataDir 'public-url.txt'

$sub = 'meihualong'
if (Test-Path $subFile) {
  $t = ([System.IO.File]::ReadAllText($subFile)).Trim()
  if ($t -match '^[a-z0-9][a-z0-9-]*$') { $sub = $t }
}
$publicUrl = "https://$sub.serveousercontent.com"
$pageUrl   = 'https://gtxyl051127-star.github.io/meihua-quote/'

function RunSetup([string]$a) {
  & "$env:WINDIR\System32\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -ExecutionPolicy Bypass -File $setup -Action $a
}

switch ($Action) {

  'online' {
    Write-Host ""
    Write-Host "============================================================" -ForegroundColor DarkCyan
    Write-Host "   梅花伞报价系统 · 公网上线" -ForegroundColor White
    Write-Host "============================================================" -ForegroundColor DarkCyan
    Write-Host ""
    Write-Host "   固定公网地址（永远不变，发给客户就是这个）：" -ForegroundColor Gray
    Write-Host "     $publicUrl" -ForegroundColor Green
    Write-Host ""
    Write-Host "   页面地址（同一个系统的前端皮肤）：" -ForegroundColor Gray
    Write-Host "     $pageUrl" -ForegroundColor DarkGray
    Write-Host ""
    Write-Host "   两个地址打开是同一套系统、同一个数据库，用哪个都行。" -ForegroundColor DarkGray
    Write-Host ""
    Write-Host "------------------------------------------------------------" -ForegroundColor DarkGray
    Write-Host "   1  上线（启动后端 + 固定地址，并设为开机自启）  " -NoNewline
    Write-Host "推荐" -ForegroundColor Green
    Write-Host "   2  查看当前状态"
    Write-Host "   3  停止公网（关掉隧道，只留本机 127.0.0.1:8080）"
    Write-Host "   0  退出"
    Write-Host "------------------------------------------------------------" -ForegroundColor DarkGray
    Write-Host ""
    $ch = (Read-Host "请选择 [1/2/3/0]").Trim()

    if ($ch -eq '1') {
      Write-Host ""
      Write-Host "[1/2] 启动看护（后端 + 固定地址隧道）..." -ForegroundColor Cyan
      RunSetup 'on'
      Write-Host ""
      Write-Host "[2/2] 等 6 秒看结果 ..." -ForegroundColor Cyan
      Start-Sleep -Seconds 6
      RunSetup 'status'
      Write-Host "说明：" -ForegroundColor Gray
      Write-Host "  · 以后开机会自动上线，不用再双击任何 bat。" -ForegroundColor Gray
      Write-Host "  · 电脑别休眠：电源选项里把「睡眠」设为「从不」。" -ForegroundColor Gray
      Write-Host "  · 把地址发给客户后可以存进收藏夹，以后直接打开。" -ForegroundColor Gray
    }
    elseif ($ch -eq '2') {
      RunSetup 'status'
    }
    elseif ($ch -eq '3') {
      Write-Host ""
      Write-Host "正在停止公网隧道和看护（本机 127.0.0.1:8080 继续可用）..." -ForegroundColor Cyan
      RunSetup 'stop'
      Write-Host ""
      RunSetup 'status'
      Write-Host "要重新上线，再双击本文件选 1。" -ForegroundColor Yellow
    }
    else { return 0 }
    return 0
  }

  'subdomain' {
    Write-Host ""
    Write-Host "============================================================" -ForegroundColor DarkCyan
    Write-Host "   梅花伞报价系统 · 换固定地址" -ForegroundColor White
    Write-Host "============================================================" -ForegroundColor DarkCyan
    Write-Host ""
    Write-Host "   现在的固定地址：" -ForegroundColor Gray
    Write-Host "     $publicUrl" -ForegroundColor Green
    Write-Host ""
    Write-Host "   什么时候需要换？" -ForegroundColor Gray
    Write-Host "     serveo 把 $sub 这个名字长期占着、导致你这边一直报" -ForegroundColor Gray
    Write-Host "     remote port forwarding failed，且等 60 秒重连多次都好不了时。" -ForegroundColor Gray
    Write-Host ""
    Write-Host "   换了之后要做的事：" -ForegroundColor Gray
    Write-Host "     1) 本脚本会自动改 assets\config.js 并推送 GitHub，" -ForegroundColor Gray
    Write-Host "        页面（GitHub Pages）继续用新地址找后端。" -ForegroundColor Gray
    Write-Host "     2) 客户那边要用新地址打开，旧地址失效 —— 记得通知他们。" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "   注意：地址里只能用 a-z 0-9 和短横线，越长越不容易和别人撞。" -ForegroundColor DarkGray
    Write-Host ""
    $newSub = (Read-Host "请输入新的地址前缀（直接回车取消）").Trim()
    if (-not $newSub) {
      Write-Host ""
      Write-Host "已取消，什么都没改。" -ForegroundColor Yellow
      return 0
    }
    & "$env:WINDIR\System32\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -ExecutionPolicy Bypass -File $subSet -Sub $newSub
    return $LASTEXITCODE
  }

  'autostart' {
    Write-Host ""
    Write-Host "============================================================" -ForegroundColor DarkCyan
    Write-Host "   梅花伞报价系统 · 开机自启设置" -ForegroundColor White
    Write-Host "============================================================" -ForegroundColor DarkCyan
    Write-Host ""
    Write-Host "   1  开启开机自启（推荐）"
    Write-Host "   2  关闭开机自启"
    Write-Host "   3  查看当前状态"
    Write-Host "   0  退出"
    Write-Host ""
    Write-Host "   提示：公网上线.bat 选 1 已经包含了「开启自启」，" -ForegroundColor DarkGray
    Write-Host "         平时用那个就行，这里是单独的开关。" -ForegroundColor DarkGray
    Write-Host ""
    $ch = (Read-Host "请选择 [1/2/3/0]").Trim()
    if ($ch -eq '1') { RunSetup 'on' }
    elseif ($ch -eq '2') { RunSetup 'off' }
    elseif ($ch -eq '3') { RunSetup 'status' }
    else { return 0 }
    if ($ch -eq '1' -or $ch -eq '2') {
      Write-Host ""
      RunSetup 'status'
    }
    return 0
  }

  { $_ -in @('local', 'start') } {
    Write-Host ""
    Write-Host "============================================================" -ForegroundColor DarkCyan
    Write-Host "   梅花伞 · 定制报价系统（本机启动）" -ForegroundColor White
    Write-Host "============================================================" -ForegroundColor DarkCyan
    Write-Host ""

    $node = 'D:\node.exe'
    if (-not (Test-Path $node)) {
      $c = Get-Command node -ErrorAction SilentlyContinue
      if ($c) { $node = $c.Source }
    }
    if (-not $node) {
      Write-Host "[错误] 没找到 Node.js，请先安装 Node.js 22 或更高版本。" -ForegroundColor Red
      Write-Host "       下载地址：https://nodejs.org/" -ForegroundColor Red
      return 1
    }

    Write-Host "正在启动服务，请稍候..." -ForegroundColor Cyan
    Write-Host ""
    Write-Host "服务跑在这个窗口里，日志会一行行打出来。" -ForegroundColor Gray
    Write-Host "关掉这个窗口 = 停止服务（放心，不会在后台偷偷留进程）。" -ForegroundColor Gray
    Write-Host ""
    Write-Host "要让外面的客户访问，不用这个窗口 —— 双击「公网上线.bat」选 1。" -ForegroundColor Yellow
    Write-Host ""

    Start-Process 'http://127.0.0.1:8080/'
    Set-Location $root

    # 前台跑，窗口就是服务的「开关」：关掉窗口 = 停服务，不会悄悄留一个后台进程。
    & $node 'server.js'
    $code = $LASTEXITCODE

    Write-Host ""
    Write-Host "服务已停止。如果这是意外退出，请把上面的报错发给我。" -ForegroundColor Yellow
    return $code
  }
}
