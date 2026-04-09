# SiyasoPro - Configure, Price, Quote Platform

A full-stack CPQ platform for informal manufacturers in Zimbabwe and South Africa. Built with React, Express, and MongoDB.

## 🚀 Quick Start

```bash
# Clone the repository
git clone <repository-url>
cd SiyasoPro

# Install all dependencies
npm run setup

# Configure environment variables
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local

# Start development servers
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:3000/api`

## 📋 Prerequisites

- Node.js 16+
- MongoDB (local or MongoDB Atlas)
- npm 7+
- Git

## 🏗️ Project Structure

```
SiyasoPro/
├── backend/              # Express API server
│   ├── config/          # Database configuration
│   ├── models/          # MongoDB schemas (Product, Quote)
│   ├── routes/          # API routes
│   ├── controllers/     # Route handlers
│   ├── middleware/      # Error handling
│   └── utils/           # Pricing engine
├── frontend/            # React SPA
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── services/    # API services
│   │   └── App.jsx      # Main app component
│   ├── index.html
│   └── vite.config.js
├── scripts/             # Build and deployment scripts
└── package.json         # Monorepo configuration
```

## 🛠️ Technology Stack

**Frontend:**
- React 18 with functional components and hooks
- Vite for fast development and building
- Tailwind CSS for responsive styling
- Axios for API communication
- jsPDF for client-side PDF generation
- React Router for navigation

**Backend:**
- Node.js + Express.js REST API
- MongoDB + Mongoose ODM
- CORS for cross-origin requests
- dotenv for environment management

**Development Tools:**
- ESLint + Prettier for code quality
- npm workspaces for monorepo management
- Jest for testing
- nodemon for auto-reload

## 📚 Features

✅ **Product Catalog**: Browse products by category
✅ **Dynamic Configuration**: Select options with real-time pricing
✅ **Quote Generation**: Professional PDF quotes with unique numbers
✅ **Quote Management**: Save and view quote history
✅ **Responsive Design**: Mobile-first approach with WCAG 2.1 compliance
✅ **REST API**: Well-documented endpoints for all operations

## 🔧 Configuration

### Backend Environment Variables (`backend/.env`)

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/siyasopro
# Or for MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/siyasopro
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

### Frontend Environment Variables (`frontend/.env.local`)

```env
VITE_API_URL=http://localhost:3000/api
```

## 📦 Available Scripts

```bash
# Root level scripts
npm run setup          # Install all dependencies
npm run dev            # Start both frontend & backend
npm run build          # Build all for production
npm run lint           # Lint all code
npm run format         # Format code with Prettier
npm run test           # Run all tests

# Backend scripts
cd backend
npm run dev            # Start backend with nodemon
npm run start          # Start backend in production
npm run test           # Run backend tests

# Frontend scripts
cd frontend
npm run dev            # Start frontend dev server
npm run build          # Build for production
npm run preview        # Preview production build
```

## 🚀 Deployment

### Option 1: Separate Services (Recommended)

**Frontend:** Vercel
**Backend:** Render
**Database:** MongoDB Atlas

### Option 2: Single Service

**Full Stack:** Railway (includes database)

See `DEPLOYMENT.md` for detailed deployment instructions.

## 📝 API Endpoints

### Products
- `GET /api/products` - List all products

### Quotes
- `POST /api/quotes/calculate` - Calculate price for configuration
- `POST /api/quotes/save` - Save quote to database
- `GET /api/quotes` - List all saved quotes
- `GET /api/quotes/:id` - Get specific quote details

### Health Check
- `GET /api/health` - Server health status

## 🎯 Development Workflow

1. **Setup**: Clone repo and run `npm run setup`
2. **Database**: Set up MongoDB (local or Atlas)
3. **Environment**: Configure `.env` files
4. **Development**: Run `npm run dev` to start both servers
5. **Testing**: Use `npm run test` for unit tests
6. **Build**: Run `npm run build` for production builds
7. **Deploy**: Follow deployment instructions in `DEPLOYMENT.md`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

---

**Status:** Production Ready ✅
**Version:** 1.0.0
- Vite (fast build tool)
- Tailwind CSS (styling)
- Axios (HTTP client)
- jsPDF (PDF generation)
- React Router (navigation)

**Backend:**
- Node.js + Express.js
- MongoDB + Mongoose
- REST API
- CORS enabled

**Dev Tools:**
- nodemon (auto-reload)
- ESLint + Prettier
- npm workspaces (monorepo)

## 📚 Features

✅ Product category selection
✅ Real-time pricing calculation
✅ PDF quote generation with jsPDF
✅ MongoDB flexible schema
✅ Responsive UI
✅ REST API

## 🔧 Configuration

### Backend `.env`
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/siyasopro
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

### Frontend `.env.local`
```env
VITE_API_URL=http://localhost:3000/api
```

## 📦 Available Scripts

```bash
npm run setup          # Install all dependencies
npm run dev            # Start both frontend & backend
npm run build          # Build for production
npm run lint           # Lint all code
npm run format         # Format code with Prettier
```

## 🚀 Deployment

**Frontend:** Vercel, Netlify, or build & host static files
**Backend:** Railway, Render, Heroku, or any Node.js host
**Database:** MongoDB Atlas (free tier available)

See `DEPLOYMENT.md` for detailed instructions.

## 📝 API Endpoints

### Products
- `GET /api/products` - List all products

### Pricing
- `POST /api/pricing/calculate` - Calculate price

### Quotes
- `POST /api/quotes` - Create quote
- `GET /api/quotes/:id` - Get quote details

## 🎯 Next Steps

1. Install dependencies: `npm run setup`
2. Configure MongoDB connection in `backend/.env`
3. Start development: `npm run dev`
4. Open http://localhost:5173
5. Build features and deploy!

## 📄 License

MIT

---

**Status:** Ready for production ✅
