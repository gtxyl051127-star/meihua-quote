@echo off
chcp 65001 >nul
title 梅花伞 · 公网访问（临时隧道）
cd /d "%~dp0"

echo ============================================
echo   梅花伞 · 公网访问
echo ============================================
echo.
echo 这个窗口会开一条临时公网隧道，让不在同一 WiFi 的人
echo （外地客户、手机流量）也能打开你的报价系统。
echo.
echo 注意：
echo   1) 先双击「启动.bat」，让报价系统跑起来，再开这个窗口。
echo   2) 隧道地址是临时的，每次启动都会变，关掉窗口就失效。
echo   3) 地址会打印在下面，形如 https://xxxx-xxxx.trycloudflare.com
echo      把它发给客户即可。
echo   4) 隧道一开，互联网上任何人都能访问到登录页 ——
echo      登录已做失败限流，但请务必把演示账号的密码改掉。
echo.
pause

if not exist "data\cloudflared.exe" (
  echo [错误] 找不到 data\cloudflared.exe
  echo        请重新下载 cloudflared 放到 data 目录：
  echo        https://github.com/cloudflare/cloudflared/releases/latest
  echo.
  pause
  exit /b 1
)

echo 正在建立隧道，请等待下面出现 https:// 开头的地址...
echo.

"data\cloudflared.exe" tunnel --url http://127.0.0.1:8080 --no-autoupdate

echo.
echo 隧道已关闭。
pause
