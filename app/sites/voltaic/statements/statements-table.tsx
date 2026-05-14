"use client";

import { useState } from "react";
import { pdfHref } from "@/lib/invoices/types";

type Row = {
  statementNumber: string;
  statementDate: string;
  balance: string;
  accountType: string;
  status: "paid" | "open" | "overdue";
};

const STATUS_CLASS: Record<string, string> = {
  paid: "bg-emerald-100 text-emerald-800",
  open: "bg-amber-100 text-amber-900",
  overdue: "bg-red-100 text-red-800",
};

export function StatementsTable({ rows }: { rows: Row[] }) {
  const [active, setActive] = useState<Row | null>(null);

  return (
    <>
      <div className="overflow-hidden rounded-lg border border-violet-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-violet-50 text-left text-xs uppercase tracking-wider text-violet-900">
            <tr>
              <th className="px-4 py-2">Statement Number</th>
              <th className="px-4 py-2">Statement Date</th>
              <th className="px-4 py-2">Balance</th>
              <th className="px-4 py-2">Account Type</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2 text-right" aria-label="Details" />
            </tr>
          </thead>
          <tbody className="divide-y divide-violet-100">
            {rows.map((r) => (
              <tr key={r.statementNumber}>
                <td className="px-4 py-3 font-mono text-xs text-slate-900">
                  {r.statementNumber}
                </td>
                <td className="px-4 py-3 text-slate-700">{r.statementDate}</td>
                <td className="px-4 py-3 text-slate-900">{r.balance}</td>
                <td className="px-4 py-3 text-slate-700">{r.accountType}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded px-2 py-0.5 text-xs font-medium ${STATUS_CLASS[r.status]}`}
                  >
                    {r.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => setActive(r)}
                    aria-label={`Open statement ${r.statementNumber}`}
                    className="inline-grid h-8 w-8 place-items-center rounded text-violet-700 hover:bg-violet-100"
                  >
                    <span aria-hidden>⋯</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="stmt-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
          onClick={() => setActive(null)}
        >
          <div
            className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="stmt-title" className="text-lg font-semibold text-slate-900">
              Statement {active.statementNumber}
            </h2>
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
              <dt className="text-slate-500">Date</dt>
              <dd className="text-slate-900">{active.statementDate}</dd>
              <dt className="text-slate-500">Balance</dt>
              <dd className="text-slate-900">{active.balance}</dd>
              <dt className="text-slate-500">Account type</dt>
              <dd className="text-slate-900">{active.accountType}</dd>
              <dt className="text-slate-500">Status</dt>
              <dd className="text-slate-900">{active.status}</dd>
            </dl>
            <div className="mt-6 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setActive(null)}
                className="rounded px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
              >
                Close
              </button>
              <a
                href={pdfHref(active.statementNumber)}
                className="rounded bg-violet-700 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-600"
              >
                Download PDF
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
