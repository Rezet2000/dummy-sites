import Link from "next/link";

export default function CorenuclearHome() {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wider text-emerald-700">
        Operator Console
      </p>
      <h1 className="mt-1 text-2xl font-semibold text-slate-900">
        CoreNuclear — bienvenido
      </h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Las facturas se encuentran en el <strong>Centro de documentos</strong>{" "}
        organizadas por ejercicio y trimestre.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Link
          href="/sites/corenuclear/documents"
          className="rounded-lg border border-emerald-200 bg-white p-5 shadow-sm hover:shadow-md"
        >
          <h2 className="font-semibold text-slate-900">Centro de documentos</h2>
          <p className="mt-1 text-sm text-slate-600">
            Facturas (Folio · Fecha · Importe)
          </p>
        </Link>
        <div className="rounded-lg border border-emerald-200 bg-white p-5 opacity-60">
          <h2 className="font-semibold text-slate-900">Operaciones</h2>
          <p className="mt-1 text-sm text-slate-600">Carga base diaria</p>
        </div>
        <div className="rounded-lg border border-emerald-200 bg-white p-5 opacity-60">
          <h2 className="font-semibold text-slate-900">Seguridad</h2>
          <p className="mt-1 text-sm text-slate-600">Reportes regulatorios</p>
        </div>
      </div>
    </div>
  );
}
