import Link from "next/link";
import { Crumbs } from "../../../../../_components/crumbs";
import { heliosYears } from "@/lib/invoices/helios";

export default function HeliosArchiveIndex() {
  const years = heliosYears();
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
          { label: "Archive" },
        ]}
      />
      <h1 className="text-2xl font-semibold text-slate-900">
        Statement archive
      </h1>
      <p className="mt-2 text-slate-600">Select a year to drill down.</p>

      <ul className="mt-6 grid gap-3 sm:grid-cols-3">
        {years.map((y) => (
          <li key={y}>
            <Link
              href={`/sites/helios/account/billing/statements/archive/${y}`}
              className="block rounded-lg border border-amber-200 bg-white px-5 py-4 text-center font-semibold text-slate-900 hover:bg-amber-50"
            >
              {y}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
