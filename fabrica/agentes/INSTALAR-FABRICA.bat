@echo off
chcp 65001 >nul
echo Instalando o pacote de voz do Azure na fabrica...
cd /d "%~dp0motor"
call npm install microsoft-cognitiveservices-speech-sdk --no-audit --no-fund
echo.
echo Pronto. Pode fechar esta janela.
pause
