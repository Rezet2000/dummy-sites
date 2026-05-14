import { notFound } from "next/navigation";
import { Crumbs } from "../../../../../../../_components/crumbs";
import {
  formatHeliosDate,
  heliosInvoicesIn,
  heliosMonthsForYear,
  heliosYears,
} from "@/lib/invoices/helios";
import { formatUSD, pdfHref } from "@/lib/invoices/types";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const STATUS_CLASS: Record<string, string> = {
  paid: "bg-emerald-100 text-emerald-800",
  open: "bg-amber-100 text-amber-900",
  overdue: "bg-red-100 text-red-800",
};

export default async function HeliosArchiveMonth({
  params,
}: {
  params: Promise<{ year: string; month: string }>;
}) {
  const { year: yearStr, month: monthStr } = await params;
  const year = Number(yearStr);
  const month = Number(monthStr);
  if (!heliosYears().includes(year)) notFound();
  if (!heliosMonthsForYear(year).includes(month)) notFound();

  const invoices = heliosInvoicesIn(year, month);
  const monthName = MONTH_NAMES[month - 1];

  return (
    <div>
      <Crumbs
        items={[
          { label: "Home", href: "/sites/helios" },
          { label: "Account", href: "/sites/helios/account" },
          { label: "Billing", href: "/sites/helios/account/billing" },
          {
            label: "Statements",
            href: "/sites/helios/account/billing/statements",
          },
          {
            label: "Archive",
            href: "/sites/helios/account/billing/statements/archive",
          },
          {
            label: String(year),
            href: `/sites/helios/account/billing/statements/archive/${year}`,
          },
          { label: monthName },
        ]}
      />
      <h1 className="text-2xl font-semibold text-slate-900">
        {monthName} {year}
      </h1>

      <div className="mt-6 overflow-hidden rounded-lg border border-amber-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-amber-50 text-left text-xs uppercase tracking-wider text-amber-900">
            <tr>
              <th className="px-4 py-2">Invoice #</th>
              <th className="px-4 py-2">Date</th>
              <th className="px-4 py-2">Amount</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2 text-right">PDF</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-amber-100">
            {invoices.map((inv) => (
              <tr key={inv.id}>
                <td className="px-4 py-3 font-mono text-xs text-slate-900">
                  {inv.id}
                </td>
                <td className="px-4 py-3 text-slate-700">
                  {formatHeliosDate(inv.issuedISO)}
                </td>
                <td className="px-4 py-3 text-slate-900">
                  {formatUSD(inv.amountCents)}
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
                    className="text-amber-800 hover:underline"
                  >
                    Download
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
