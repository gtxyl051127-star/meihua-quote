@echo off
REM ===========================================================================
REM  Meihua umbrella - PUBLIC ACCESS (cloudflared quick tunnel)
REM ---------------------------------------------------------------------------
REM  PURE ASCII ON PURPOSE. cmd.exe reads .bat files with the OEM code page
REM  (936/GBK on Chinese Windows); a UTF-8 .bat gets misread byte-by-byte and
REM  cmd ends up executing fragments of Chinese comment lines as commands.
REM  All Chinese output comes from the PowerShell script, which handles
REM  Unicode correctly.
REM
REM  Going through powershell.exe also avoids the SmartScreen "unknown
REM  publisher" prompt that appears when double-clicking a .ps1 directly.
REM
REM  Double-click this file. Keep the window open. Minimize is fine.
REM ===========================================================================

chcp 65001 >nul 2>nul
title Meihua - public access tunnel
cd /d "%~dp0"

set "PSFILE=%~dp0tunnel-start.ps1"

if not exist "%PSFILE%" (
  echo.
  echo   [ERROR] tunnel-start.ps1 not found next to this .bat
  echo           Expected: "%PSFILE%"
  echo.
  pause
  exit /b 1
)

powershell -NoProfile -ExecutionPolicy Bypass -File "%PSFILE%" %*
set "RC=%ERRORLEVEL%"

if not "%RC%"=="0" (
  echo.
  echo   ---- exited with code %RC% ----
  echo   Send a screenshot of the text above and I will look at it.
  echo.
  pause
)
exit /b %RC%
