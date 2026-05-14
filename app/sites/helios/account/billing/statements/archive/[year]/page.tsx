import Link from "next/link";
import { notFound } from "next/navigation";
import { Crumbs } from "../../../../../../_components/crumbs";
import { heliosMonthsForYear, heliosYears } from "@/lib/invoices/helios";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export default async function HeliosArchiveYear({
  params,
}: {
  params: Promise<{ year: string }>;
}) {
  const { year: yearStr } = await params;
  const year = Number(yearStr);
  if (!heliosYears().includes(year)) notFound();
  const months = heliosMonthsForYear(year);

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
          { label: String(year) },
        ]}
      />
      <h1 className="text-2xl font-semibold text-slate-900">{year}</h1>
      <p className="mt-2 text-slate-600">
        Open a month to view its statements.
      </p>

      <ul className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {months.map((m) => (
          <li key={m}>
            <Link
              href={`/sites/helios/account/billing/statements/archive/${year}/${m}`}
              className="block rounded-lg border border-amber-200 bg-white px-4 py-3 text-center text-sm font-medium text-slate-900 hover:bg-amber-50"
            >
              {MONTH_NAMES[m - 1]}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
