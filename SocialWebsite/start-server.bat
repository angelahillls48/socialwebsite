@echo off
echo.
echo ===================================
echo SchoolHub - Node.js Server
echo ===================================
echo.
echo Checking Node.js installation...
node --version >nul 2>&1

if errorlevel 1 (
    echo.
    echo ERROR: Node.js is NOT installed!
    echo.
    echo SOLUTION: Download and install Node.js from:
    echo https://nodejs.org (Choose LTS version)
    echo.
    echo After installation, run this file again.
    echo.
    pause
    exit /b 1
)

echo Node.js found!
echo.
echo Starting SchoolHub server...
echo http://localhost:3000
echo.
node server-simple.js
pause
