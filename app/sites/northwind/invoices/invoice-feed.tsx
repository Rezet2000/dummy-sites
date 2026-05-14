"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { formatGBP, pdfHref } from "@/lib/invoices/types";

type Item = {
  documentId: string;
  issueDate: string;
  totalCents: number;
  status: "paid" | "open" | "overdue";
  period: string;
};

const STATUS_CLASS: Record<string, string> = {
  paid: "bg-emerald-100 text-emerald-800",
  open: "bg-amber-100 text-amber-900",
  overdue: "bg-red-100 text-red-800",
};

export function InvoiceFeed() {
  const [items, setItems] = useState<Item[]>([]);
  const [cursor, setCursor] = useState<number | null>(0);
  const [loading, setLoading] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const loadMore = useCallback(async () => {
    if (cursor === null || loading) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/invoices/northwind?cursor=${cursor}`);
      const data = (await res.json()) as {
        items: Item[];
        nextCursor: number | null;
      };
      setItems((prev) => [...prev, ...data.items]);
      setCursor(data.nextCursor);
    } finally {
      setLoading(false);
    }
  }, [cursor, loading]);

  useEffect(() => {
    if (!sentinelRef.current) return;
    const el = sentinelRef.current;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) loadMore();
      },
      { rootMargin: "120px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [loadMore]);

  return (
    <div>
      <div className="overflow-hidden rounded-lg border border-teal-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-teal-50 text-left text-xs uppercase tracking-wider text-teal-900">
            <tr>
              <th className="px-4 py-2">Document ID</th>
              <th className="px-4 py-2">Issue Date</th>
              <th className="px-4 py-2">Total</th>
              <th className="px-4 py-2">Period</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2 text-right">File</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-teal-100">
            {items.length === 0 && !loading && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                  Loading…
                </td>
              </tr>
            )}
            {items.map((it) => (
              <tr key={it.documentId}>
                <td className="px-4 py-3 font-mono text-xs text-slate-900">
                  {it.documentId}
                </td>
                <td className="px-4 py-3 text-slate-700">{it.issueDate}</td>
                <td className="px-4 py-3 text-slate-900">
                  {formatGBP(it.totalCents)}
                </td>
                <td className="px-4 py-3 text-slate-700">{it.period}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded px-2 py-0.5 text-xs font-medium ${STATUS_CLASS[it.status]}`}
                  >
                    {it.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <a
                    href={pdfHref(it.documentId)}
                    className="text-teal-700 hover:underline"
                  >
                    Download
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div
        ref={sentinelRef}
        className="mt-4 flex h-12 items-center justify-center text-sm text-slate-500"
      >
        {cursor === null
          ? `End of list (${items.length} invoices)`
          : loading
            ? "Loading more…"
            : "Scroll to load more"}
      </div>
    </div>
  );
}
