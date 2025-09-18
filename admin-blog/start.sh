#!/bin/bash
# admin-blog/start.sh
# Script for starting both frontend and backend services concurrently
# Does NOT handle error recovery or service health monitoring

set -e

echo "🚀 Starting Admin Blog services..."

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "❌ Virtual environment not found. Please run: python -m venv venv"
    exit 1
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "❌ Node modules not found. Please run: npm install"
    exit 1
fi

# Function to handle cleanup on script exit
cleanup() {
    echo "🛑 Stopping services..."
    # Kill all background processes started by this script
    jobs -p | xargs -r kill
    exit 0
}

# Set up signal handlers
trap cleanup SIGINT SIGTERM

echo "📦 Activating Python virtual environment..."
source venv/bin/activate

echo "🔧 Starting backend server on http://localhost:8000..."
cd backend
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload &
BACKEND_PID=$!
cd ..

echo "⚛️  Starting frontend server on http://localhost:3000..."
npm run start &
FRONTEND_PID=$!

echo "✅ Services started successfully!"
echo "📖 Frontend: http://localhost:3000"
echo "🔧 Backend API: http://localhost:8000"
echo "📊 API Documentation: http://localhost:8000/docs"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for background processes
wait