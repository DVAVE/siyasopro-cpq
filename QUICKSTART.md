# SiyasoPro Quick Start Guide

## 1️⃣ Installation

### Global Prerequisites
- Node.js 16+ (download from https://nodejs.org)
- MongoDB (local or MongoDB Atlas free account at https://mongodb.com/atlas)
- Git

### Install Dependencies
```bash
cd SiyasoPro
npm run setup
```

This installs all packages for root, backend, and frontend automatically.

## 2️⃣ Configuration

### Backend Environment
Create `backend/.env`:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/siyasopro
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

For MongoDB Atlas:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/siyasopro
```

### Frontend Environment
Create `frontend/.env.local`:
```env
VITE_API_URL=http://localhost:3000/api
```

## 3️⃣ Start Development

```bash
npm run dev
```

Both servers start automatically:
- ✅ Backend: http://localhost:3000/api
- ✅ Frontend: http://localhost:5173

## 4️⃣ Test the App

1. Open http://localhost:5173 in your browser
2. Click on a product category (Furniture, Metalwork, or Textiles)
3. Adjust quantity with the slider
4. Enter customer information
5. Click "Generate Quote"
6. Download the PDF

## 📁 Project Structure

```
SiyasoPro/
├── backend/
│   ├── config/db.js          # MongoDB connection
│   ├── models/               # Mongoose schemas
│   ├── routes/               # API endpoints
│   ├── controllers/           # Business logic
│   ├── server.js             # Express app
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vite.config.js
│   └── .env.example
├── scripts/                  # Setup scripts
└── package.json              # Root workspace
```

## 🛠️ Useful Commands

```bash
npm run dev              # Start both servers
npm run build            # Build for production
npm run lint             # Check code quality
npm run format           # Format code with Prettier

# Backend only
npm run dev --workspace=backend
npm run build --workspace=backend

# Frontend only
npm run dev --workspace=frontend
npm run build --workspace=frontend
```

## 🚀 Next: Deploy to Production

See `DEPLOYMENT.md` for:
- Deploying frontend to Vercel
- Deploying backend to Railway or Render
- Setting up MongoDB Atlas

## 🆘 Troubleshooting

**Port already in use?**
```bash
# Kill process on port 3000
npx kill-port 3000

# Kill process on port 5173
npx kill-port 5173
```

**MongoDB connection error?**
- Ensure MongoDB is running (local) or connection string is correct (Atlas)
- Check `MONGODB_URI` in `backend/.env`

**npm not found?**
- Reinstall Node.js from https://nodejs.org
- Restart terminal/VSCode

**API not responding?**
- Check backend is running: `npm run dev --workspace=backend`
- Verify `VITE_API_URL` in `frontend/.env.local`

## 📚 Learn More

- React: https://react.dev
- Vite: https://vitejs.dev
- Tailwind: https://tailwindcss.com
- Express: https://expressjs.com
- MongoDB: https://mongodb.com/docs

## 💡 Features

✅ Dynamic product configuration
✅ Real-time pricing calculation
✅ PDF quote generation (jsPDF)
✅ Flexible MongoDB schema
✅ Responsive mobile UI
✅ REST API

## 👨‍💻 Ready to Code!

Start modifying the application:
- **Add products:** Modify `frontend/src/App.jsx` (mock data) or seed MongoDB
- **Change pricing:** Edit `backend/controllers/pricingController.js`
- **Update UI:** Edit components in `frontend/src/components/`
- **Customize styles:** Use Tailwind CSS classes

Good luck! 🚀
