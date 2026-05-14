export type InvoiceStatus = "paid" | "open" | "overdue";

export type Invoice = {
  id: string;
  issuedISO: string;
  amountCents: number;
  status: InvoiceStatus;
  account: string;
  period: string;
};

export function isoToDate(iso: string): Date {
  return new Date(iso + "T00:00:00Z");
}

export function formatUSD(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

export function formatEUR(cents: number, locale = "de-DE"): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}

export function formatGBP(cents: number, locale = "en-GB"): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "GBP",
  }).format(cents / 100);
}

export function pdfHref(name: string): string {
  return `/api/pdf?name=${encodeURIComponent(name)}`;
}
