'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { profiles, Profile } from '@/lib/api';

export default function ProfilesPage() {
  const [data, setData] = useState<{ data: Profile[]; current_page: number; last_page: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ gender: '', city: '', religion: '' });

  useEffect(() => {
    profiles
      .search(filters)
      .then(setData)
      .catch(() => setData({ data: [], current_page: 1, last_page: 1 }))
      .finally(() => setLoading(false));
  }, [filters.gender, filters.city, filters.religion]);

  function handleFilter(e: React.ChangeEvent<HTMLSelectElement>, key: string) {
    setFilters((f) => ({ ...f, [key]: e.target.value }));
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-rose-900">Browse Profiles</h1>
      <p className="mt-2 text-stone-600">Find your compatible match from our verified profiles</p>

      <div className="mt-8 flex flex-wrap gap-4 rounded-xl bg-white p-4 shadow-sm ring-1 ring-stone-200/60">
        <select
          value={filters.gender}
          onChange={(e) => handleFilter(e, 'gender')}
          className="rounded-lg border border-stone-300 px-4 py-2 text-stone-800"
        >
          <option value="">All Genders</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        <input
          type="text"
          placeholder="City"
          value={filters.city}
          onChange={(e) => setFilters((f) => ({ ...f, city: e.target.value }))}
          className="rounded-lg border border-stone-300 px-4 py-2 text-stone-800"
        />
        <input
          type="text"
          placeholder="Religion"
          value={filters.religion}
          onChange={(e) => setFilters((f) => ({ ...f, religion: e.target.value }))}
          className="rounded-lg border border-stone-300 px-4 py-2 text-stone-800"
        />
      </div>

      {loading ? (
        <div className="mt-12 flex justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-rose-600 border-t-transparent" />
        </div>
      ) : data?.data?.length === 0 ? (
        <div className="mt-12 rounded-xl bg-white p-12 text-center shadow-sm ring-1 ring-stone-200/60">
          <p className="text-stone-600">No profiles found. Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data?.data?.map((profile) => (
            <Link
              key={profile.id}
              href={`/profiles/${profile.id}`}
              className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200/60 transition hover:ring-rose-300"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-rose-100 text-2xl text-rose-600">
                  {profile.gender === 'male' ? '♂' : '♀'}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-xl font-semibold text-rose-900 group-hover:text-rose-700">
                    {profile.user?.name ?? 'Profile'}
                  </h3>
                  <p className="mt-1 text-sm text-stone-600">
                    {[profile.education, profile.occupation, profile.city]
                      .filter(Boolean)
                      .join(' • ') || 'No details'}
                  </p>
                  {profile.about && (
                    <p className="mt-2 line-clamp-2 text-sm text-stone-500">{profile.about}</p>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
