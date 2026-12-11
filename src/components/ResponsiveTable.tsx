import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { RichText } from './RichText';

interface ResponsiveTableProps {
  title?: string;
  headers: string[];
  rows: string[][];
  sourceRef?: string;
  note?: string;
  searchable?: boolean;
  highlightRowIndexes?: number[];
}

/**
 * Tabla densa responsive:
 * - Desktop (lg+): tabla limpia con cabecera sticky y lectura precisa.
 * - iPad/Móvil (< lg): vista automática en tarjetas filtrables, cero scroll horizontal roto.
 */
export const ResponsiveTable: React.FC<ResponsiveTableProps> = ({
  title,
  headers,
  rows,
  sourceRef,
  note,
  searchable = false,
  highlightRowIndexes = [],
}) => {
  const [query, setQuery] = useState('');

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows.map((r, idx) => ({ r, idx }));
    return rows
      .map((r, idx) => ({ r, idx }))
      .filter(({ r }) => r.some((cell) => cell.toLowerCase().includes(q)));
  }, [rows, query]);

  return (
    <div className="rounded-lg border border-slate-200 bg-white overflow-hidden dark:border-slate-800 dark:bg-[#111827]">
      {(title || sourceRef || searchable) && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="min-w-0">
            {title && (
              <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {title}
              </h4>
            )}
            {sourceRef && (
              <p className="legal-mono text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                {sourceRef}
              </p>
            )}
          </div>
          {searchable && (
            <div className="relative w-full sm:w-56">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Filtrar tabla"
                className="w-full min-h-[38px] rounded-md border border-slate-200 bg-white pl-8 pr-2.5 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
          )}
        </div>
      )}

      {/* Vista Desktop: tabla estándar */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/40">
              {headers.map((h) => (
                <th
                  key={h}
                  scope="col"
                  className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {filteredRows.map(({ r, idx }) => {
              const isHighlighted = highlightRowIndexes.includes(idx);
              return (
                <tr
                  key={idx}
                  className={
                    isHighlighted
                      ? 'bg-amber-50/60 dark:bg-amber-950/20'
                      : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/30'
                  }
                >
                  {r.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-4 py-3 align-top leading-relaxed ${
                        cIdx === 0
                          ? 'font-medium text-slate-900 dark:text-slate-100'
                          : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <RichText text={cell} />
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Vista iPad / Móvil: tarjetas limpias */}
      <div className="lg:hidden divide-y divide-slate-200 dark:divide-slate-800">
        {filteredRows.map(({ r, idx }) => {
          const isHighlighted = highlightRowIndexes.includes(idx);
          return (
            <div
              key={idx}
              className={`p-4 space-y-2 ${
                isHighlighted ? 'bg-amber-50/60 dark:bg-amber-950/20' : ''
              }`}
            >
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                <RichText text={r[0] ?? ''} />
              </div>
              <dl className="space-y-1.5 text-xs">
                {r.slice(1).map((cell, cIdx) => (
                  <div key={cIdx} className="grid grid-cols-1 gap-0.5">
                    <dt className="font-semibold uppercase tracking-wider text-[10px] text-slate-500 dark:text-slate-400">
                      {headers[cIdx + 1] ?? ''}
                    </dt>
                    <dd className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      <RichText text={cell} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          );
        })}
      </div>

      {note && (
        <div className="border-t border-slate-200 bg-slate-50/60 px-4 py-2.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-400">
          <RichText text={note} />
        </div>
      )}
    </div>
  );
};
