# Matrimony App - Laravel + Next.js Prototype

A matrimonial app prototype with Laravel API backend and Next.js frontend.

## Features

- **User Authentication**: Register, Login, Logout (Laravel Sanctum)
- **Profile Management**: Create and edit matrimonial profiles
- **Browse Profiles**: Search and filter by gender, religion, city
- **Profile Details**: View full profile information

## Project Structure

```
├── backend/     # Laravel API
└── frontend/    # Next.js App
```

## Quick Start

### 1. Backend (Laravel)

```bash
cd backend
php artisan migrate
php artisan db:seed
php artisan serve
```

Runs at **http://localhost:8000**

### 2. Frontend (Next.js)

```bash
cd frontend
npm install
echo "NEXT_PUBLIC_API_URL=http://localhost:8000/api" > .env.local
npm run dev
```

Runs at **http://localhost:3000**

### 3. Demo Credentials

- priya@example.com / password
- rahul@example.com / password
- ananya@example.com / password

## Tech Stack

- **Backend**: Laravel 12, Sanctum, SQLite
- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS
