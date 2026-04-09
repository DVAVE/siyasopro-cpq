# Backend - SiyasoPro API

Express.js REST API for the SiyasoPro CPQ platform.

## Quick Start

```bash
npm install
npm run dev
```

Server runs on `http://localhost:3000`

## Environment Setup

Create `.env`:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/siyasopro
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

## Project Structure

```
backend/
├── config/
│   └── db.js          # MongoDB connection
├── models/
│   ├── Product.js
│   ├── Pricing.js
│   └── Quote.js
├── routes/
│   ├── products.js
│   ├── pricing.js
│   └── quotes.js
├── middleware/
│   └── errorHandler.js
├── controllers/
│   ├── productController.js
│   ├── pricingController.js
│   └── quoteController.js
├── server.js           # Entry point
└── .env.example
```

## API Endpoints

`GET /api/products` - List products
`POST /api/pricing/calculate` - Calculate price
`POST /api/quotes` - Create quote
`GET /api/quotes/:id/pdf` - Download PDF
