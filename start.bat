@echo off
title .NET LearnLab Virtual Coding Studio
cls
echo ============================================================
echo        Starting .NET LearnLab Virtual Coding Studio
echo ============================================================
echo.

echo [1/3] Starting ASP.NET Core Backend on http://localhost:5000...
start "DotnetLearnPortal Backend" /D "%~dp0backend\DotnetLearnPortal.Api" dotnet run --urls=http://localhost:5000

timeout /t 2 /nobreak >nul

echo [2/3] Starting React Frontend on http://localhost:5173...
start "DotnetLearnPortal Frontend" /D "%~dp0frontend" npm run dev

timeout /t 2 /nobreak >nul

echo [3/3] Opening browser at http://localhost:5173...
start http://localhost:5173

echo.
echo ============================================================
echo  Both services are running!
echo  Backend:  http://localhost:5000
echo  Frontend: http://localhost:5173
echo ============================================================
echo.
pause
