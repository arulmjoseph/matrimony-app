'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { profiles, Profile } from '@/lib/api';

export default function ProfileDetailPage() {
  const params = useParams();
  const id = Number(params?.id);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    profiles
      .get(id)
      .then(setProfile)
      .catch(() => setProfile(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-rose-600 border-t-transparent" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 text-center">
        <p className="text-stone-600">Profile not found.</p>
        <Link href="/profiles" className="mt-4 inline-block text-rose-600 hover:text-rose-700">
          Back to profiles
        </Link>
      </div>
    );
  }

  const fields = [
    { label: 'Gender', value: profile.gender },
    { label: 'Date of Birth', value: profile.date_of_birth },
    { label: 'Marital Status', value: profile.marital_status },
    { label: 'Religion', value: profile.religion },
    { label: 'Caste', value: profile.caste },
    { label: 'Education', value: profile.education },
    { label: 'Occupation', value: profile.occupation },
    { label: 'Income', value: profile.income },
    { label: 'Location', value: [profile.city, profile.state, profile.country].filter(Boolean).join(', ') },
    { label: 'Phone', value: profile.phone },
  ].filter((f) => f.value);

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <Link href="/profiles" className="text-sm text-rose-600 hover:text-rose-700">
        ← Back to profiles
      </Link>

      <div className="mt-8 rounded-2xl bg-white p-8 shadow-lg ring-1 ring-stone-200/60">
        <div className="flex items-start gap-6">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-rose-100 text-4xl text-rose-600">
            {profile.gender === 'male' ? '♂' : '♀'}
          </div>
          <div>
            <h1 className="font-display text-3xl font-bold text-rose-900">
              {profile.user?.name ?? 'Profile'}
            </h1>
          </div>
        </div>

        {profile.about && (
          <div className="mt-8">
            <h2 className="font-display text-lg font-semibold text-rose-900">About</h2>
            <p className="mt-2 text-stone-600">{profile.about}</p>
          </div>
        )}

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {fields.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-sm font-medium text-stone-500">{label}</dt>
              <dd className="mt-1 text-stone-800">{String(value)}</dd>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
