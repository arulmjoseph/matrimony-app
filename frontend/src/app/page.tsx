import Link from "next/link";

export default function Home() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-rose-50/80 to-transparent" />
      <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-display text-5xl font-bold tracking-tight text-rose-900 sm:text-6xl">
            Find Your Perfect Match
          </h1>
          <p className="mt-6 text-lg leading-8 text-stone-600">
            Join thousands of families who found their life partners through our trusted
            matrimonial platform. Create your profile today and begin your journey.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/register"
              className="w-full rounded-full bg-rose-600 px-8 py-4 text-center font-semibold text-white shadow-lg shadow-rose-200 transition hover:bg-rose-700 sm:w-auto"
            >
              Create Free Profile
            </Link>
            <Link
              href="/profiles"
              className="w-full rounded-full border-2 border-rose-300 bg-white px-8 py-4 text-center font-semibold text-rose-700 transition hover:border-rose-400 hover:bg-rose-50 sm:w-auto"
            >
              Browse Profiles
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-24 grid max-w-4xl grid-cols-1 gap-8 sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200/60">
            <div className="text-3xl">🔒</div>
            <h3 className="mt-4 font-display text-xl font-semibold text-rose-900">
              Verified Profiles
            </h3>
            <p className="mt-2 text-stone-600">
              All profiles are verified for authenticity and credibility.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200/60">
            <div className="text-3xl">💕</div>
            <h3 className="mt-4 font-display text-xl font-semibold text-rose-900">
              Smart Matching
            </h3>
            <p className="mt-2 text-stone-600">
              Filter by religion, education, location and more.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200/60">
            <div className="text-3xl">🛡️</div>
            <h3 className="mt-4 font-display text-xl font-semibold text-rose-900">
              Privacy First
            </h3>
            <p className="mt-2 text-stone-600">
              Your data is secure. Control who sees your profile.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
