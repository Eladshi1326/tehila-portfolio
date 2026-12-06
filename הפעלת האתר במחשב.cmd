@echo off
rem ====================================================
rem   Tehila portfolio  -  open the site on this computer
rem   Double-click to run the React site locally.
rem ====================================================
setlocal
chcp 65001 >nul
cd /d "%~dp0"
set "PORT=5180"
set "URL=http://localhost:%PORT%/"

where node >nul 2>nul
if errorlevel 1 (
    echo Node.js is not installed on this computer.
    echo Download the LTS version from:  https://nodejs.org
    echo Install it and run this file again.
    echo.
    pause
    exit /b 1
)

if not exist "package.json" (
    echo The site code is not here yet.
    echo After the code is written, double-click this file again.
    echo.
    pause
    exit /b 0
)

rem every run makes sure the packages match package.json (fast when nothing changed)
echo Checking the site packages, the first time takes a minute...
call npm install --no-audit --no-fund
if errorlevel 1 (
    if errorlevel 1 (
        echo.
        echo *** Installing the packages failed. Check the internet connection and try again. ***
        pause
        exit /b 1
    )
)

echo.
echo   Starting the site...
start "Tehila Portfolio Server - close this window to stop the site" /min cmd /c "npm run dev -- --host 127.0.0.1 --port %PORT% --strictPort"

set /a TRIES=0
:wait
set /a TRIES+=1
curl -s -o NUL --max-time 2 "%URL%" 2>nul
if not errorlevel 1 goto ready
if %TRIES% geq 40 goto notready
timeout /t 1 /nobreak >nul
goto wait

:ready
start "" "%URL%"
echo   The site is open in your browser:
echo.
echo       %URL%
echo.
echo   A minimized window named "Tehila Portfolio Server" keeps the site running.
echo   Close THAT window when you are done. This window can be closed now.
echo.
pause
exit /b 0

:notready
start "" "%URL%"
echo   The server is taking longer than usual - the browser was opened anyway.
echo   If the page shows an error, wait a few seconds and press F5 (refresh).
echo.
pause
