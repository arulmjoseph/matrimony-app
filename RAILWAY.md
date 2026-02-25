# Deploy Matrimony App on Railway

## Step 1: Push to GitHub

```bash
cd "/Users/aruljoseph/Desktop/cursor app"
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/matrimony-app.git
git push -u origin main
```

## Step 2: Create Railway Project

1. Go to [railway.app](https://railway.app) and sign in with GitHub
2. Click **New Project**
3. Select **Deploy from GitHub repo**
4. Choose your repository
5. Railway will detect the project - we need to configure it for the backend

## Step 3: Configure Backend Service

1. Click on the deployed service
2. Go to **Settings** → **Source**
   - **Root Directory:** Set to `backend`
   - **Watch Paths:** `backend/**` (optional)
3. Go to **Settings** → **Deploy**
   - **Build Command:** (leave empty - Nixpacks handles it)
   - **Start Command:** `php artisan serve --host=0.0.0.0 --port=$PORT`
4. Go to **Variables** and add:
   - `APP_KEY` = Run locally: `php artisan key:generate --show` and paste the result
   - `APP_ENV` = `production`
   - `APP_DEBUG` = `false`

## Step 4: Add PostgreSQL (Optional - for production)

1. In your Railway project, click **+ New**
2. Select **Database** → **PostgreSQL**
3. Railway will add `DATABASE_URL` automatically
4. In your backend service Variables, add:
   - `DB_CONNECTION` = `pgsql`
   - Railway injects `DATABASE_URL` - Laravel reads it automatically

**Or use SQLite** (simpler for free tier - no extra service):
- No database setup needed
- Data resets on redeploy (ephemeral filesystem)

## Step 5: Deploy

1. Click **Deploy** or push a new commit
2. Once deployed, go to **Settings** → **Networking** → **Generate Domain**
3. Your API will be live at `https://your-app.railway.app`
4. API base URL: `https://your-app.railway.app/api`

## Step 6: Update Frontend

Set `NEXT_PUBLIC_API_URL` in your frontend (Vercel or local .env.local):
```
NEXT_PUBLIC_API_URL=https://your-app.railway.app/api
```

## Deploy Frontend on Railway Too (Optional)

1. Add another service: **+ New** → **GitHub Repo** → Same repo
2. Set **Root Directory** to `frontend`
3. Add variable: `NEXT_PUBLIC_API_URL` = `https://your-backend.railway.app/api`
4. Generate domain for the frontend service

---

## Add Demo Data (Optional)

In Railway dashboard: **Service** → **...** → **Run Command** → run:
```
php artisan db:seed
```

Demo logins: priya@example.com, rahul@example.com, ananya@example.com / password
