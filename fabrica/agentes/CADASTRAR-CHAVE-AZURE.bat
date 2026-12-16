@echo off
chcp 65001 >nul
echo Cole a KEY 1 do Azure (recurso plural-voz-videos) e aperte Enter:
set /p KEY=
setx AZURE_SPEECH_KEY "%KEY%" >nul
setx AZURE_SPEECH_REGION "eastus" >nul
echo.
echo Chave cadastrada no Windows. Feche e abra o OpenBot de novo para ele enxergar.
pause
