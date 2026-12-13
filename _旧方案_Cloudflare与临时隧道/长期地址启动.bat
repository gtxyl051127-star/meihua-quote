@echo off
REM ===========================================================================
REM  Meihua umbrella - start backend + tunnel (double-click this every boot)
REM ---------------------------------------------------------------------------
REM  PURE ASCII on purpose. The Windows command processor reads .bat files with
REM  the machine's OEM code page (936 / GBK on Chinese Windows); a UTF-8 .bat
REM  gets misread byte-by-byte and cmd ends up executing fragments of Chinese
REM  comment lines as commands. All Chinese text is printed by the PowerShell
REM  script instead, which handles Unicode correctly.
REM
REM  Double-clicking a .ps1 directly also trips SmartScreen's reputation lookup
REM  ("cannot reach SmartScreen / unknown publisher"). Going through
REM  powershell.exe -ExecutionPolicy Bypass from this .bat avoids that prompt.
REM
REM  Run  longaddr-config.bat  once first. After that, this file is all you need.
REM ===========================================================================

chcp 65001 >nul 2>nul
title Meihua - backend + tunnel
cd /d "%~dp0"

set "PSFILE=%~dp0longaddr-start.ps1"

if not exist "%PSFILE%" (
  echo.
  echo   [ERROR] longaddr-start.ps1 not found next to this .bat
  echo           Expected: "%PSFILE%"
  echo.
  pause
  exit /b 1
)

powershell -NoProfile -ExecutionPolicy Bypass -File "%PSFILE%" %*
set "RC=%ERRORLEVEL%"

if not "%RC%"=="0" (
  echo.
  echo   ---- start exited with code %RC% ----
  echo   Send a screenshot of the red text above and I will look at it.
  pause
)
exit /b %RC%
