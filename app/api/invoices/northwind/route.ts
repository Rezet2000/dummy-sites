import type { NextRequest } from "next/server";
import { pageOf } from "@/lib/invoices/northwind";
import { formatNorthwindDate } from "@/lib/invoices/northwind";

const PAGE_SIZE = 5;

export async function GET(request: NextRequest) {
  const cursor = Number(request.nextUrl.searchParams.get("cursor") ?? 0);

  // Simulate a slow network so the loading spinner has visible time.
  await new Promise((r) => setTimeout(r, 350));

  const { items, nextCursor, total } = pageOf(
    Number.isFinite(cursor) ? cursor : 0,
    PAGE_SIZE,
  );

  const enriched = items.map((inv) => ({
    documentId: inv.id,
    issueDate: formatNorthwindDate(inv.issuedISO),
    totalCents: inv.amountCents,
    status: inv.status,
    period: inv.period,
  }));

  return Response.json({ items: enriched, nextCursor, total });
}
