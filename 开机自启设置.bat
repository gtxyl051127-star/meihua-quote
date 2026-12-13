@echo off
chcp 65001 >nul
title 梅花伞 · 开机自启设置
cd /d "%~dp0"

echo.
echo ============================================================
echo    梅花伞报价系统 · 开机自启设置
echo ============================================================
echo.
echo    1  开启开机自启（推荐）
echo    2  关闭开机自启
echo    3  查看当前状态
echo    0  退出
echo.
set /p CH=请选择 [1/2/3/0]: 

if "%CH%"=="1" (
  powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0keepalive-setup.ps1" -Action on
  goto SHOW
)
if "%CH%"=="2" (
  powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0keepalive-setup.ps1" -Action off
  goto SHOW
)
if "%CH%"=="3" goto SHOW
if "%CH%"=="0" exit /b 0
goto END

:SHOW
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0keepalive-setup.ps1" -Action status
echo.
pause
exit /b 0

:END
pause
