@echo off
echo ===================================================
echo   Event Horizon - Event Management System
echo ===================================================
echo.
echo [1/2] Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Error installing dependencies. Please check your internet connection or node installation.
    pause
    exit /b %errorlevel%
)

echo.
echo [2/2] Starting development server...
echo.
echo The app will be available at http://localhost:5173
echo Press Ctrl+C to stop the server.
echo.
call npm run dev
pause
