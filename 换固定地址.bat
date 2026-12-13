@echo off
chcp 65001 >nul
title Meihua Quote - Change Fixed Address
cd /d "%~dp0"

rem ------------------------------------------------------------------
rem  All Chinese text lives in menu.ps1. This file must stay pure ASCII:
rem  cmd reads .bat byte-by-byte in the OEM code page (936/GBK on a
rem  Chinese system), so UTF-8 Chinese here would swallow the following
rem  newline and break the next line into garbage commands.
rem ------------------------------------------------------------------

set "PS=%WINDIR%\System32\WindowsPowerShell\v1.0\powershell.exe"
"%PS%" -NoProfile -ExecutionPolicy Bypass -File "%~dp0menu.ps1" -Action subdomain
if errorlevel 1 pause
