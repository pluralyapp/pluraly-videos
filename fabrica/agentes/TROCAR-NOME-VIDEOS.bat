@echo off
chcp 65001 >nul
cd /d "%~dp0motor"
echo Trocando o nome para Pluraly nos videos 01 a 11 (so o final de cada um).
echo Leva uns 5 minutos por video. Pode fechar esta janela: continua em segundo plano.
node scripts\remarcar-todos.mjs --fundo
echo.
echo Pronto, comecou. O andamento aparece em canal\para_claude.md
pause
