import Link from "next/link";
import { Crumbs } from "../../_components/crumbs";

export default function HeliosAccount() {
  return (
    <div>
      <Crumbs
        items={[
          { label: "Home", href: "/sites/helios" },
          { label: "Account" },
        ]}
      />
      <h1 className="text-2xl font-semibold text-slate-900">Account</h1>
      <p className="mt-2 text-slate-600">Choose a section to manage.</p>

      <ul className="mt-6 divide-y divide-amber-100 rounded-lg border border-amber-200 bg-white">
        <li>
          <Link
            href="/sites/helios/account/profile"
            className="block px-5 py-4 hover:bg-amber-50"
          >
            <div className="font-medium text-slate-900">Profile</div>
            <div className="text-sm text-slate-600">Name and contact info</div>
          </Link>
        </li>
        <li>
          <Link
            href="/sites/helios/account/billing"
            className="block px-5 py-4 hover:bg-amber-50"
          >
            <div className="font-medium text-slate-900">Billing</div>
            <div className="text-sm text-slate-600">
              Payment methods and statements
            </div>
          </Link>
        </li>
        <li>
          <Link
            href="/sites/helios/account/preferences"
            className="block px-5 py-4 hover:bg-amber-50"
          >
            <div className="font-medium text-slate-900">Preferences</div>
            <div className="text-sm text-slate-600">
              Notifications and language
            </div>
          </Link>
        </li>
      </ul>
    </div>
  );
}
