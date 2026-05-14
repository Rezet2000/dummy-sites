"use client";

import { useEffect, useRef, useState } from "react";
import { pdfHref } from "@/lib/invoices/types";

type Row = {
  folio: string;
  fecha: string;
  importe: string;
  estado: "paid" | "open" | "overdue";
  period: string;
};

const ESTADO_LABEL: Record<string, string> = {
  paid: "Pagada",
  open: "Pendiente",
  overdue: "Vencida",
};

const ESTADO_CLASS: Record<string, string> = {
  paid: "bg-emerald-100 text-emerald-800",
  open: "bg-amber-100 text-amber-900",
  overdue: "bg-red-100 text-red-800",
};

export function DocumentsExplorer({
  rows,
  currentYear,
  archiveYears,
}: {
  rows: Row[];
  currentYear: number;
  archiveYears: number[];
}) {
  const [tab, setTab] = useState<"current" | "archive">("current");
  const visibleYears = tab === "current" ? [currentYear] : archiveYears;

  return (
    <div>
      <div role="tablist" className="mb-4 flex gap-2 border-b border-emerald-200">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "current"}
          onClick={() => setTab("current")}
          className={`px-4 py-2 text-sm font-medium ${
            tab === "current"
              ? "border-b-2 border-emerald-700 text-emerald-900"
              : "text-slate-500 hover:text-slate-700"
          }`}
        >
          Ejercicio actual
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "archive"}
          onClick={() => setTab("archive")}
          className={`px-4 py-2 text-sm font-medium ${
            tab === "archive"
              ? "border-b-2 border-emerald-700 text-emerald-900"
              : "text-slate-500 hover:text-slate-700"
          }`}
        >
          Archivo
        </button>
      </div>

      <div className="space-y-6">
        {visibleYears.map((year) => (
          <YearBlock key={year} year={year} rows={rows} />
        ))}
      </div>
    </div>
  );
}

function YearBlock({ year, rows }: { year: number; rows: Row[] }) {
  const quarters = [1, 2, 3, 4].filter((q) =>
    rows.some((r) => r.period === `${year}-Q${q}`),
  );

  return (
    <section>
      <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider text-emerald-800">
        {year}
      </h2>
      <div className="overflow-hidden rounded-lg border border-emerald-200 bg-white">
        {quarters.map((q) => (
          <QuarterAccordion
            key={q}
            year={year}
            quarter={q}
            rows={rows.filter((r) => r.period === `${year}-Q${q}`)}
          />
        ))}
      </div>
    </section>
  );
}

function QuarterAccordion({
  year,
  quarter,
  rows,
}: {
  year: number;
  quarter: number;
  rows: Row[];
}) {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(false);

  function toggle() {
    if (open) {
      setOpen(false);
      return;
    }
    if (loaded) {
      setOpen(true);
      return;
    }
    setLoading(true);
    setOpen(true);
    setTimeout(() => {
      setLoaded(true);
      setLoading(false);
    }, 400);
  }

  return (
    <div className="border-b border-emerald-100 last:border-b-0">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-5 py-3 text-left hover:bg-emerald-50"
      >
        <span className="font-medium text-slate-900">
          Trimestre Q{quarter} · {year}
        </span>
        <span className="text-xs text-slate-500">
          {rows.length} factura{rows.length === 1 ? "" : "s"} ·{" "}
          <span aria-hidden>{open ? "▾" : "▸"}</span>
        </span>
      </button>

      {open && (
        <div className="border-t border-emerald-100 px-5 py-3">
          {loading && (
            <div className="py-6 text-center text-sm text-slate-500">
              Cargando facturas…
            </div>
          )}
          {loaded && (
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase tracking-wider text-emerald-900">
                <tr>
                  <th className="px-2 py-2">Folio</th>
                  <th className="px-2 py-2">Fecha</th>
                  <th className="px-2 py-2">Importe</th>
                  <th className="px-2 py-2">Estado</th>
                  <th className="px-2 py-2 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-emerald-50">
                {rows.map((r) => (
                  <RowWithActions key={r.folio} row={r} />
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}

function RowWithActions({ row }: { row: Row }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    function onDocClick(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      )
        setOpen(false);
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [open]);

  return (
    <tr>
      <td className="px-2 py-2 font-mono text-xs text-slate-900">{row.folio}</td>
      <td className="px-2 py-2 text-slate-700">{row.fecha}</td>
      <td className="px-2 py-2 text-slate-900">{row.importe}</td>
      <td className="px-2 py-2">
        <span
          className={`rounded px-2 py-0.5 text-xs font-medium ${ESTADO_CLASS[row.estado]}`}
        >
          {ESTADO_LABEL[row.estado]}
        </span>
      </td>
      <td className="px-2 py-2 text-right">
        <div ref={containerRef} className="relative inline-block">
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-haspopup="menu"
            aria-expanded={open}
            className="rounded border border-emerald-300 px-2 py-1 text-xs font-medium text-emerald-900 hover:bg-emerald-50"
          >
            Acciones ▾
          </button>
          {open && (
            <div
              role="menu"
              className="absolute right-0 z-10 mt-1 w-44 overflow-hidden rounded border border-emerald-200 bg-white shadow-lg"
            >
              <a
                role="menuitem"
                href={pdfHref(row.folio)}
                className="block px-3 py-2 text-left text-sm text-slate-700 hover:bg-emerald-50"
              >
                Obtener PDF
              </a>
            </div>
          )}
        </div>
      </td>
    </tr>
  );
}
