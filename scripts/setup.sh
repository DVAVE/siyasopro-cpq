#!/bin/bash

# SiyasoPro Setup Script
# Installs all dependencies for the full-stack application

echo "🚀 SiyasoPro Setup"
echo "=================="
echo ""

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js 18+ required (found: $(node -v))"
    exit 1
fi

echo "✓ Node.js version: $(node -v)"
echo ""

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install

echo ""
echo "📦 Installing backend dependencies..."
cd backend
npm install
cd ..

echo ""
echo "📦 Installing frontend dependencies..."
cd frontend
npm install
cd ..

echo ""
echo "✅ Setup complete!"
echo ""
echo "📝 Next steps:"
echo "1. Configure environment variables:"
echo "   - Copy backend/.env.example to backend/.env"
echo "   - Copy frontend/.env.example to frontend/.env.local"
echo ""
echo "2. Start development servers:"
echo "   npm run dev"
echo ""
echo "3. Open in browser:"
echo "   - Frontend: http://localhost:3001"
echo "   - API: http://localhost:3000/api"
