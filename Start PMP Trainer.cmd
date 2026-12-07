@echo off
setlocal
title PMP Trainer
set "APPDIR=%~dp0"
set "APP=%APPDIR%index.html"

rem Prefer Edge in app mode (clean, windowed, offline).
set "EDGE=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
if not exist "%EDGE%" set "EDGE=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"

if exist "%EDGE%" (
  start "" "%EDGE%" --app="file:///%APP:\=/%"
) else (
  rem Fall back to the default browser.
  start "" "%APP%"
)

exit /b 0
