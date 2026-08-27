#!/usr/bin/env bash

echo ""
echo "============================================================"
echo "       🚀 Starting .NET LearnLab Virtual Coding Studio      "
echo "============================================================"
echo ""

SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" &> /dev/null && pwd )"
BACKEND_DIR="$SCRIPT_DIR/backend/DotnetLearnPortal.Api"
FRONTEND_DIR="$SCRIPT_DIR/frontend"

# Start backend in background
echo "[1/3] Starting ASP.NET Core Backend on http://localhost:5000..."
cd "$BACKEND_DIR" && dotnet run --urls=http://localhost:5000 &
BACKEND_PID=$!

sleep 2

# Start frontend
echo "[2/3] Starting React Frontend on http://localhost:5173..."
cd "$FRONTEND_DIR" && npm run dev &
FRONTEND_PID=$!

sleep 2

# Open browser if possible
if which xdg-open > /dev/null; then
  xdg-open "http://localhost:5173" &
elif which open > /dev/null; then
  open "http://localhost:5173" &
fi

echo ""
echo "============================================================"
echo " Both services are running!"
echo " Backend:  http://localhost:5000"
echo " Frontend: http://localhost:5173"
echo " Press Ctrl+C to stop both services."
echo "============================================================"
echo ""

# Trap SIGINT to kill background jobs on exit
trap "echo 'Stopping services...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" SIGINT SIGTERM

wait
