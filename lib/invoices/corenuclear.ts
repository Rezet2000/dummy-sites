import type { Invoice } from "./types";

function gen(): Invoice[] {
  const out: Invoice[] = [];
  let i = 0;
  for (let year = 2023; year <= 2026; year++) {
    for (let q = 1; q <= 4; q++) {
      for (let k = 0; k < 3; k++) {
        i += 1;
        const month = (q - 1) * 3 + k + 1;
        if (year === 2026 && month > 5) continue;
        const day = 8 + (i % 18);
        const iso = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
        out.push({
          id: `CN-${year}-Q${q}-${String(i).padStart(4, "0")}`,
          issuedISO: iso,
          amountCents: 1200000 + ((i * 9437) % 5800000),
          status: i % 8 === 0 ? "open" : i % 17 === 0 ? "overdue" : "paid",
          account: "CN-PLANT-3",
          period: `${year}-Q${q}`,
        });
      }
    }
  }
  return out;
}

export const CORENUCLEAR_INVOICES: Invoice[] = gen();

export function corenuclearYears(): number[] {
  const ys = new Set<number>();
  for (const i of CORENUCLEAR_INVOICES) ys.add(Number(i.period.slice(0, 4)));
  return [...ys].sort((a, b) => b - a);
}

export function corenuclearQuarters(year: number): number[] {
  const qs = new Set<number>();
  for (const i of CORENUCLEAR_INVOICES) {
    const y = Number(i.period.slice(0, 4));
    if (y === year) qs.add(Number(i.period.slice(-1)));
  }
  return [...qs].sort((a, b) => a - b);
}

export function corenuclearInvoicesIn(year: number, q: number): Invoice[] {
  return CORENUCLEAR_INVOICES.filter(
    (i) => i.period === `${year}-Q${q}`,
  );
}

export function formatCorenuclearDate(iso: string): string {
  const d = new Date(iso);
  const dd = String(d.getUTCDate()).padStart(2, "0");
  const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
  const yyyy = d.getUTCFullYear();
  return `${dd}/${mm}/${yyyy}`;
}
