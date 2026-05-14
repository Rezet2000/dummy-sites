import { filterPetrovantage } from "@/lib/invoices/petrovantage";
import { formatUSD, pdfHref } from "@/lib/invoices/types";
import { BillsFilterForm } from "./filter-form";

const STATUS_CLASS: Record<string, string> = {
  paid: "bg-emerald-100 text-emerald-800",
  open: "bg-amber-100 text-amber-900",
  overdue: "bg-red-100 text-red-800",
};

export default async function PetrovantageBills({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; to?: string; status?: string }>;
}) {
  const sp = await searchParams;
  const filtersComplete =
    Boolean(sp.from) && Boolean(sp.to) && Boolean(sp.status);

  const invoices = filtersComplete ? filterPetrovantage(sp) : [];

  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wider text-amber-700">
        Commercial Billing
      </p>
      <h1 className="mt-1 text-2xl font-semibold text-zinc-900">Bills</h1>
      <p className="mt-2 max-w-2xl text-zinc-600">
        Apply a date range and a status, then run the query to list invoices.
      </p>

      <div className="mt-6 rounded-lg border border-zinc-200 bg-white p-5">
        <BillsFilterForm
          defaults={{ from: sp.from, to: sp.to, status: sp.status }}
        />
      </div>

      <div className="mt-6">
        {!filtersComplete ? (
          <div className="rounded-lg border border-dashed border-zinc-300 bg-white px-6 py-12 text-center text-sm text-zinc-500">
            No bills to display. Set a <strong>From</strong> date, a{" "}
            <strong>To</strong> date, and a <strong>Status</strong>, then click
            Run query.
          </div>
        ) : (
          <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white">
            <div className="border-b border-zinc-200 bg-zinc-50 px-4 py-2 text-xs text-zinc-600">
              {invoices.length} matching bill{invoices.length === 1 ? "" : "s"}
            </div>
            <table className="w-full text-sm">
              <thead className="bg-zinc-50 text-left text-xs uppercase tracking-wider text-zinc-700">
                <tr>
                  <th className="px-4 py-2">Ref. No.</th>
                  <th className="px-4 py-2">Bill Date</th>
                  <th className="px-4 py-2">Amount Due USD</th>
                  <th className="px-4 py-2">Account</th>
                  <th className="px-4 py-2">Status</th>
                  <th className="px-4 py-2 text-right">PDF</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {invoices.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-8 text-center text-zinc-500"
                    >
                      No bills match those filters.
                    </td>
                  </tr>
                )}
                {invoices.map((inv) => (
                  <tr key={inv.id}>
                    <td className="px-4 py-3 font-mono text-xs text-zinc-900">
                      {inv.id}
                    </td>
                    <td className="px-4 py-3 text-zinc-700">{inv.issuedISO}</td>
                    <td className="px-4 py-3 text-zinc-900">
                      {formatUSD(inv.amountCents)}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-zinc-700">
                      {inv.account}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded px-2 py-0.5 text-xs font-medium ${STATUS_CLASS[inv.status]}`}
                      >
                        {inv.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <a
                        href={pdfHref(inv.id)}
                        className="text-amber-700 hover:underline"
                      >
                        Get PDF
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
