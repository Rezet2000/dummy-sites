import type { Invoice } from "./types";

function gen(): Invoice[] {
  const out: Invoice[] = [];
  const periods = [
    "Q1 2024", "Q2 2024", "Q3 2024", "Q4 2024",
    "Q1 2025", "Q2 2025", "Q3 2025", "Q4 2025",
    "Q1 2026", "Q2 2026",
  ];
  let i = 0;
  for (const p of periods) {
    for (let k = 1; k <= 3; k++) {
      const year = Number(p.slice(-4));
      const qi = ["Q1", "Q2", "Q3", "Q4"].indexOf(p.slice(0, 2));
      const month = qi * 3 + k;
      const day = 5 + k * 4;
      const iso = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      i += 1;
      const cents = 80000 + (i * 1735) % 250000;
      out.push({
        id: `NW-${year}-${String(i).padStart(5, "0")}`,
        issuedISO: iso,
        amountCents: cents,
        status: i % 9 === 0 ? "overdue" : i % 5 === 0 ? "open" : "paid",
        account: "NW-OFFSHORE-04",
        period: p,
      });
    }
  }
  return out;
}

export const NORTHWIND_INVOICES: Invoice[] = gen();

export function pageOf(cursor: number, size: number) {
  const slice = NORTHWIND_INVOICES.slice(cursor, cursor + size);
  const nextCursor =
    cursor + size < NORTHWIND_INVOICES.length ? cursor + size : null;
  return { items: slice, nextCursor, total: NORTHWIND_INVOICES.length };
}

export function formatNorthwindDate(iso: string): string {
  const d = new Date(iso);
  const dd = String(d.getUTCDate()).padStart(2, "0");
  const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
  const yyyy = d.getUTCFullYear();
  return `${dd}-${mm}-${yyyy}`;
}
