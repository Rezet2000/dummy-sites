import Link from "next/link";
import { Crumbs } from "../../../../_components/crumbs";

export default function HeliosStatements() {
  return (
    <div>
      <Crumbs
        items={[
          { label: "Home", href: "/sites/helios" },
          { label: "Account", href: "/sites/helios/account" },
          { label: "Billing", href: "/sites/helios/account/billing" },
          { label: "Statements" },
        ]}
      />
      <h1 className="text-2xl font-semibold text-slate-900">Statements</h1>
      <p className="mt-2 text-slate-600">
        Recent statements appear on the current bill page. Older statements
        live in the archive.
      </p>

      <ul className="mt-6 divide-y divide-amber-100 rounded-lg border border-amber-200 bg-white">
        <li className="px-5 py-4 opacity-60">
          <div className="font-medium text-slate-900">Current statement</div>
          <div className="text-sm text-slate-600">
            Not yet generated for this cycle.
          </div>
        </li>
        <li>
          <Link
            href="/sites/helios/account/billing/statements/archive"
            className="block px-5 py-4 hover:bg-amber-50"
          >
            <div className="font-medium text-slate-900">Archive</div>
            <div className="text-sm text-slate-600">
              Statements grouped by year and month
            </div>
          </Link>
        </li>
      </ul>
    </div>
  );
}
