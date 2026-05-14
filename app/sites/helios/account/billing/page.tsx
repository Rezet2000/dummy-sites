import Link from "next/link";
import { Crumbs } from "../../../_components/crumbs";

export default function HeliosBilling() {
  return (
    <div>
      <Crumbs
        items={[
          { label: "Home", href: "/sites/helios" },
          { label: "Account", href: "/sites/helios/account" },
          { label: "Billing" },
        ]}
      />
      <h1 className="text-2xl font-semibold text-slate-900">Billing</h1>
      <p className="mt-2 text-slate-600">
        Manage payment methods, autopay, and statement archive.
      </p>

      <ul className="mt-6 divide-y divide-amber-100 rounded-lg border border-amber-200 bg-white">
        <li>
          <Link
            href="/sites/helios/account/billing/methods"
            className="block px-5 py-4 hover:bg-amber-50"
          >
            <div className="font-medium text-slate-900">Payment methods</div>
            <div className="text-sm text-slate-600">
              Cards, bank accounts, autopay
            </div>
          </Link>
        </li>
        <li>
          <Link
            href="/sites/helios/account/billing/statements"
            className="block px-5 py-4 hover:bg-amber-50"
          >
            <div className="font-medium text-slate-900">Statements</div>
            <div className="text-sm text-slate-600">
              View and download past statements
            </div>
          </Link>
        </li>
      </ul>
    </div>
  );
}
