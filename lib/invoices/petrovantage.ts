import type { Invoice } from "./types";

function gen(): Invoice[] {
  const accounts = ["UPSTREAM-AK-12", "MIDSTREAM-TX-04", "DOWNSTREAM-LA-09"];
  const out: Invoice[] = [];
  let i = 0;
  for (let year = 2024; year <= 2026; year++) {
    for (let month = 1; month <= 12; month++) {
      if (year === 2026 && month > 5) break;
      i += 1;
      const acct = accounts[i % accounts.length];
      const day = 5 + (i % 20);
      const iso = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      out.push({
        id: `PV-${year}${String(month).padStart(2, "0")}-${String(1000 + i).padStart(5, "0")}`,
        issuedISO: iso,
        amountCents: 250000 + ((i * 9173) % 1500000),
        status: i % 11 === 0 ? "overdue" : i % 4 === 0 ? "open" : "paid",
        account: acct,
        period: `${year}-${String(month).padStart(2, "0")}`,
      });
    }
  }
  return out;
}

export const PETROVANTAGE_INVOICES: Invoice[] = gen();

export function petrovantageAccounts(): string[] {
  return [...new Set(PETROVANTAGE_INVOICES.map((i) => i.account))];
}

export function filterPetrovantage(opts: {
  from?: string;
  to?: string;
  status?: string;
}) {
  return PETROVANTAGE_INVOICES.filter((inv) => {
    if (opts.from && inv.issuedISO < opts.from) return false;
    if (opts.to && inv.issuedISO > opts.to) return false;
    if (opts.status && opts.status !== "any" && inv.status !== opts.status)
      return false;
    return true;
  });
}
