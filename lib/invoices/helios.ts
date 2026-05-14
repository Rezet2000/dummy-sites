import type { Invoice } from "./types";

export const HELIOS_INVOICES: Invoice[] = [
  { id: "HEL-2024-01-0001", issuedISO: "2024-01-18", amountCents: 14250, status: "paid",    account: "Residential-7782", period: "Jan 2024" },
  { id: "HEL-2024-02-0001", issuedISO: "2024-02-17", amountCents: 11680, status: "paid",    account: "Residential-7782", period: "Feb 2024" },
  { id: "HEL-2024-03-0001", issuedISO: "2024-03-19", amountCents: 9930,  status: "paid",    account: "Residential-7782", period: "Mar 2024" },
  { id: "HEL-2024-06-0001", issuedISO: "2024-06-15", amountCents: 17820, status: "paid",    account: "Residential-7782", period: "Jun 2024" },
  { id: "HEL-2024-07-0001", issuedISO: "2024-07-18", amountCents: 19340, status: "paid",    account: "Residential-7782", period: "Jul 2024" },
  { id: "HEL-2024-08-0001", issuedISO: "2024-08-16", amountCents: 21105, status: "paid",    account: "Residential-7782", period: "Aug 2024" },
  { id: "HEL-2024-11-0001", issuedISO: "2024-11-14", amountCents: 12640, status: "paid",    account: "Residential-7782", period: "Nov 2024" },
  { id: "HEL-2024-12-0001", issuedISO: "2024-12-13", amountCents: 13880, status: "paid",    account: "Residential-7782", period: "Dec 2024" },
  { id: "HEL-2025-01-0001", issuedISO: "2025-01-17", amountCents: 14990, status: "paid",    account: "Residential-7782", period: "Jan 2025" },
  { id: "HEL-2025-02-0001", issuedISO: "2025-02-18", amountCents: 12450, status: "paid",    account: "Residential-7782", period: "Feb 2025" },
  { id: "HEL-2025-03-0001", issuedISO: "2025-03-19", amountCents: 10120, status: "paid",    account: "Residential-7782", period: "Mar 2025" },
  { id: "HEL-2025-04-0001", issuedISO: "2025-04-15", amountCents: 9230,  status: "paid",    account: "Residential-7782", period: "Apr 2025" },
  { id: "HEL-2026-01-0001", issuedISO: "2026-01-15", amountCents: 16720, status: "paid",    account: "Residential-7782", period: "Jan 2026" },
  { id: "HEL-2026-02-0001", issuedISO: "2026-02-17", amountCents: 15080, status: "paid",    account: "Residential-7782", period: "Feb 2026" },
  { id: "HEL-2026-03-0001", issuedISO: "2026-03-18", amountCents: 12110, status: "open",    account: "Residential-7782", period: "Mar 2026" },
  { id: "HEL-2026-04-0001", issuedISO: "2026-04-15", amountCents: 11470, status: "overdue", account: "Residential-7782", period: "Apr 2026" },
];

export function heliosYears(): number[] {
  const ys = new Set<number>();
  for (const inv of HELIOS_INVOICES) ys.add(new Date(inv.issuedISO).getUTCFullYear());
  return [...ys].sort((a, b) => b - a);
}

export function heliosMonthsForYear(year: number): number[] {
  const ms = new Set<number>();
  for (const inv of HELIOS_INVOICES) {
    const d = new Date(inv.issuedISO);
    if (d.getUTCFullYear() === year) ms.add(d.getUTCMonth() + 1);
  }
  return [...ms].sort((a, b) => a - b);
}

export function heliosInvoicesIn(year: number, month: number): Invoice[] {
  return HELIOS_INVOICES.filter((inv) => {
    const d = new Date(inv.issuedISO);
    return d.getUTCFullYear() === year && d.getUTCMonth() + 1 === month;
  });
}

export function formatHeliosDate(iso: string): string {
  const d = new Date(iso);
  const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(d.getUTCDate()).padStart(2, "0");
  const yyyy = d.getUTCFullYear();
  return `${mm}/${dd}/${yyyy}`;
}
