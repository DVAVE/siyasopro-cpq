# Frontend - SiyasoPro CPQ Platform

React + Vite web application for product configuration and quote generation.

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Environment Setup

Create `.env`:
```env
VITE_API_URL=http://localhost:3000/api
```

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── ProductSelector.jsx
│   │   ├── PriceDisplay.jsx
│   │   └── QuoteGenerator.jsx
│   ├── pages/
│   │   └── Home.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## Features

- Product category selection
- Real-time pricing calculation
- PDF quote generation
- Responsive UI with Tailwind CSS
