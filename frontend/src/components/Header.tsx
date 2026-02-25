'use client';

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-rose-200/50 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="text-xl font-bold tracking-tight text-rose-800">
          Matrimony
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/profiles" className="text-sm font-medium text-stone-600 hover:text-rose-600">
            Browse
          </Link>
          {user ? (
            <>
              <Link href="/dashboard" className="text-sm font-medium text-stone-600 hover:text-rose-600">
                Dashboard
              </Link>
              <button
                onClick={() => logout()}
                className="rounded-full bg-rose-100 px-4 py-2 text-sm font-medium text-rose-800 hover:bg-rose-200"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-medium text-stone-600 hover:text-rose-600"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
