import type { Invoice } from "./types";

const ACCOUNT_TYPES = ["Residential", "Commercial", "Industrial"];

function gen(): Invoice[] {
  const out: Invoice[] = [];
  for (let i = 1; i <= 24; i++) {
    const year = 2024 + Math.floor((i - 1) / 12);
    const month = ((i - 1) % 12) + 1;
    const iso = `${year}-${String(month).padStart(2, "0")}-${String(10 + (i % 18)).padStart(2, "0")}`;
    out.push({
      id: `VG-STMT-${year}-${String(month).padStart(2, "0")}`,
      issuedISO: iso,
      amountCents: 6000 + (i * 4373) % 80000,
      status: i % 7 === 0 ? "open" : i % 13 === 0 ? "overdue" : "paid",
      account: ACCOUNT_TYPES[i % ACCOUNT_TYPES.length],
      period: `${year}-${String(month).padStart(2, "0")}`,
    });
  }
  return out;
}

export const VOLTAIC_INVOICES: Invoice[] = gen();
