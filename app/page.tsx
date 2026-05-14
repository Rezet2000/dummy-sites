import Link from "next/link";
import type { Metadata } from "next";
import { BRANDS } from "@/lib/brands";
import { DEMO_PASSWORD, DEMO_USERNAME } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Scraper Test Suite — 5 Energy Portals",
  description:
    "Five fake energy-company client portals for battle-testing AI scrapers.",
};

export default function LandingPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12">
      <header className="mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-slate-500">
          scraper test suite
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900 sm:text-4xl">
          Five energy-company portals, all different
        </h1>
        <p className="mt-3 max-w-3xl text-slate-600">
          Each portal hides PDF invoices behind a different navigation pattern.
          They share credentials but maintain separate sessions — your scraper
          has to log in to each one independently.
        </p>
      </header>

      <section className="mb-10 rounded-lg border border-slate-200 bg-slate-50 p-5">
        <p className="text-sm font-medium text-slate-700">
          Demo credentials (work on every portal)
        </p>
        <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 font-mono text-sm text-slate-900">
          <dt className="text-slate-500">username</dt>
          <dd>{DEMO_USERNAME}</dd>
          <dt className="text-slate-500">password</dt>
          <dd>{DEMO_PASSWORD}</dd>
        </dl>
      </section>

      <section>
        <h2 className="mb-4 text-sm font-medium uppercase tracking-wider text-slate-500">
          Portals
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BRANDS.map((b) => (
            <li
              key={b.slug}
              className="flex flex-col rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <div className={`mb-3 h-1 w-10 rounded ${b.accent.bg}`} />
              <h3 className="text-lg font-semibold text-slate-900">{b.name}</h3>
              <p className="mt-1 flex-1 text-sm text-slate-600">{b.tagline}</p>
              <span
                className={`mt-3 inline-block self-start rounded px-2 py-0.5 text-xs font-medium ${b.accent.chip}`}
              >
                {b.difficulty}
              </span>
              <Link
                href={`/sites/${b.slug}/login`}
                className="mt-4 inline-flex items-center text-sm font-medium text-slate-900 hover:underline"
              >
                Open portal →
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <footer className="mt-12 text-xs text-slate-400">
        Built with Next.js 16 · App Router · Tailwind v4.
      </footer>
    </main>
  );
}
