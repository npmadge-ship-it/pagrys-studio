import React, { useEffect, useMemo, useState } from 'react';
import { Calculator, GitCompare, Search, Table2 } from 'lucide-react';
import type {
  CourseData,
  CourseRegistryEntry,
  DayCategory,
  InterCourseContrast,
} from '../../types/study';
import { getCourseTheme } from '../../utils/courseTheme';
import { RichText } from '../../components/RichText';
import { SourceBadge } from '../../components/SourceBadge';
import {
  BrokerRcCalculator,
  EpsLatencyCalculator,
  Uit2026Calculator,
  VidaLeyCalculator,
} from '../calculators/MiniCalculators';

interface RadarViewProps {
  registry: CourseRegistryEntry[];
  courses: CourseData[];
  contrasts: InterCourseContrast[];
  initialTab?: 'matrix' | 'contrasts';
  initialCourseScope?: string;
  highlightedItemId?: string;
}

const DAY_FILTERS: { value: DayCategory | 'ALL'; label: string }[] = [
  { value: 'ALL', label: 'Todos los tipos' },
  { value: 'calendario', label: 'Calendario' },
  { value: 'habil', label: 'Hábil' },
  { value: 'horario_inmediato', label: 'Horario / Inmediato' },
  { value: 'cifra_uit', label: 'Cifra / UIT' },
];

const DAY_LABELS: Record<DayCategory, string> = {
  calendario: 'Calendario',
  habil: 'Hábil',
  horario_inmediato: 'Horario / Inmediato',
  cifra_uit: 'Cifra / UIT',
  otro: 'Regla / Dato',
};

export const RadarView: React.FC<RadarViewProps> = ({
  registry,
  courses,
  contrasts,
  initialTab = 'matrix',
  initialCourseScope = 'all',
  highlightedItemId,
}) => {
  const [tab, setTab] = useState<'matrix' | 'contrasts' | 'calculators'>(initialTab);
  const [courseScope, setCourseScope] = useState<string>(initialCourseScope || 'all');
  const [dayFilter, setDayFilter] = useState<DayCategory | 'ALL'>('ALL');
  const [query, setQuery] = useState('');

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (highlightedItemId) {
      setTimeout(() => {
        const el = document.getElementById(highlightedItemId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 120);
    }
  }, [highlightedItemId, tab]);

  const allFacts = useMemo(() => courses.flatMap((c) => c.masterFacts), [courses]);

  const filteredFacts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allFacts.filter((f) => {
      if (courseScope !== 'all' && f.courseId !== courseScope) return false;
      if (dayFilter !== 'ALL' && f.dayType !== dayFilter) return false;
      if (!q) return true;
      return (
        f.concept.toLowerCase().includes(q) ||
        f.value.toLowerCase().includes(q) ||
        f.triggerOrRule.toLowerCase().includes(q) ||
        f.normAndSource.toLowerCase().includes(q)
      );
    });
  }, [allFacts, courseScope, dayFilter, query]);

  const defaultTheme = getCourseTheme();

  return (
    <div className="space-y-5">
      <header className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
          Radar Global SBS · Referencia Transversal
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] dark:text-[#F1F5F9]">
          Matriz Maestra, Contrastes y Calculadoras
        </h1>
        <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
          Consolida plazos, números duros, los {contrasts.length} contrastes inter-curso críticos y
          las 4 mini-calculadoras didácticas del programa.
        </p>
      </header>

      {/* Tabs con línea inferior consistente (UI-03) */}
      <div
        role="tablist"
        aria-label="Secciones de Radar Global"
        className="flex flex-wrap gap-1 border-b border-[#E2E8F0] dark:border-[#1F2937]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'matrix'}
          onClick={() => setTab('matrix')}
          className={`inline-flex min-h-[42px] -mb-px items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors ${
            tab === 'matrix'
              ? defaultTheme.tabActive
              : 'border-b-2 border-transparent text-[#64748B] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
          }`}
        >
          <Table2 className="h-4 w-4" />
          Matriz Maestra ({allFacts.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'contrasts'}
          onClick={() => setTab('contrasts')}
          className={`inline-flex min-h-[42px] -mb-px items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors ${
            tab === 'contrasts'
              ? defaultTheme.tabActive
              : 'border-b-2 border-transparent text-[#64748B] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
          }`}
        >
          <GitCompare className="h-4 w-4" />
          Contrastes Inter-Curso ({contrasts.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'calculators'}
          onClick={() => setTab('calculators')}
          className={`inline-flex min-h-[42px] -mb-px items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors ${
            tab === 'calculators'
              ? defaultTheme.tabActive
              : 'border-b-2 border-transparent text-[#64748B] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
          }`}
        >
          <Calculator className="h-4 w-4" />4 Mini-Calculadoras
        </button>
      </div>

      {/* ================= MATRIZ MAESTRA ================= */}
      {tab === 'matrix' && (
        <div className="space-y-4">
          <div className="exec-card p-4 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Filtrar matriz maestra por concepto, plazo, cifra o norma"
                  className="w-full min-h-[42px] rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] pl-9 pr-3 py-2 text-sm text-[#0F172A] dark:border-[#30363D] dark:bg-[#0D1117] dark:text-[#F1F5F9]"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {DAY_FILTERS.map((df) => (
                  <button
                    key={df.value}
                    type="button"
                    onClick={() => setDayFilter(df.value)}
                    className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs transition-colors ${
                      dayFilter === df.value
                        ? defaultTheme.filterActive
                        : 'border-[#E2E8F0] bg-[#F8FAFC] font-medium text-[#334155] hover:bg-slate-100 dark:border-[#30363D] dark:bg-[#0D1117] dark:text-[#CBD5E1] dark:hover:bg-[#1F2937]'
                    }`}
                  >
                    {df.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setCourseScope('all')}
                  className={`min-h-[34px] rounded-lg border px-2.5 py-1 text-xs transition-colors ${
                    courseScope === 'all'
                      ? defaultTheme.filterActive
                      : 'border-transparent font-medium text-[#475569] hover:bg-slate-100 dark:text-[#94A3B8] dark:hover:bg-[#1F2937]'
                  }`}
                >
                  Todos los cursos
                </button>
                {registry.map((r) => {
                  const cTheme = getCourseTheme(r.meta.id);
                  return (
                    <button
                      key={r.meta.id}
                      type="button"
                      onClick={() => setCourseScope(r.meta.id)}
                      className={`min-h-[34px] rounded-lg border px-2.5 py-1 text-xs transition-colors ${
                        courseScope === r.meta.id
                          ? cTheme.filterActive
                          : 'border-transparent font-medium text-[#475569] hover:bg-slate-100 dark:text-[#94A3B8] dark:hover:bg-[#1F2937]'
                      }`}
                    >
                      {r.meta.code}
                    </button>
                  );
                })}
              </div>
              <span className="legal-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                {filteredFacts.length} registros
              </span>
            </div>
          </div>

          {/* Tabla Desktop */}
          <div className="hidden lg:block exec-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] dark:border-[#1F2937] dark:bg-[#0D1117]/70">
                    <th className="px-3.5 py-3 text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                      Curso
                    </th>
                    <th className="px-3.5 py-3 text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                      Concepto
                    </th>
                    <th className="px-3.5 py-3 text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                      Valor / Plazo
                    </th>
                    <th className="px-3.5 py-3 text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                      Tipo de día
                    </th>
                    <th className="px-3.5 py-3 text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                      Hito de inicio / Regla
                    </th>
                    <th className="px-3.5 py-3 text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                      Norma y Fuente
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-[#1F2937]">
                  {filteredFacts.map((row) => {
                    const rowTheme = getCourseTheme(row.courseId);
                    return (
                      <tr
                        key={row.id}
                        id={row.id}
                        className={
                          highlightedItemId === row.id
                            ? 'bg-[#EFF6FF]/80 dark:bg-[#2563EB]/15'
                            : 'hover:bg-slate-50/70 dark:hover:bg-[#1F2937]/40'
                        }
                      >
                        <td className="px-3.5 py-3 align-top">
                          <span
                            className={`inline-block rounded px-1.5 py-0.5 text-[11px] font-bold ${rowTheme.chip}`}
                          >
                            {row.courseId.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-3.5 py-3 align-top font-medium text-[#0F172A] dark:text-[#F1F5F9]">
                          <RichText text={row.concept} />
                        </td>
                        <td className="px-3.5 py-3 align-top break-words max-w-[260px]">
                          <span className={`legal-mono font-semibold ${rowTheme.accentText}`}>
                            <RichText text={row.value} />
                          </span>
                        </td>
                        <td className="px-3.5 py-3 align-top">
                          <span
                            className={`inline-block rounded px-2 py-0.5 text-[11px] font-medium ${
                              row.dayType === 'habil'
                                ? 'bg-amber-100 text-[#B45309] dark:bg-amber-950/60 dark:text-amber-300'
                                : row.dayType === 'calendario'
                                ? 'bg-[#EFF6FF] text-[#1D4ED8] dark:bg-[#2563EB]/20 dark:text-[#93C5FD]'
                                : 'bg-slate-100 text-[#475569] dark:bg-[#1F2937] dark:text-[#CBD5E1]'
                            }`}
                          >
                            {DAY_LABELS[row.dayType]}
                          </span>
                        </td>
                        <td className="px-3.5 py-3 align-top text-[#334155] dark:text-[#CBD5E1] leading-relaxed break-words">
                          <RichText text={row.triggerOrRule} />
                          {row.sourceNote && (
                            <div className="mt-1">
                              <SourceBadge
                                compact
                                badge={{
                                  kind: 'source-note',
                                  label: 'Nota de fuente',
                                  detail: row.sourceNote,
                                }}
                              />
                            </div>
                          )}
                        </td>
                        <td className="px-3.5 py-3 align-top legal-mono text-xs text-[#64748B] dark:text-[#94A3B8] break-words">
                          {row.normAndSource}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Vista Tarjetas iPad / Móvil */}
          <div className="lg:hidden space-y-2.5">
            {filteredFacts.map((row) => {
              const rowTheme = getCourseTheme(row.courseId);
              return (
                <div
                  key={row.id}
                  id={row.id}
                  className="exec-card p-4 space-y-2 overflow-hidden min-w-0"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`rounded px-1.5 py-0.5 text-[11px] font-bold ${rowTheme.chip}`}
                      >
                        {row.courseId.toUpperCase()}
                      </span>
                      <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-[#475569] dark:bg-[#1F2937] dark:text-[#CBD5E1]">
                        {DAY_LABELS[row.dayType]}
                      </span>
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9] break-words">
                    <RichText text={row.concept} />
                  </div>
                  <div className={`legal-mono text-xs sm:text-sm font-bold break-words ${rowTheme.accentText}`}>
                    <RichText text={row.value} />
                  </div>
                  <p className="text-xs text-[#334155] dark:text-[#CBD5E1] leading-relaxed break-words">
                    <RichText text={row.triggerOrRule} />
                  </p>
                  <div className="legal-mono text-[11px] text-[#64748B] dark:text-[#94A3B8] pt-1.5 border-t border-[#E2E8F0] dark:border-[#1F2937] break-words">
                    {row.normAndSource}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ================= 7 CONTRASTES INTER-CURSO ================= */}
      {tab === 'contrasts' && (
        <div className="space-y-4">
          {contrasts.map((c) => (
            <article key={c.id} id={c.id} className="exec-card p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-md border border-[#BFDBFE] bg-[#EFF6FF] px-2 py-0.5 text-xs font-bold text-[#1D4ED8] dark:border-[#2563EB]/40 dark:bg-[#2563EB]/20 dark:text-[#93C5FD]">
                    Contraste #{c.number}
                  </span>
                  <span className="rounded-md border border-[#E2E8F0] px-2 py-0.5 text-[11px] font-medium text-[#475569] dark:border-[#30363D] dark:text-[#94A3B8]">
                    {c.category}
                  </span>
                </div>
              </div>
              <h2 className="text-base sm:text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#F1F5F9]">
                {c.title}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {c.sides.map((side, sIdx) => {
                  const sTheme = getCourseTheme(side.courseId);
                  return (
                    <div
                      key={sIdx}
                      className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 dark:border-[#1F2937] dark:bg-[#0D1117]/70 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                          {side.label}
                        </span>
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${sTheme.chip}`}
                        >
                          {side.courseId.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                        <RichText text={side.rule} />
                      </p>
                      <div className="legal-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                        {side.sourceRef}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="rounded-lg border border-amber-200 bg-amber-50/75 px-3.5 py-2.5 text-xs sm:text-sm text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/25 dark:text-amber-100">
                <strong className="font-semibold">Clave de examen: </strong>
                <RichText text={c.examTakeaway} />
              </div>
            </article>
          ))}
        </div>
      )}

      {/* ================= 4 MINI-CALCULADORAS ================= */}
      {tab === 'calculators' && (
        <div className="editorial-measure space-y-4">
          <EpsLatencyCalculator />
          <BrokerRcCalculator />
          <Uit2026Calculator />
          <VidaLeyCalculator />
        </div>
      )}
    </div>
  );
};
