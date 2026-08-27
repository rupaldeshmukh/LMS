# .NET LearnLab - Unified Startup Script for Windows PowerShell

Write-Host ""
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "       🚀 Starting .NET LearnLab Virtual Coding Studio      " -ForegroundColor Yellow
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""

$rootPath = $PSScriptRoot
if (-not $rootPath) { $rootPath = Get-Location }

$backendPath = Join-Path $rootPath "backend\DotnetLearnPortal.Api"
$frontendPath = Join-Path $rootPath "frontend"

# 1. Start ASP.NET Core Backend Process
Write-Host "[1/3] Starting ASP.NET Core Backend (Roslyn Execution Engine) on http://localhost:5000..." -ForegroundColor Green

$backendProcess = Start-Process dotnet -ArgumentList "run --project `"$backendPath`" --urls=http://localhost:5000" -WorkingDirectory $backendPath -PassThru -NoNewWindow

Start-Sleep -Seconds 2

# 2. Check and open frontend
Write-Host "[2/3] Starting React + TypeScript Frontend on http://localhost:5173..." -ForegroundColor Green

# Launch browser after a brief delay
Start-Job -ScriptBlock {
    Start-Sleep -Seconds 3
    Start-Process "http://localhost:5173"
} | Out-Null

Write-Host "[3/3] Opening http://localhost:5173 in default browser..." -ForegroundColor Cyan
Write-Host ""
Write-Host "------------------------------------------------------------" -ForegroundColor DarkGray
Write-Host " Press Ctrl+C in this window to stop both Backend and Frontend." -ForegroundColor Yellow
Write-Host "------------------------------------------------------------" -ForegroundColor DarkGray
Write-Host ""

try {
    # Run npm run dev in current window
    Push-Location $frontendPath
    npm run dev
}
finally {
    Pop-Location
    Write-Host ""
    Write-Host "Stopping ASP.NET Core Backend process..." -ForegroundColor Red
    if ($backendProcess -and -not $backendProcess.HasExited) {
        Stop-Process -Id $backendProcess.Id -Force -ErrorAction SilentlyContinue
    }
    Write-Host "All services stopped cleanly. Goodbye!" -ForegroundColor Yellow
}
