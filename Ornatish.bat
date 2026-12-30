@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js topilmadi. https://nodejs.org dan LTS versiyasini o'rnating. & pause & exit /b 1)
call npm install --no-audit --no-fund || (echo O'rnatishda xato chiqdi. & pause & exit /b 1)
node src\setup.js
echo.
echo Tayyor! Zaryadboy ochilmoqda, kalitni robotning o'zi so'raydi.
start "" wscript.exe "%~dp0Zaryadboy.vbs"
pause
