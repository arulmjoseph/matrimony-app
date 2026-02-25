# Deploy Matrimony App

## Frontend → Vercel

The Next.js frontend deploys to Vercel. The Laravel backend must be hosted separately (see below).

### Step 1: Push to GitHub

```bash
cd "/Users/aruljoseph/Desktop/cursor app"
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/matrimony-app.git
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in (use GitHub)
2. Click **Add New** → **Project**
3. Import your GitHub repository
4. **Root Directory:** Set to `frontend` (click Edit and enter `frontend`)
5. **Environment Variables:** Add:
   - `NEXT_PUBLIC_API_URL` = `https://YOUR-BACKEND-URL/api`
   - (Use your backend URL after deploying Laravel - see below)
6. Click **Deploy**

Your frontend will be live at `https://your-project.vercel.app`

---

## Backend → Railway / Render (Laravel)

Laravel cannot run on Vercel. Use Railway or Render for the backend.

### Option A: Railway (Recommended)

1. Go to [railway.app](https://railway.app) and sign in with GitHub
2. **New Project** → **Deploy from GitHub** → Select your repo
3. Set **Root Directory** to `backend`
4. Add **MySQL** or **PostgreSQL** service (or use SQLite for quick demo)
5. Add variables: `APP_KEY` (run `php artisan key:generate --show` locally)
6. Set start command: `php artisan serve --host=0.0.0.0 --port=$PORT`
7. Deploy – Railway will give you a URL like `https://your-app.railway.app`

### Option B: Render

1. Go to [render.com](https://render.com)
2. **New** → **Web Service**
3. Connect repo, set **Root Directory** to `backend`
4. Build: `composer install && php artisan key:generate`
5. Start: `php artisan serve --host=0.0.0.0 --port=$PORT`
6. Add PostgreSQL from Render dashboard if needed

---

## After Backend is Live

1. Update `NEXT_PUBLIC_API_URL` in Vercel to your backend URL + `/api`
2. Redeploy the frontend on Vercel
3. Add CORS: In Laravel `config/cors.php`, add your Vercel domain to `allowed_origins`
