import { InvoiceFeed } from "./invoice-feed";

export default function NorthwindInvoices() {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wider text-teal-700">
        Documents
      </p>
      <h1 className="mt-1 text-2xl font-semibold text-slate-900">Invoices</h1>
      <p className="mt-2 text-slate-600">
        Newest invoices appear as you scroll.
      </p>
      <div className="mt-6">
        <InvoiceFeed />
      </div>
    </div>
  );
}
