"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function BillsFilterForm({
  defaults,
}: {
  defaults: { from?: string; to?: string; status?: string };
}) {
  const router = useRouter();
  const [from, setFrom] = useState(defaults.from ?? "");
  const [to, setTo] = useState(defaults.to ?? "");
  const [status, setStatus] = useState(defaults.status ?? "");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (from) params.set("from", from);
        if (to) params.set("to", to);
        if (status) params.set("status", status);
        router.push(`/sites/petrovantage/bills?${params.toString()}`);
      }}
      className="grid items-end gap-3 sm:grid-cols-[1fr_1fr_1fr_auto]"
    >
      <label className="block text-sm">
        <span className="mb-1 block font-medium text-zinc-700">From</span>
        <input
          type="date"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="w-full rounded border border-zinc-300 px-3 py-2 text-sm"
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1 block font-medium text-zinc-700">To</span>
        <input
          type="date"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="w-full rounded border border-zinc-300 px-3 py-2 text-sm"
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1 block font-medium text-zinc-700">Status</span>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full rounded border border-zinc-300 bg-white px-3 py-2 text-sm"
        >
          <option value="">Choose…</option>
          <option value="any">Any</option>
          <option value="paid">Paid</option>
          <option value="open">Open</option>
          <option value="overdue">Overdue</option>
        </select>
      </label>
      <button
        type="submit"
        className="h-[38px] rounded bg-amber-500 px-4 text-sm font-semibold text-zinc-900 hover:bg-amber-400"
      >
        Run query
      </button>
    </form>
  );
}
