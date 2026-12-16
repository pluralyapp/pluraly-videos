@echo off
chcp 65001 >nul
echo Cole a chave da API do Buffer (publish.buffer.com/settings/api) e aperte Enter.
echo A chave fica guardada so neste PC. Nao mande a chave para ninguem.
set /p CHAVE=Chave: 
setx BUFFER_API_KEY "%CHAVE%" >nul
echo.
echo Pronto, chave guardada. Feche esta janela.
pause
