@echo off
REM SiyasoPro Setup Script for Windows
REM Installs all dependencies for the full-stack application

echo.
echo SiyasoPro Setup
echo ===============
echo.

REM Check Node.js version
for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo Node.js version: %NODE_VERSION%
echo.

REM Install root dependencies
echo Installing root dependencies...
call npm install
if %errorlevel% neq 0 exit /b %errorlevel%

echo.
echo Installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 exit /b %errorlevel%
cd ..

echo.
echo Installing frontend dependencies...
cd frontend
call npm install
if %errorlevel% neq 0 exit /b %errorlevel%
cd ..

echo.
echo Setup complete!
echo.
echo Next steps:
echo 1. Configure environment variables:
echo    - Copy backend\.env.example to backend\.env
echo    - Copy frontend\.env.example to frontend\.env.local
echo.
echo 2. Start development servers:
echo    npm run dev
echo.
echo 3. Open in browser:
echo    - Frontend: http://localhost:3001
echo    - API: http://localhost:3000/api
