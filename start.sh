#!/bin/bash

# Health Symptom Tracker - Quick Start Script
echo "🏥 Health Symptom Tracker - Quick Start"
echo "========================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    echo "   Visit: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js is installed: $(node --version)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ npm is installed: $(npm --version)"

# Backend setup
echo ""
echo "🔧 Setting up Backend..."
cd backend

# Check if .env exists
if [ ! -f .env ]; then
    echo "⚠️  .env file not found. Creating from example..."
    cp env.example .env
    echo "📝 Please edit backend/.env with your MongoDB URI and JWT secret"
    echo "   - MONGO_URI: Your MongoDB connection string"
    echo "   - JWT_SECRET: A strong secret key for JWT tokens"
    echo ""
    read -p "Press Enter after updating .env file..."
fi

# Install backend dependencies
echo "📦 Installing backend dependencies..."
npm install

# Start backend in background
echo "🚀 Starting backend server..."
npm run dev &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 3

# Frontend setup
echo ""
echo "🔧 Setting up Frontend..."
cd ../frontend

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
npm install

# Start frontend
echo "🚀 Starting frontend server..."
npm run dev &
FRONTEND_PID=$!

echo ""
echo "🎉 Application is starting up!"
echo "   Backend: http://localhost:5000"
echo "   Frontend: http://localhost:3000"
echo ""
echo "📚 Check README.md for detailed setup instructions"
echo ""
echo "🛑 To stop the servers, press Ctrl+C"

# Wait for user to stop
wait
