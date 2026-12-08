@echo off
setlocal
title PMP Trainer
set "ROOT=%~dp0"
set "PS=%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe"
if not exist "%PS%" set "PS=powershell"

"%PS%" -NoProfile -ExecutionPolicy Bypass -File "%ROOT%tools\pmp-server.ps1" -RepoRoot "%ROOT%"

if errorlevel 1 (
  echo.
  echo PMP Trainer closed with an error. Press any key to exit.
  pause >nul
)
exit /b 0
