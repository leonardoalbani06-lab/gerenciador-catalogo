@echo off
cd /d "%~dp0"
set PATH=C:\PROGRA~1\nodejs;%PATH%
C:\PROGRA~1\nodejs\npm.cmd run dev -- -p 3001
