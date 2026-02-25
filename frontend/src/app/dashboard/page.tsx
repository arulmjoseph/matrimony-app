'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { profiles, Profile } from '@/lib/api';

export default function DashboardPage() {
  const { user, token, loading: authLoading } = useAuth();
  const router = useRouter();
  const [profile, setProfile] = useState<Partial<Profile> | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
      return;
    }
    if (user?.profile) {
      setProfile(user.profile as Partial<Profile>);
    } else {
      setProfile({
        gender: 'other',
        marital_status: 'never_married',
        country: 'India',
      });
    }
  }, [user, authLoading, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!token || !profile) return;
    setSaving(true);
    setMessage('');
    try {
      const updated = await profiles.update(profile, token);
      setProfile(updated);
      setMessage('Profile updated successfully!');
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Failed to update');
    } finally {
      setSaving(false);
    }
  }

  if (authLoading || !user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-rose-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-rose-900">My Profile</h1>
      <p className="mt-2 text-stone-600">Complete your profile to help others find you</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6 rounded-2xl bg-white p-8 shadow-lg ring-1 ring-stone-200/60">
        {message && (
          <div className={`rounded-lg p-3 text-sm ${message.includes('success') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
            {message}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-stone-700">Gender</label>
          <select
            value={profile?.gender ?? ''}
            onChange={(e) => setProfile((p) => ({ ...p, gender: e.target.value }))}
            className="mt-1 w-full rounded-lg border border-stone-300 px-4 py-3 text-stone-800"
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700">Date of Birth</label>
          <input
            type="date"
            value={profile?.date_of_birth?.slice(0, 10) ?? ''}
            onChange={(e) => setProfile((p) => ({ ...p, date_of_birth: e.target.value || null }))}
            className="mt-1 w-full rounded-lg border border-stone-300 px-4 py-3 text-stone-800"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700">Marital Status</label>
          <select
            value={profile?.marital_status ?? ''}
            onChange={(e) => setProfile((p) => ({ ...p, marital_status: e.target.value }))}
            className="mt-1 w-full rounded-lg border border-stone-300 px-4 py-3 text-stone-800"
          >
            <option value="never_married">Never Married</option>
            <option value="divorced">Divorced</option>
            <option value="widowed">Widowed</option>
          </select>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-stone-700">Religion</label>
            <input
              type="text"
              value={profile?.religion ?? ''}
              onChange={(e) => setProfile((p) => ({ ...p, religion: e.target.value || null }))}
              className="mt-1 w-full rounded-lg border border-stone-300 px-4 py-3 text-stone-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700">Caste</label>
            <input
              type="text"
              value={profile?.caste ?? ''}
              onChange={(e) => setProfile((p) => ({ ...p, caste: e.target.value || null }))}
              className="mt-1 w-full rounded-lg border border-stone-300 px-4 py-3 text-stone-800"
            />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-stone-700">Education</label>
            <input
              type="text"
              value={profile?.education ?? ''}
              onChange={(e) => setProfile((p) => ({ ...p, education: e.target.value || null }))}
              className="mt-1 w-full rounded-lg border border-stone-300 px-4 py-3 text-stone-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700">Occupation</label>
            <input
              type="text"
              value={profile?.occupation ?? ''}
              onChange={(e) => setProfile((p) => ({ ...p, occupation: e.target.value || null }))}
              className="mt-1 w-full rounded-lg border border-stone-300 px-4 py-3 text-stone-800"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700">Location (City, State)</label>
          <div className="mt-1 flex gap-4">
            <input
              type="text"
              placeholder="City"
              value={profile?.city ?? ''}
              onChange={(e) => setProfile((p) => ({ ...p, city: e.target.value || null }))}
              className="flex-1 rounded-lg border border-stone-300 px-4 py-3 text-stone-800"
            />
            <input
              type="text"
              placeholder="State"
              value={profile?.state ?? ''}
              onChange={(e) => setProfile((p) => ({ ...p, state: e.target.value || null }))}
              className="flex-1 rounded-lg border border-stone-300 px-4 py-3 text-stone-800"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700">About Me</label>
          <textarea
            rows={4}
            value={profile?.about ?? ''}
            onChange={(e) => setProfile((p) => ({ ...p, about: e.target.value || null }))}
            className="mt-1 w-full rounded-lg border border-stone-300 px-4 py-3 text-stone-800"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full rounded-full bg-rose-600 py-3 font-semibold text-white hover:bg-rose-700 disabled:opacity-60"
        >
          {saving ? 'Saving...' : 'Save Profile'}
        </button>
      </form>

      <div className="mt-8 flex gap-4">
        <Link href="/profiles" className="text-rose-600 hover:text-rose-700">
          Browse Profiles
        </Link>
      </div>
    </div>
  );
}
