@echo off
chcp 65001 >nul
title 梅花伞 · 定制报价系统
cd /d "%~dp0"

echo ============================================
echo   梅花伞 · 定制报价系统
echo ============================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [错误] 没找到 Node.js，请先安装 Node.js 22 或更高版本。
  echo        下载地址：https://nodejs.org/
  echo.
  pause
  exit /b 1
)

echo 正在启动服务，请稍候...
echo.
echo 下面会打印两个地址：
echo   本机访问    —— 你自己这台电脑用
echo   局域网访问  —— 同一个 WiFi 的同事、手机用这个（IP 地址，不用域名）
echo.
echo 例：http://192.168.2.55:8080/
echo.

start "" http://127.0.0.1:8080/

node server.js

echo.
echo 服务已停止。如果这是意外退出，请把上面的报错发给我。
pause
