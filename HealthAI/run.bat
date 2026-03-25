@echo off
echo =========================================
echo    Starting HealthAI Full Stack App...
echo =========================================
echo.

echo Starting the Flask Backend...
start "HealthAI Backend" cmd /k "cd backend && ..\..\.venv\Scripts\activate && python app.py"

echo Starting the React Frontend...
start "HealthAI Frontend" cmd /k "cd frontend && npm run dev"

echo Both servers are starting up! Check the new command prompt windows.
echo You can now close this window if you want.
pause
