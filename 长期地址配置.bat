@echo off
REM ===========================================================================
REM  Meihua umbrella - long-term address: configuration wizard (run once)
REM ---------------------------------------------------------------------------
REM  This file is intentionally PURE ASCII.
REM
REM  Why: the Windows command processor reads .bat files using the machine's
REM  OEM code page (936 / GBK on Chinese Windows). A UTF-8 encoded .bat gets
REM  misread byte-by-byte, the 3-byte Chinese sequences swallow the following
REM  line break, and cmd then executes the middle of the next line as a
REM  command -> errors like  'hell' is not recognized as an internal command.
REM  Keeping this file ASCII removes the whole class of problem.
REM
REM  All Chinese text is printed by the PowerShell script, which handles
REM  Unicode correctly.
REM
REM  Also: double-clicking a .ps1 goes through SmartScreen reputation lookup.
REM  On a machine that cannot reach Microsoft's servers this shows
REM  "cannot reach SmartScreen / unknown publisher". Calling powershell.exe
REM  with -ExecutionPolicy Bypass from a .bat avoids that prompt entirely.
REM ===========================================================================

chcp 65001 >nul 2>nul
title Meihua - long-term address setup
cd /d "%~dp0"

set "PSFILE=%~dp0longaddr.ps1"

if not exist "%PSFILE%" (
  echo.
  echo   [ERROR] longaddr.ps1 not found next to this .bat
  echo           Expected: "%PSFILE%"
  echo.
  pause
  exit /b 1
)

powershell -NoProfile -ExecutionPolicy Bypass -File "%PSFILE%" %*
set "RC=%ERRORLEVEL%"

if not "%RC%"=="0" (
  echo.
  echo   ---- setup exited with code %RC% ----
  echo   Send a screenshot of the red text above and I will look at it.
  pause
)
exit /b %RC%
