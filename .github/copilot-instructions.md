# SiyasoPro Development Guidelines

## Project Overview
SiyasoPro is a full-stack Configure, Price, Quote (CPQ) platform for the informal manufacturing sector in Zimbabwe and South Africa.

**Tech Stack:**
- **Frontend:** React 18, Vite, Tailwind CSS, Axios, jsPDF
- **Backend:** Node.js, Express, JavaScript
- **Database:** MongoDB with Mongoose
- **PDF Generation:** jsPDF (client-side)
- **Deployment:** Vercel/Netlify (frontend), Railway/Render (backend), MongoDB Atlas

## Monorepo Structure
- `/backend` - Express API server with pricing engine
- `/frontend` - React web application
- `/scripts` - Utility scripts for development and deployment

## Quick Start
1. Install dependencies: `npm run setup`
2. Configure `backend/.env` and `frontend/.env.local`
3. Run `npm run dev` - starts both servers
4. Open http://localhost:5173

## Development Workflow

### Prerequisites
- Node.js 16+ and npm 7+
- MongoDB (local or MongoDB Atlas)
- Git

### Running Locally
- **Backend:** `npm run dev --workspace=backend` (port 3000)
- **Frontend:** `npm run dev --workspace=frontend` (port 5173)
- **Both:** `npm run dev`

### Building for Production
- **Backend:** `npm run build --workspace=backend`
- **Frontend:** `npm run build --workspace=frontend`

## Code Style & Conventions
- Use JavaScript (no TypeScript required)
- Follow ESLint rules
- Format with Prettier (2-space indentation)
- Component structure: functional components with React Hooks
- API responses follow standard REST conventions

## Database
- MongoDB for flexible schema (product options can vary)
- Mongoose ODM for schema validation
- Collections: Products, Pricing, Quotes

## Pricing Engine
Located in `/backend/controllers/pricingController.js`:
- Flexible rule-based system
- Support for base prices, material modifiers, complexity factors
- Real-time price calculation via API
- Quantity discounts

## Frontend Components
- **ProductSelector** - Browse and select product categories
- **PriceDisplay** - Real-time pricing display
- **QuoteGenerator** - Customer info collection and quote generation

## PDF Generation
- Uses jsPDF on the client side for quote generation
- Supports browser print functionality
- Professional formatting with customer details

## Configuration
- `.env` for backend (see `.env.example`)
- `.env.local` for frontend (see `.env.example`)

## Testing
- Backend: (when ready) Jest for unit tests
- Frontend: (when ready) Vitest for component tests
- Run: `npm test` in respective folders

## Deployment Notes
- **Frontend:** Deployed to Vercel or Netlify connected to GitHub
- **Backend:** Deployed to Railway or Render with MongoDB connection
- **Database:** MongoDB Atlas (free tier available)
- Environment variables must be configured in deployment platform
