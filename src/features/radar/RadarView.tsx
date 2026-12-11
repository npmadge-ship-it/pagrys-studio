import React, { useEffect, useMemo, useState } from 'react';
import { Calculator, GitCompare, Search, Table2 } from 'lucide-react';
import type {
  CourseData,
  CourseRegistryEntry,
  DayCategory,
  InterCourseContrast,
} from '../../types/study';
import { RichText } from '../../components/RichText';
import { SourceBadge } from '../../components/SourceBadge';
import {
  BrokerRcCalculator,
  EpsLatencyCalculator,
  Uit2026Calculator,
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

  return (
    <div className="space-y-6">
      <header className="space-y-1.5">
        <p className="legal-mono text-xs font-semibold uppercase tracking-wider text-[#1E3A8A] dark:text-[#60A5FA]">
          Radar Global SBS · Referencia Transversal
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Matriz Maestra, Contrastes y Calculadoras
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Consolida plazos, números duros, los 7 contrastes inter-curso críticos y las 3
          mini-calculadoras didácticas del programa.
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab('matrix')}
          className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold ${
            tab === 'matrix'
              ? 'bg-[#1E3A8A] text-white dark:bg-[#60A5FA] dark:text-slate-950'
              : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300'
          }`}
        >
          <Table2 className="h-4 w-4" />
          Matriz Maestra ({allFacts.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('contrasts')}
          className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold ${
            tab === 'contrasts'
              ? 'bg-[#1E3A8A] text-white dark:bg-[#60A5FA] dark:text-slate-950'
              : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300'
          }`}
        >
          <GitCompare className="h-4 w-4" />
          7 Contrastes Inter-Curso ({contrasts.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('calculators')}
          className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold ${
            tab === 'calculators'
              ? 'bg-[#1E3A8A] text-white dark:bg-[#60A5FA] dark:text-slate-950'
              : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300'
          }`}
        >
          <Calculator className="h-4 w-4" />3 Mini-Calculadoras
        </button>
      </div>

      {/* ================= MATRIZ MAESTRA ================= */}
      {tab === 'matrix' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827] space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Filtrar matriz maestra por concepto, plazo, cifra o norma"
                  className="w-full min-h-[44px] rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {DAY_FILTERS.map((df) => (
                  <button
                    key={df.value}
                    type="button"
                    onClick={() => setDayFilter(df.value)}
                    className={`min-h-[40px] rounded-lg border px-3 py-1.5 text-xs font-medium ${
                      dayFilter === df.value
                        ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white dark:border-[#60A5FA] dark:bg-[#60A5FA] dark:text-slate-950'
                        : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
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
                  className={`min-h-[34px] rounded-md px-2.5 py-1 text-xs font-medium ${
                    courseScope === 'all'
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                  }`}
                >
                  Todos los cursos
                </button>
                {registry.map((r) => (
                  <button
                    key={r.meta.id}
                    type="button"
                    onClick={() => setCourseScope(r.meta.id)}
                    className={`min-h-[34px] rounded-md px-2.5 py-1 text-xs font-medium ${
                      courseScope === r.meta.id
                        ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                    }`}
                  >
                    {r.meta.code}
                  </button>
                ))}
              </div>
              <span className="legal-mono text-xs text-slate-500 dark:text-slate-400">
                {filteredFacts.length} registros
              </span>
            </div>
          </div>

          {/* Tabla Desktop */}
          <div className="hidden lg:block rounded-xl border border-slate-200 bg-white overflow-hidden dark:border-slate-800 dark:bg-[#111827]">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/60">
                    <th className="px-3 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Curso
                    </th>
                    <th className="px-3 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Concepto
                    </th>
                    <th className="px-3 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Valor / Plazo
                    </th>
                    <th className="px-3 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Tipo de día
                    </th>
                    <th className="px-3 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Hito de inicio / Regla
                    </th>
                    <th className="px-3 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Norma y Fuente
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredFacts.map((row) => (
                    <tr
                      key={row.id}
                      id={row.id}
                      className={
                        highlightedItemId === row.id
                          ? 'bg-blue-50/70 dark:bg-blue-950/30'
                          : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/30'
                      }
                    >
                      <td className="px-3 py-3 align-top">
                        <span className="legal-mono rounded bg-slate-100 px-1.5 py-0.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                          {row.courseId.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-3 py-3 align-top font-medium text-slate-900 dark:text-slate-100">
                        <RichText text={row.concept} />
                      </td>
                      <td className="px-3 py-3 align-top break-words max-w-[260px]">
                        <span className="legal-mono font-semibold text-[#1E3A8A] dark:text-[#60A5FA]">
                          <RichText text={row.value} />
                        </span>
                      </td>
                      <td className="px-3 py-3 align-top">
                        <span
                          className={`legal-mono inline-block rounded px-2 py-0.5 text-[11px] font-medium ${
                            row.dayType === 'habil'
                              ? 'bg-amber-100 text-[#D97706] dark:bg-amber-950/60 dark:text-amber-300'
                              : row.dayType === 'calendario'
                              ? 'bg-blue-100 text-[#1E3A8A] dark:bg-blue-950/60 dark:text-[#60A5FA]'
                              : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                        >
                          {DAY_LABELS[row.dayType]}
                        </span>
                      </td>
                      <td className="px-3 py-3 align-top text-slate-700 dark:text-slate-300 leading-relaxed break-words">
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
                      <td className="px-3 py-3 align-top legal-mono text-xs text-slate-600 dark:text-slate-400 break-words">
                        {row.normAndSource}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Vista Tarjetas iPad / Móvil */}
          <div className="lg:hidden space-y-2.5">
            {filteredFacts.map((row) => (
              <div
                key={row.id}
                id={row.id}
                className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827] space-y-2 overflow-hidden min-w-0"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="legal-mono rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold dark:bg-slate-800">
                      {row.courseId.toUpperCase()}
                    </span>
                    <span className="legal-mono rounded bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-[#1E3A8A] dark:bg-blue-950/50 dark:text-[#60A5FA]">
                      {DAY_LABELS[row.dayType]}
                    </span>
                  </div>
                </div>
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 break-words">
                  <RichText text={row.concept} />
                </div>
                <div className="legal-mono text-xs sm:text-sm font-bold text-[#1E3A8A] dark:text-[#60A5FA] break-words">
                  <RichText text={row.value} />
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed break-words">
                  <RichText text={row.triggerOrRule} />
                </p>
                <div className="legal-mono text-[11px] text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-100 dark:border-slate-800 break-words">
                  {row.normAndSource}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= 7 CONTRASTES INTER-CURSO ================= */}
      {tab === 'contrasts' && (
        <div className="space-y-4">
          {contrasts.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-sm text-slate-600 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-400">
              Los 7 Contrastes Inter-Curso se consolidarán en la Fase 3 una vez ingeridos los 4
              cursos completos.
            </div>
          ) : (
            contrasts.map((c) => (
              <article
                key={c.id}
                id={c.id}
                className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111827] space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="legal-mono rounded bg-[#1E3A8A]/10 px-2 py-0.5 text-xs font-bold text-[#1E3A8A] dark:bg-[#60A5FA]/15 dark:text-[#60A5FA]">
                      Contraste #{c.number}
                    </span>
                    <span className="rounded border border-slate-200 px-2 py-0.5 text-[11px] text-slate-600 dark:border-slate-700 dark:text-slate-400">
                      {c.category}
                    </span>
                  </div>
                </div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50">
                  {c.title}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {c.sides.map((side, sIdx) => (
                    <div
                      key={sIdx}
                      className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/60 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                          {side.label}
                        </span>
                        <span className="legal-mono rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold text-[#1E3A8A] border border-slate-200 dark:bg-slate-800 dark:border-slate-700 dark:text-[#60A5FA]">
                          {side.courseId.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        <RichText text={side.rule} />
                      </p>
                      <div className="legal-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {side.sourceRef}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs sm:text-sm text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/25 dark:text-amber-100">
                  <strong className="font-semibold">Clave de examen: </strong>
                  <RichText text={c.examTakeaway} />
                </div>
              </article>
            ))
          )}
        </div>
      )}

      {/* ================= 3 MINI-CALCULADORAS ================= */}
      {tab === 'calculators' && (
        <div className="editorial-measure space-y-4">
          <EpsLatencyCalculator />
          <BrokerRcCalculator />
          <Uit2026Calculator />
        </div>
      )}
    </div>
  );
};
