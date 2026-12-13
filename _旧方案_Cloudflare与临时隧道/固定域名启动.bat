@echo off
chcp 65001 >nul
title 梅花伞 · 固定域名启动
cd /d "%~dp0"

echo ============================================
echo   梅花伞 · 固定域名启动（后端 + 隧道 + 看护）
echo ============================================
echo.

if not exist "%~dp0data\cloudflared\config.yml" (
  echo [错误] 没找到隧道配置：data\cloudflared\config.yml
  echo        请先双击「固定域名.ps1」按提示走一遍。
  echo.
  pause
  exit /b 1
)

if not exist "%~dp0data\cloudflared.exe" (
  echo [错误] 没找到 data\cloudflared.exe，请先下载 cloudflared。
  echo.
  pause
  exit /b 1
)

where node >nul 2>nul
if errorlevel 1 (
  echo [错误] 没找到 Node.js，请先安装 Node.js 22 或更高版本。
  echo        下载地址：https://nodejs.org/
  echo.
  pause
  exit /b 1
)

echo [1/2] 启动常驻看护（已在跑就不重复）...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0keepalive-setup.ps1" -Action start
echo.

echo [2/2] 当前状态 ...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0keepalive-setup.ps1" -Action status
echo.
echo 说明：api.gtxyl.com 要等 gtxyl.com 的 NS 切到 Cloudflare 之后才会通；
echo       切换期间可用 data\public-url.txt 里的临时地址应急。
echo 电脑不要睡眠：电源选项里把「睡眠」设为「从不」。
echo.
pause
