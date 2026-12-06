@echo off
rem =========================================================
rem   Tehila portfolio  -  upload / update the site on GitHub
rem   Repository: github.com/Eladshi1326/tehila-portfolio (public)
rem   Double-click to save all changes and upload them.
rem   The window closes by itself when the upload works,
rem   and stays open only if something went wrong.
rem =========================================================
setlocal EnableDelayedExpansion
chcp 65001 >nul
cd /d "%~dp0"

where git >nul 2>nul
if errorlevel 1 (
    echo Git is not installed on this computer.
    echo Download it from:  https://git-scm.com/download/win
    echo Install it and run this file again.
    echo.
    pause
    exit /b 1
)

if not exist ".git" (
    echo Creating a new git repository...
    git init >nul
)

echo Saving your changes...
git add -A
git commit -m "Site update %date% %time%" >nul 2>nul
git branch -M main

rem --- the account name in the address makes Windows use the Eladshi1326 login ---
set "REPO_URL=https://Eladshi1326@github.com/Eladshi1326/tehila-portfolio.git"
git remote get-url origin >nul 2>nul
if errorlevel 1 (
    git remote add origin "%REPO_URL%"
) else (
    git remote set-url origin "%REPO_URL%"
)

echo.
echo Uploading to GitHub...
git push -u origin main
if errorlevel 1 (
    echo.
    echo First attempt failed - syncing with GitHub and trying again...
    git pull --rebase origin main
    git push -u origin main
)

if errorlevel 1 (
    echo.
    echo *** The upload failed. Things to check: ***
    echo   1. You approved the GitHub login window, with the Eladshi1326 account
    echo   2. The repository exists: github.com/Eladshi1326/tehila-portfolio
    echo Fix and run this file again.
    echo.
    pause
    exit /b 1
)

rem --- success: close this window by itself ---
echo.
echo Done! Uploaded to github.com/Eladshi1326/tehila-portfolio
timeout /t 2 /nobreak >nul
exit /b 0
