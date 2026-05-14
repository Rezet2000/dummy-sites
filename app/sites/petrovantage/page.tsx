import Link from "next/link";

export default function PetrovantageHome() {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wider text-amber-700">
        Commercial Billing
      </p>
      <h1 className="mt-1 text-2xl font-semibold text-zinc-900">
        PetroVantage operator portal
      </h1>
      <p className="mt-2 max-w-2xl text-zinc-600">
        Open the <strong>Bills</strong> section to query invoices. The list is
        filtered by date range and status — both must be supplied.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Link
          href="/sites/petrovantage/bills"
          className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm hover:shadow-md"
        >
          <h2 className="font-semibold text-zinc-900">Bills</h2>
          <p className="mt-1 text-sm text-zinc-600">
            Search invoices by date and status
          </p>
        </Link>
        <div className="rounded-lg border border-zinc-200 bg-white p-5 opacity-60">
          <h2 className="font-semibold text-zinc-900">Volumes</h2>
          <p className="mt-1 text-sm text-zinc-600">Throughput by well</p>
        </div>
        <div className="rounded-lg border border-zinc-200 bg-white p-5 opacity-60">
          <h2 className="font-semibold text-zinc-900">Tickets</h2>
          <p className="mt-1 text-sm text-zinc-600">Service requests</p>
        </div>
      </div>
    </div>
  );
}
