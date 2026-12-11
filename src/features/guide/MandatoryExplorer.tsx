import React, { useMemo, useState } from 'react';
import { Filter, Search } from 'lucide-react';
import type {
  InsuredUnit,
  MandatoryGroup,
  MandatoryInsurance,
} from '../../types/study';
import { getCourseTheme } from '../../utils/courseTheme';
import { RichText } from '../../components/RichText';
import { SourceBadge } from '../../components/SourceBadge';

interface MandatoryExplorerProps {
  items: MandatoryInsurance[];
  highlightedId?: string;
}

const GROUPS: { value: MandatoryGroup | 'ALL'; label: string }[] = [
  { value: 'ALL', label: 'Todos (29)' },
  { value: 'A', label: 'Grupo A · Laborales' },
  { value: 'B.1', label: 'B.1 · Servicio, comercio o manuf.' },
  { value: 'B.2', label: 'B.2 · Transporte' },
  { value: 'B.3', label: 'B.3 · Otros sectores' },
  { value: 'C', label: 'Grupo C · Varios' },
];

const UNITS: { value: InsuredUnit | 'ALL'; label: string }[] = [
  { value: 'ALL', label: 'Todas las unidades' },
  { value: 'UIT', label: 'UIT' },
  { value: 'USD', label: 'USD' },
  { value: 'DEG', label: 'DEG' },
  { value: 'Sueldos/Subvenciones', label: 'Sueldos/Subvenciones' },
];

export const MandatoryExplorer: React.FC<MandatoryExplorerProps> = ({
  items,
  highlightedId,
}) => {
  const [group, setGroup] = useState<MandatoryGroup | 'ALL'>('ALL');
  const [unit, setUnit] = useState<InsuredUnit | 'ALL'>('ALL');
  const [query, setQuery] = useState('');
  const c4Theme = getCourseTheme('c4');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (group !== 'ALL' && item.group !== group) return false;
      if (unit !== 'ALL' && !item.units.includes(unit)) return false;
      if (!q) return true;
      return (
        item.code.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.legalBasis.toLowerCase().includes(q) ||
        item.insuredSum.toLowerCase().includes(q) ||
        item.objectAndCoverage.toLowerCase().includes(q)
      );
    });
  }, [items, group, unit, query]);

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#1F2937] dark:bg-[#0D1117]/70 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Filter className={`h-4 w-4 ${c4Theme.accentText}`} />
            <h4 className="text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
              Explorador de los 29 Seguros Obligatorios en el Perú
            </h4>
          </div>
          <span className="legal-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
            Mostrando {filtered.length} de {items.length}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Buscar por nombre, número o norma legal"
              className="w-full min-h-[42px] rounded-lg border border-[#E2E8F0] bg-white pl-9 pr-3 py-2 text-sm text-[#0F172A] dark:border-[#30363D] dark:bg-[#161B22] dark:text-[#F1F5F9]"
            />
          </div>

          <select
            value={unit}
            onChange={(e) => setUnit(e.target.value as InsuredUnit | 'ALL')}
            aria-label="Filtrar por unidad monetaria o suma"
            className="min-h-[42px] rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-[#0F172A] dark:border-[#30363D] dark:bg-[#161B22] dark:text-[#F1F5F9]"
          >
            {UNITS.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {GROUPS.map((g) => (
            <button
              key={g.value}
              type="button"
              onClick={() => setGroup(g.value)}
              className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs transition-colors ${
                group === g.value
                  ? c4Theme.filterActive
                  : 'border-[#E2E8F0] bg-white font-medium text-[#334155] hover:bg-slate-50 dark:border-[#30363D] dark:bg-[#161B22] dark:text-[#CBD5E1] dark:hover:bg-[#1F2937]'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="exec-card p-8 text-center text-sm text-[#64748B] dark:text-[#94A3B8]">
          Ningún seguro obligatorio coincide con los filtros actuales.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {filtered.map((ins) => {
            const isHighlighted = highlightedId === ins.id;
            return (
              <article
                key={ins.id}
                id={ins.id}
                className={`rounded-xl border bg-white p-4 sm:p-5 dark:bg-[#161B22] overflow-hidden min-w-0 ${
                  isHighlighted
                    ? c4Theme.highlightRing
                    : 'border-[#E2E8F0] dark:border-[#1F2937]'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2 min-w-0">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`legal-mono rounded px-2 py-0.5 text-xs font-bold ${c4Theme.pill}`}
                      >
                        {ins.code}
                      </span>
                      <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-[#475569] dark:bg-[#1F2937] dark:text-[#CBD5E1]">
                        {ins.groupLabel}
                      </span>
                      {ins.units.map((u) => (
                        <span
                          key={u}
                          className="legal-mono rounded border border-[#E2E8F0] px-1.5 py-0.5 text-[10px] font-medium text-[#475569] dark:border-[#30363D] dark:text-[#CBD5E1]"
                        >
                          {u}
                        </span>
                      ))}
                    </div>
                    <h5 className="text-base font-semibold text-[#0F172A] dark:text-[#F1F5F9] break-words">
                      {ins.name}
                    </h5>
                  </div>
                  <span className="legal-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                    {ins.sourceRef}
                  </span>
                </div>

                <dl className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5 text-xs sm:text-sm">
                  <div className="min-w-0">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                      Base Legal
                    </dt>
                    <dd className="mt-0.5 text-[#1E293B] dark:text-[#E2E8F0] leading-relaxed break-words">
                      <RichText text={ins.legalBasis} />
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                      Suma Asegurada / Límite
                    </dt>
                    <dd className="mt-0.5 text-[#0F172A] dark:text-[#F1F5F9] font-medium leading-relaxed break-words">
                      <RichText text={ins.insuredSum} />
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                      Objeto y Coberturas
                    </dt>
                    <dd className="mt-0.5 text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                      <RichText text={ins.objectAndCoverage} />
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                      Obligados / Beneficiarios
                    </dt>
                    <dd className="mt-0.5 text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                      <span className="font-medium text-[#0F172A] dark:text-[#F1F5F9]">
                        Obligados:{' '}
                      </span>
                      <RichText text={ins.obligatedParty} />
                      <br />
                      <span className="font-medium text-[#0F172A] dark:text-[#F1F5F9]">
                        Beneficiarios:{' '}
                      </span>
                      <RichText text={ins.beneficiaries} />
                    </dd>
                  </div>
                  {ins.supervision && (
                    <div className="md:col-span-2">
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                        Supervisión / Vigencia
                      </dt>
                      <dd className="mt-0.5 text-[#334155] dark:text-[#CBD5E1]">
                        <RichText text={ins.supervision} />
                      </dd>
                    </div>
                  )}
                </dl>

                {(ins.sourceNote || ins.missingInSource.length > 0) && (
                  <div className="mt-3 pt-3 border-t border-[#E2E8F0] dark:border-[#1F2937] flex flex-wrap gap-2">
                    {ins.sourceNote && (
                      <SourceBadge
                        compact
                        badge={{
                          kind: 'source-note',
                          label: 'Nota de fuente',
                          detail: ins.sourceNote,
                        }}
                      />
                    )}
                    {ins.missingInSource.length > 0 && (
                      <SourceBadge
                        compact
                        badge={{
                          kind: 'not-in-source',
                          label: 'Fuente base no detalla',
                          detail: ins.missingInSource.join(', '),
                        }}
                      />
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
