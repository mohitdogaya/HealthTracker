@echo off
echo 🏥 Health Symptom Tracker - Quick Start
echo ========================================

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    echo    Visit: https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js is installed
node --version

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not installed. Please install npm first.
    pause
    exit /b 1
)

echo ✅ npm is installed
npm --version

REM Backend setup
echo.
echo 🔧 Setting up Backend...
cd backend

REM Check if .env exists
if not exist .env (
    echo ⚠️  .env file not found. Creating from example...
    copy env.example .env
    echo 📝 Please edit backend\.env with your MongoDB URI and JWT secret
    echo    - MONGO_URI: Your MongoDB connection string
    echo    - JWT_SECRET: A strong secret key for JWT tokens
    echo.
    pause
)

REM Install backend dependencies
echo 📦 Installing backend dependencies...
npm install

REM Start backend in background
echo 🚀 Starting backend server...
start "Backend Server" cmd /k "npm run dev"

REM Wait a moment for backend to start
timeout /t 3 /nobreak >nul

REM Frontend setup
echo.
echo 🔧 Setting up Frontend...
cd ..\frontend

REM Install frontend dependencies
echo 📦 Installing frontend dependencies...
npm install

REM Start frontend
echo 🚀 Starting frontend server...
start "Frontend Server" cmd /k "npm run dev"

echo.
echo 🎉 Application is starting up!
echo    Backend: http://localhost:5000
echo    Frontend: http://localhost:3000
echo.
echo 📚 Check README.md for detailed setup instructions
echo.
echo 🛑 Close the command windows to stop the servers
pause
