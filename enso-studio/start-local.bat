@echo off
echo Starting Enso Studio Local Server...
echo.

:: Check if node_modules exists
if not exist node_modules (
    echo [1/3] Installing dependencies...
    call npm install
) else (
    echo [1/3] Dependencies already installed.
)

:: Build the project
echo [2/3] Building for production...
call npm run build

:: Serve the project
echo [3/3] Starting local server at http://localhost:5000...
echo (Press Ctrl+C to stop the server)
call npx serve -s dist -l 5000

pause
