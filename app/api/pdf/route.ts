import type { NextRequest } from "next/server";

function buildBlankPdf(): ArrayBuffer {
  const objs = [
    "<</Type/Catalog/Pages 2 0 R>>",
    "<</Type/Pages/Kids[3 0 R]/Count 1>>",
    "<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]/Resources<<>>>>",
  ];
  let body = "%PDF-1.4\n";
  const offsets: number[] = [];
  objs.forEach((obj, i) => {
    offsets.push(body.length);
    body += `${i + 1} 0 obj${obj}endobj\n`;
  });
  const xrefStart = body.length;
  body += "xref\n";
  body += `0 ${objs.length + 1}\n`;
  body += "0000000000 65535 f \n";
  for (const off of offsets) {
    body += off.toString().padStart(10, "0") + " 00000 n \n";
  }
  body += `trailer<</Size ${objs.length + 1}/Root 1 0 R>>\nstartxref\n${xrefStart}\n%%EOF`;
  const encoded = new TextEncoder().encode(body);
  const out = new ArrayBuffer(encoded.byteLength);
  new Uint8Array(out).set(encoded);
  return out;
}

const PDF_BYTES = buildBlankPdf();

function safeFilename(raw: string): string {
  const cleaned = raw.replace(/[^A-Za-z0-9._-]/g, "_").slice(0, 80);
  const withExt = cleaned.toLowerCase().endsWith(".pdf")
    ? cleaned
    : `${cleaned}.pdf`;
  return withExt || "invoice.pdf";
}

export async function GET(request: NextRequest) {
  const name = request.nextUrl.searchParams.get("name") ?? "invoice";
  const filename = safeFilename(name);

  return new Response(PDF_BYTES, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Content-Length": String(PDF_BYTES.byteLength),
      "Cache-Control": "no-store",
    },
  });
}
