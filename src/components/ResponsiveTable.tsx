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
    <div className="exec-card overflow-hidden">
      {(title || sourceRef || searchable) && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 dark:border-[#1F2937] dark:bg-[#0D1117]/70">
          <div className="min-w-0">
            {title && (
              <h4 className="text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                {title}
              </h4>
            )}
            {sourceRef && (
              <p className="legal-mono text-[11px] text-[#64748B] dark:text-[#94A3B8] mt-0.5">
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
                className="w-full min-h-[38px] rounded-md border border-[#E2E8F0] bg-white pl-8 pr-2.5 py-1.5 text-xs text-[#0F172A] dark:border-[#30363D] dark:bg-[#161B22] dark:text-[#F1F5F9]"
              />
            </div>
          )}
        </div>
      )}

      {/* Vista Desktop: tabla estándar */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]/80 dark:border-[#1F2937] dark:bg-[#0D1117]/50">
              {headers.map((h) => (
                <th
                  key={h}
                  scope="col"
                  className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-[#1F2937]">
            {filteredRows.map(({ r, idx }) => {
              const isHighlighted = highlightRowIndexes.includes(idx);
              return (
                <tr
                  key={idx}
                  className={
                    isHighlighted
                      ? 'bg-amber-50/70 dark:bg-amber-950/20'
                      : 'hover:bg-slate-50/70 dark:hover:bg-[#1F2937]/40'
                  }
                >
                  {r.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-4 py-3 align-top leading-relaxed ${
                        cIdx === 0
                          ? 'font-medium text-[#0F172A] dark:text-[#F1F5F9]'
                          : 'text-[#334155] dark:text-[#CBD5E1]'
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
      <div className="lg:hidden divide-y divide-[#E2E8F0] dark:divide-[#1F2937]">
        {filteredRows.map(({ r, idx }) => {
          const isHighlighted = highlightRowIndexes.includes(idx);
          return (
            <div
              key={idx}
              className={`p-4 space-y-2 ${
                isHighlighted ? 'bg-amber-50/70 dark:bg-amber-950/20' : ''
              }`}
            >
              <div className="text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                <RichText text={r[0] ?? ''} />
              </div>
              <dl className="space-y-1.5 text-xs">
                {r.slice(1).map((cell, cIdx) => (
                  <div key={cIdx} className="grid grid-cols-1 gap-0.5">
                    <dt className="font-semibold uppercase tracking-wider text-[10px] text-[#64748B] dark:text-[#94A3B8]">
                      {headers[cIdx + 1] ?? ''}
                    </dt>
                    <dd className="text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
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
        <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-xs text-[#475569] dark:border-[#1F2937] dark:bg-[#0D1117]/50 dark:text-[#94A3B8]">
          <RichText text={note} />
        </div>
      )}
    </div>
  );
};
