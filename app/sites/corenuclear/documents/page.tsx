import {
  CORENUCLEAR_INVOICES,
  corenuclearYears,
  formatCorenuclearDate,
} from "@/lib/invoices/corenuclear";
import { formatEUR } from "@/lib/invoices/types";
import { DocumentsExplorer } from "./documents-explorer";

export default function CorenuclearDocuments() {
  const years = corenuclearYears();
  const currentYear = years[0];
  const archiveYears = years.slice(1);

  const all = CORENUCLEAR_INVOICES.map((inv) => ({
    folio: inv.id,
    fecha: formatCorenuclearDate(inv.issuedISO),
    importe: formatEUR(inv.amountCents),
    estado: inv.status,
    period: inv.period,
  }));

  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wider text-emerald-700">
        Operator Console
      </p>
      <h1 className="mt-1 text-2xl font-semibold text-slate-900">
        Centro de documentos
      </h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Seleccione una pestaña, despliegue un trimestre y use el menú de
        acciones para descargar el PDF.
      </p>

      <div className="mt-6">
        <DocumentsExplorer
          rows={all}
          currentYear={currentYear}
          archiveYears={archiveYears}
        />
      </div>
    </div>
  );
}
