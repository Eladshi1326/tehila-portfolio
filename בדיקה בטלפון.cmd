@echo off
rem ====================================================
rem   Tehila portfolio  -  test the site on your PHONE
rem   The phone must be on the same Wi-Fi as this computer.
rem ====================================================
setlocal
chcp 65001 >nul
cd /d "%~dp0"
set "PORT=5181"

where node >nul 2>nul
if errorlevel 1 (
    echo Node.js is not installed on this computer.
    pause
    exit /b 1
)

echo Checking the site packages...
call npm install --no-audit --no-fund
if errorlevel 1 (
    echo *** Installing the packages failed. Check the internet connection and try again. ***
    pause
    exit /b 1
)

echo.
echo Building the site, this takes about half a minute...
call npm run build
if errorlevel 1 (
    echo *** The build failed. Send a screenshot of this window to Claude. ***
    pause
    exit /b 1
)

echo.
echo ====================================================
echo   On your phone, open ONE of these addresses:
echo.
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4"') do (
    for /f "tokens=* delims= " %%b in ("%%a") do echo       http://%%b:%PORT%/
)
echo.
echo   Usually the one that starts with 192.168 or 10.
echo   If Windows asks about the firewall, click Allow.
echo   To see the loading screen again, open the address in a NEW tab.
echo   Close this window when you are done.
echo ====================================================
echo.
call npx vite preview --host 0.0.0.0 --port %PORT% --strictPort
pause
