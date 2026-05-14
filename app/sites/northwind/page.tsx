import Link from "next/link";

export default function NorthwindHome() {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wider text-teal-700">
        Atlantic Operations
      </p>
      <h1 className="mt-1 text-2xl font-semibold text-slate-900">
        Welcome to NorthWind Client Portal
      </h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        All commercial documents — including itemised invoices — are listed
        under <strong>Documents → Invoices</strong>.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-teal-200 bg-white p-5 opacity-60">
          <h2 className="font-semibold text-slate-900">Contracts</h2>
          <p className="mt-1 text-sm text-slate-600">
            Active service agreements
          </p>
        </div>
        <Link
          href="/sites/northwind/invoices"
          className="rounded-lg border border-teal-200 bg-white p-5 shadow-sm hover:shadow-md"
        >
          <h2 className="font-semibold text-slate-900">Invoices</h2>
          <p className="mt-1 text-sm text-slate-600">
            All issued invoices, newest first
          </p>
        </Link>
        <div className="rounded-lg border border-teal-200 bg-white p-5 opacity-60">
          <h2 className="font-semibold text-slate-900">Reports</h2>
          <p className="mt-1 text-sm text-slate-600">
            Production telemetry exports
          </p>
        </div>
      </div>
    </div>
  );
}
