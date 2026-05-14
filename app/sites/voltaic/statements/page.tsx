import { VOLTAIC_INVOICES } from "@/lib/invoices/voltaic";
import { formatUSD } from "@/lib/invoices/types";
import { StatementsTable } from "./statements-table";

export default function VoltaicStatements() {
  const rows = VOLTAIC_INVOICES.map((inv) => ({
    statementNumber: inv.id,
    statementDate: inv.issuedISO,
    balance: formatUSD(inv.amountCents),
    accountType: inv.account,
    status: inv.status,
  }));

  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wider text-violet-700">
        Member Center
      </p>
      <h1 className="mt-1 text-2xl font-semibold text-slate-900">Statements</h1>
      <p className="mt-2 text-slate-600">
        Open a statement to view details and download the PDF.
      </p>

      <div className="mt-6">
        <StatementsTable rows={rows} />
      </div>
    </div>
  );
}
