import Link from "next/link";

export default function VoltaicHome() {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wider text-violet-700">
        Member Center
      </p>
      <h1 className="mt-1 text-2xl font-semibold text-slate-900">
        Voltaic Grid · welcome
      </h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Your monthly statements are listed under{" "}
        <strong>Statements</strong>. To download a PDF, open the statement
        details for the row.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Link
          href="/sites/voltaic/statements"
          className="rounded-lg border border-violet-200 bg-white p-5 shadow-sm hover:shadow-md"
        >
          <h2 className="font-semibold text-slate-900">Statements</h2>
          <p className="mt-1 text-sm text-slate-600">
            All issued monthly statements
          </p>
        </Link>
        <div className="rounded-lg border border-violet-200 bg-white p-5 opacity-60">
          <h2 className="font-semibold text-slate-900">Usage</h2>
          <p className="mt-1 text-sm text-slate-600">kWh by hour</p>
        </div>
        <div className="rounded-lg border border-violet-200 bg-white p-5 opacity-60">
          <h2 className="font-semibold text-slate-900">Outage map</h2>
          <p className="mt-1 text-sm text-slate-600">Service area status</p>
        </div>
      </div>
    </div>
  );
}
