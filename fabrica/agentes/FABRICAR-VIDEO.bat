@echo off
chcp 65001 >nul
cd /d "%~dp0motor"
node scripts\fabricar.mjs %*
echo.
pause
