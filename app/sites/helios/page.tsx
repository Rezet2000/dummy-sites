import Link from "next/link";

export default function HeliosHome() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-slate-900">
        Welcome back, sunny customer
      </h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Your solar production this month is on track. Past statements are
        organized by year and month under your account.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Link
          href="/sites/helios/account"
          className="group rounded-lg border border-amber-200 bg-white p-5 shadow-sm hover:shadow-md"
        >
          <p className="text-xs font-medium uppercase tracking-wider text-amber-700">
            Manage
          </p>
          <h2 className="mt-1 text-lg font-semibold text-slate-900 group-hover:underline">
            Account
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Profile, billing, and statements.
          </p>
        </Link>

        <div className="rounded-lg border border-amber-200 bg-white p-5 opacity-60">
          <p className="text-xs font-medium uppercase tracking-wider text-amber-700">
            Production
          </p>
          <h2 className="mt-1 text-lg font-semibold text-slate-900">
            Energy dashboard
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Coming soon (not part of this scraper test).
          </p>
        </div>
      </div>
    </div>
  );
}
