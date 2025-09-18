#!/bin/bash
# admin-blog/stop.sh
# Script for stopping frontend and backend services
# Does NOT handle graceful shutdown timeouts or service dependencies

echo "🛑 Stopping Admin Blog services..."

# Function to kill processes by port
kill_by_port() {
    local port=$1
    local service_name=$2

    echo "🔍 Looking for $service_name on port $port..."

    # Find process using the port
    PID=$(lsof -ti:$port 2>/dev/null || true)

    if [ -n "$PID" ]; then
        echo "🗡️  Killing $service_name (PID: $PID)..."
        kill -TERM $PID 2>/dev/null || true

        # Wait a moment for graceful shutdown
        sleep 2

        # Force kill if still running
        if kill -0 $PID 2>/dev/null; then
            echo "⚡ Force killing $service_name..."
            kill -KILL $PID 2>/dev/null || true
        fi

        echo "✅ $service_name stopped"
    else
        echo "ℹ️  $service_name not running on port $port"
    fi
}

# Stop backend (FastAPI/uvicorn on port 8000)
kill_by_port 8000 "Backend API"

# Stop frontend (Vite dev server on port 3000)
kill_by_port 3000 "Frontend"

# Also kill any remaining node processes that might be related to our project
echo "🧹 Cleaning up remaining processes..."

# Kill any uvicorn processes
pkill -f "uvicorn.*app.main:app" 2>/dev/null || true

# Kill any vite processes in current directory
pkill -f "vite.*--host.*--port.*3000" 2>/dev/null || true

echo "✅ All Admin Blog services stopped successfully!"
echo "🔄 You can now restart services with ./start.sh"