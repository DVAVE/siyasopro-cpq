# SiyasoPro Setup & Deployment Guide

## Local Development Setup

### Step 1: Install Dependencies

```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..

# Install frontend dependencies
cd frontend
npm install
cd ..
```

Or use the convenience command:
```bash
npm run setup
```

### Step 2: Configure Environment Files

**Backend** - Create `backend/.env`:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/siyasopro
# Or for MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/siyasopro
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

**Frontend** - Create `frontend/.env.local`:
```env
VITE_API_URL=http://localhost:3000/api
```

### Step 3: Start Development Servers

```bash
npm run dev
```

This starts:
- **Backend:** http://localhost:3000
- **Frontend:** http://localhost:5173

### Step 4: Test the Application

1. Open http://localhost:5173
2. Select a product category
3. Configure options and see real-time pricing
4. Generate and download a PDF quote
5. Save quotes and view quote history

---

## Production Deployment Guide

This guide covers deploying SiyasoPro to production environments. The application uses separate frontend and backend services with MongoDB.

## Architecture

```
┌─────────────────────┐
│   Vercel            │
│   (Frontend)        │
│   React + Vite      │
└──────────┬──────────┘
           │
           │ HTTP/REST
           │
┌──────────▼──────────┐
│  Render/Railway     │
│   (Backend API)     │
│   Express.js        │
└──────────┬──────────┘
           │
           │ NoSQL
           │
┌──────────▼──────────┐
│   MongoDB Atlas     │
│   (Database)        │
└─────────────────────┘
```

## Option 1: Separate Services (Recommended)

### Frontend Deployment (Vercel)

#### Prerequisites
- GitHub account with SiyasoPro repository
- Vercel account (free tier available)

#### Steps

1. **Connect Repository**
   - Go to https://vercel.com
   - Click "New Project"
   - Select your GitHub repository (SiyasoPro)
   - Configure project settings:
     - **Root Directory:** `frontend`
     - **Framework Preset:** Vite
     - **Build Command:** `npm run build`
     - **Output Directory:** `dist`

2. **Environment Variables**
   - Add environment variable in Vercel dashboard:
     ```
     VITE_API_URL=https://your-backend-url.com/api
     ```

3. **Deploy**
   - Click "Deploy"
   - Wait for build and deployment to complete
   - Your frontend will be live at `https://your-app.vercel.app`

4. **Auto-Deployments**
   - Every push to main branch automatically deploys
   - Preview deployments for pull requests

#### Domain Configuration
1. Go to Project Settings → Domains
2. Add custom domain
3. Update DNS records (provided by Vercel)

### Backend Deployment (Render)

#### Prerequisites
- GitHub account
- Render account (https://render.com)
- MongoDB Atlas database

#### Steps

1. **Create MongoDB Atlas Database**
   - Go to https://cloud.mongodb.com
   - Create a free cluster
   - Create database user and get connection string
   - Whitelist IP addresses (0.0.0.0/0 for Render)

2. **Deploy Backend Service**
   - Go to https://render.com
   - Click "New" → "Web Service"
   - Connect GitHub repository
   - Configure service:
     - **Root Directory:** `backend`
     - **Runtime:** Node.js
     - **Build Command:** `npm install`
     - **Start Command:** `npm start`

3. **Environment Variables**
   - Add in Render dashboard:
     ```
     NODE_ENV=production
     PORT=10000
     MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/siyasopro
     CORS_ORIGIN=https://your-app.vercel.app
     ```

4. **Deploy**
   - Click "Create Web Service"
   - Wait for build completion
   - Service URL will be displayed (e.g., `https://siyasopro-backend.onrender.com`)

5. **Update Frontend**
   - Update `VITE_API_URL` in Vercel to your Render URL
   - Redeploy frontend

### Database Setup (MongoDB Atlas)

1. **Create Cluster**
   - Go to MongoDB Atlas
   - Create free M0 cluster
   - Create database user

2. **Network Access**
   - Add IP address: `0.0.0.0/0` (for Render/Railway)

3. **Connection String**
   - Get connection string from Atlas dashboard
   - Replace `<password>` with your database user password
   - Use in backend environment variables

4. **Seed Data** (Optional)
   ```bash
   # After deployment, you can seed data via MongoDB Atlas dashboard
   # Or create a script to run locally
   ```

## Option 2: Single Service (Railway)

### Prerequisites
- GitHub account
- Railway account (https://railway.app)

### Steps

1. **Create Railway Project**
   - Go to https://railway.app
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose SiyasoPro repository

2. **Configure Services**
   - Railway will auto-detect the monorepo structure
   - Create two services: one for backend, one for frontend

3. **Backend Service**
   - **Root Directory:** `backend`
   - **Start Command:** `npm start`
   - **Environment Variables:**
     ```
     NODE_ENV=production
     PORT=3000
     MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/siyasopro
     ```

4. **Frontend Service**
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build`
   - **Start Command:** `npm run preview`
   - **Environment Variables:**
     ```
     VITE_API_URL=https://your-backend-service.railway.app/api
     ```

5. **Database**
   - Add MongoDB Atlas as external database
   - Or use Railway's built-in database (PostgreSQL - would require code changes)

6. **Deploy**
   - Push to GitHub main branch
   - Railway auto-deploys both services

## Environment Variables Checklist

### Frontend (Vercel)
```
VITE_API_URL = https://your-backend.com/api
```

### Backend (Render/Railway)
```
NODE_ENV = production
PORT = 3000
MONGODB_URI = mongodb+srv://user:pass@cluster.mongodb.net/siyasopro
CORS_ORIGIN = https://your-frontend.vercel.app
```

## Production Build Process

### Frontend Build
```bash
cd frontend
npm run build
# Creates dist/ folder with static files
```

### Backend Production
- Backend serves static files when `NODE_ENV=production`
- All frontend routes fallback to `index.html` for SPA routing

## Monitoring & Logs

### Vercel
- Project Dashboard → Deployments → View Logs
- Real-time build and runtime logs

### Render
- Service Dashboard → Logs tab
- Live tailing of application logs

### Railway
- Service Dashboard → Logs
- Filter by time and log level

### MongoDB Atlas
- Cluster Dashboard → Logs
- Monitor connection counts and performance

## Performance Optimization

### Frontend (Vercel)
- Automatic image optimization
- CSS and JS minification
- Code splitting
- Global CDN distribution

### Backend
- Add caching headers for static assets
- Optimize MongoDB queries with proper indexing
- Use connection pooling
- Monitor API response times

## Security Checklist

- [ ] Environment variables not committed to Git
- [ ] MongoDB Atlas IP whitelisting configured
- [ ] CORS properly configured for production domains
- [ ] HTTPS enforced (automatic on Vercel/Render)
- [ ] API rate limiting (consider adding)
- [ ] Input validation on all endpoints
- [ ] MongoDB injection prevention (use Mongoose properly)
- [ ] Regular dependency updates

## Backup Strategy

### Database (MongoDB Atlas)
- Automatic backups included in free tier
- Manual backup: Export collections via MongoDB Compass
- Point-in-time recovery available

### Code
- GitHub handles version control
- Tag releases for production deployments
- Maintain changelog

## Rollback Procedure

### Frontend (Vercel)
1. Go to Deployments tab
2. Find previous working deployment
3. Click "Promote to Production"

### Backend (Render)
1. Go to Service → Deploys
2. Select previous working deploy
3. Click "Rollback"

### Backend (Railway)
1. Go to Service → Deploys
2. Select previous working deployment
3. Click "Rollback"

## Cost Estimation

### Vercel (Frontend)
- **Free Tier:** 100GB bandwidth, unlimited static sites
- **Pro:** $20/month for higher limits
- Includes analytics and monitoring

### Render (Backend)
- **Free Tier:** 750 hours/month, 1GB RAM
- **Paid:** $7/month for persistent apps
- Auto-scaling available

### MongoDB Atlas
- **Free Tier:** 512MB storage, shared clusters
- **Paid:** $9/month for dedicated clusters
- Scales with data size

### Total Startup Cost
- **Free:** $0/month (with limits)
- **Production:** $15-30/month for reliable service

## Scaling

### Horizontal Scaling
- **Frontend:** Vercel handles automatically with CDN
- **Backend:** Render/Railway auto-scale with demand

### Vertical Scaling
- Increase plan tier in provider dashboard
- Upgrade MongoDB Atlas cluster size

## Troubleshooting

### Frontend won't connect to API
- Check `VITE_API_URL` in Vercel environment variables
- Verify backend service is running
- Check CORS configuration in backend logs
- Use browser DevTools Network tab

### Database connection errors
- Verify `MONGODB_URI` format in backend
- Check MongoDB Atlas IP whitelisting
- Ensure database user credentials are correct
- Test connection string locally

### Build failures
- Check build logs in Vercel/Render dashboard
- Verify all dependencies are in package.json
- Check Node.js version compatibility

### High latency
- Check server location vs user location
- Monitor MongoDB query performance
- Review API response times
- Consider Vercel Edge Functions for backend

## Support Resources

- **Vercel Docs:** https://vercel.com/docs
- **Render Docs:** https://render.com/docs
- **Railway Docs:** https://docs.railway.app
- **MongoDB Atlas Docs:** https://docs.atlas.mongodb.com
- **React Docs:** https://react.dev
- **Express.js Docs:** https://expressjs.com

---

**Last Updated:** April 2026
   - **Root Directory:** `backend`
   - **Start Command:** `npm start`

4. **Environment Variables**
   - Add in Railway dashboard:
     ```
     NODE_ENV=production
     PORT=3000
     DATABASE_URL=<postgres-connection-string>
     FRONTEND_URL=https://your-app.vercel.app
     ```

5. **Deploy**
   - Click "Deploy"
   - Wait for build completion
   - Service URL will be displayed (e.g., `https://railway.app/services/...`)

6. **Update Frontend**
   - Update `NEXT_PUBLIC_API_URL` in Vercel to your Railway URL
   - Redeploy frontend

### Database Migrations
After first deployment:
```bash
# Connect to Railway service
railway run npm run migrate

# Seed sample data
railway run npm run seed
```

## Backend Deployment (Render)

Alternative to Railway with similar setup:

1. Go to https://render.com
2. Create new "Web Service"
3. Connect GitHub repository
4. Configure:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Environment:** Node.js 18+

5. Add PostgreSQL database from Render Marketplace

## Database Setup

### PostgreSQL Cloud Options

#### Railway (Recommended)
1. Create database in Railway dashboard
2. Get connection string automatically

#### AWS RDS
1. Create RDS PostgreSQL instance
2. Configure security groups for backend access
3. Connection string: `postgresql://user:pass@rds-endpoint:5432/dbname`

#### Render
1. Create PostgreSQL database in Render
2. Connection string provided in dashboard

### Initial Setup

After deploying backend, run:
```bash
# Via Railway
railway run npm run migrate
railway run npm run seed

# Via terminal with DATABASE_URL set
npm run migrate
npm run seed
```

## Environment Variables Checklist

### Frontend (Vercel)
```
NEXT_PUBLIC_API_URL = https://your-api.com/api
```

### Backend (Railway/Render)
```
NODE_ENV = production
PORT = 3000
DATABASE_URL = postgresql://user:pass@host:5432/dbname
FRONTEND_URL = https://your-app.vercel.app
LOG_LEVEL = info
```

## Monitoring & Logs

### Vercel
- Go to Project → Deployments → select deployment → Logs
- Real-time logs from your frontend

### Railway
- Go to Service → Logs
- Filter by time range
- Monitor errors and performance

### Database (Railway)
- Go to Database → Data
- View table contents and run queries
- Monitor connections

## Performance Optimization

### Frontend (Vercel)
- Images automatically optimized
- CSS minification enabled
- Code splitting automatic
- Edge Functions for API routes

### Backend
- Add caching headers to responses
- Optimize database queries
- Use connection pooling
- Monitor API response times

## Security Checklist

- [ ] Environment variables not committed to Git
- [ ] Database credentials in secure vault
- [ ] CORS properly configured
- [ ] HTTPS enforced
- [ ] API authentication/authorization added
- [ ] Input validation on all endpoints
- [ ] Rate limiting on API endpoints
- [ ] SQL injection prevention (using parameterized queries)
- [ ] Regular security updates

## Backup Strategy

### Database
- Railway/Render: Automated backups
- Manual backup command:
  ```bash
  pg_dump $DATABASE_URL > backup.sql
  ```

### Code
- GitHub handles version control
- Consider tagging releases
- Maintain changelog

## Rollback Procedure

### Frontend (Vercel)
1. Go to Deployments
2. Find previous working deployment
3. Click "Redeploy"

### Backend (Railway)
1. Go to Deployments
2. Select previous working deployment
3. Confirm rollback

## Cost Estimation

### Vercel (Frontend)
- **Free Tier:** Great for starting
- **Pro:** $20/month for production
- Includes 1000 Function invocations/month

### Railway (Backend)
- **Pay-as-you-go:** $5 credit/month free
- Database + service typically $10-20/month
- Scales with usage

### PostgreSQL
- **Hosted Database:** $15-50/month depending on size/provider
- **Managed by Railway:** Included in service costs

### Total Startup Cost
- **Minimal:** $10-15/month (if using free tier)
- **Production:** $50-100+/month with proper scaling

## Scaling

### Horizontal Scaling
- **Frontend:** Vercel handles automatically
- **Backend:** Railway/Render auto-scales with demand

### Vertical Scaling
- Increase plan tier in Vercel/Railway dashboard
- Increase database size in PostgreSQL settings

## CI/CD Pipeline

GitHub Actions workflow (optional):
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm run test
      
  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      # Vercel deployment via git push
      # Railway deployment via git push
```

## Troubleshooting

### Frontend won't connect to API
- Check `NEXT_PUBLIC_API_URL` in Vercel
- Verify backend is running
- Check CORS configuration in backend
- Check network tab in browser DevTools

### Database connection errors
- Verify `DATABASE_URL` format
- Check IP whitelist in database settings
- Ensure database is running
- Test connection locally first

### High latency
- Check server location vs user location
- Monitor database query performance
- Review API response times
- Consider CDN for static assets

### Out of memory
- Check backend logs for memory leaks
- Increase Railway/Render memory allocation
- Optimize database queries
- Consider caching strategies

## Support

- Vercel Docs: https://vercel.com/docs
- Railway Docs: https://docs.railway.app
- Render Docs: https://render.com/docs
- Next.js Docs: https://nextjs.org/docs

---

**Last Updated:** April 2026
