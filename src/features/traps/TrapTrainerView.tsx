import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import type {
  CourseData,
  CourseRegistryEntry,
  TrapCaseRecord,
} from '../../types/study';
import { getCourseTheme } from '../../utils/courseTheme';
import { RichText } from '../../components/RichText';

interface TrapTrainerViewProps {
  registry: CourseRegistryEntry[];
  courses: CourseData[];
  initialCourseScope: string;
  initialItemId?: string;
  trapProgress: Record<string, TrapCaseRecord>;
  onRecordOutcome: (trapId: string, courseId: string, detected: boolean) => void;
}

export const TrapTrainerView: React.FC<TrapTrainerViewProps> = ({
  registry,
  courses,
  initialCourseScope,
  initialItemId,
  trapProgress,
  onRecordOutcome,
}) => {
  const [courseScope, setCourseScope] = useState<string>(initialCourseScope || 'all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'trapped' | 'detected'>(
    'all'
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    setCourseScope(initialCourseScope || 'all');
  }, [initialCourseScope]);

  const allTraps = useMemo(() => courses.flatMap((c) => c.trapCases), [courses]);

  const filteredTraps = useMemo(() => {
    return allTraps.filter((t) => {
      if (courseScope !== 'all' && t.courseId !== courseScope) return false;
      const rec = trapProgress[t.id];
      if (statusFilter === 'pending' && rec) return false;
      if (statusFilter === 'trapped' && rec?.status !== 'trapped') return false;
      if (statusFilter === 'detected' && rec?.status !== 'detected') return false;
      return true;
    });
  }, [allTraps, courseScope, statusFilter, trapProgress]);

  useEffect(() => {
    if (initialItemId) {
      const idx = filteredTraps.findIndex((t) => t.id === initialItemId);
      if (idx >= 0) {
        setCurrentIdx(idx);
        setRevealed(false);
        return;
      }
    }
    setCurrentIdx(0);
    setRevealed(false);
  }, [courseScope, statusFilter, initialItemId, filteredTraps.length]);

  const currentTrap = filteredTraps[currentIdx];
  const currentTrapTheme = getCourseTheme(currentTrap?.courseId);
  const activeScopeTheme = getCourseTheme(courseScope === 'all' ? undefined : courseScope);

  const handleAssess = (detected: boolean) => {
    if (!currentTrap) return;
    onRecordOutcome(currentTrap.id, currentTrap.courseId, detected);
    if (currentIdx < filteredTraps.length - 1) {
      setCurrentIdx((i) => i + 1);
      setRevealed(false);
    }
  };

  return (
    <div className="space-y-5 editorial-measure">
      <header className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#DC2626] dark:text-red-400">
          Entrenamiento de Alta Discriminación
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] dark:text-[#F1F5F9]">
          Entrenador de Casos Trampa
        </h1>
        <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
          Analiza primero la situación real de examen y revela el análisis solo cuando tengas tu
          respuesta. Si caes en la trampa, el caso pasa automáticamente al Banco de Errores.
        </p>
      </header>

      {/* Filtros unificados (UI-03) */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setCourseScope('all')}
          className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs transition-colors ${
            courseScope === 'all'
              ? getCourseTheme().filterActive
              : 'border-[#E2E8F0] bg-white font-medium text-[#334155] hover:bg-slate-50 dark:border-[#30363D] dark:bg-[#161B22] dark:text-[#CBD5E1] dark:hover:bg-[#1F2937]'
          }`}
        >
          Mixto ({allTraps.length})
        </button>
        {registry.map((r) => {
          const count = allTraps.filter((t) => t.courseId === r.meta.id).length;
          const cTheme = getCourseTheme(r.meta.id);
          return (
            <button
              key={r.meta.id}
              type="button"
              disabled={count === 0}
              onClick={() => setCourseScope(r.meta.id)}
              className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs disabled:opacity-40 transition-colors ${
                courseScope === r.meta.id
                  ? cTheme.filterActive
                  : 'border-[#E2E8F0] bg-white font-medium text-[#334155] hover:bg-slate-50 dark:border-[#30363D] dark:bg-[#161B22] dark:text-[#CBD5E1] dark:hover:bg-[#1F2937]'
              }`}
            >
              {r.meta.code} ({count})
            </button>
          );
        })}

        <div className="ml-auto flex flex-wrap gap-1.5">
          {(
            [
              ['all', 'Todos'],
              ['pending', 'Pendientes'],
              ['trapped', 'Caí'],
              ['detected', 'Detectados'],
            ] as const
          ).map(([val, lbl]) => (
            <button
              key={val}
              type="button"
              onClick={() => setStatusFilter(val)}
              className={`min-h-[34px] rounded-lg border px-2.5 py-1 text-xs transition-colors ${
                statusFilter === val
                  ? activeScopeTheme.filterActive
                  : 'border-transparent text-[#475569] font-medium hover:bg-white hover:border-[#E2E8F0] dark:text-[#94A3B8] dark:hover:bg-[#161B22] dark:hover:border-[#30363D]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      {!currentTrap ? (
        <div className="exec-card p-8 text-center text-sm text-[#64748B] dark:text-[#94A3B8]">
          No hay casos trampa disponibles con los filtros seleccionados.
        </div>
      ) : (
        <article className={`exec-card ${currentTrapTheme.cardTopBorder} p-5 sm:p-6 space-y-5`}>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3 dark:border-[#1F2937]">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-md px-2 py-0.5 text-xs font-semibold ${currentTrapTheme.pill}`}
              >
                {currentTrap.courseId.toUpperCase()} · Caso #{currentTrap.number}
              </span>
              {trapProgress[currentTrap.id] && (
                <span
                  className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                    trapProgress[currentTrap.id].status === 'detected'
                      ? 'bg-emerald-100 text-[#059669] dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'bg-red-100 text-[#DC2626] dark:bg-red-950/60 dark:text-red-300'
                  }`}
                >
                  {trapProgress[currentTrap.id].status === 'detected'
                    ? 'Detectado'
                    : 'En Banco de Errores'}
                </span>
              )}
            </div>
            <span className="legal-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
              {currentIdx + 1} / {filteredTraps.length}
            </span>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#F1F5F9]">
              {currentTrap.title}
            </h2>
            <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#1F2937] dark:bg-[#0D1117]/70">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-1.5">
                Situación de examen
              </span>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#1E293B] dark:text-[#E2E8F0]">
                <RichText text={currentTrap.situation} />
              </p>
            </div>
          </div>

          {!revealed ? (
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className={`inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${currentTrapTheme.solidButton}`}
              >
                <Eye className="h-4 w-4" />
                Revelar análisis
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Bloque rojo: Error común */}
              <div className="rounded-lg border border-red-200 bg-red-50/80 p-4 dark:border-red-900/70 dark:bg-red-950/30">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#DC2626] dark:text-red-400 mb-1.5">
                  <ShieldAlert className="h-4 w-4" />
                  Error común (la trampa)
                </div>
                <p className="text-sm leading-relaxed text-red-950 dark:text-red-100">
                  <RichText text={currentTrap.commonError} />
                </p>
              </div>

              {/* Bloque verde: Respuesta correcta + Sustento exacto */}
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/80 p-4 dark:border-emerald-900/70 dark:bg-emerald-950/30 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#059669] dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  Respuesta correcta y sustento exacto
                </div>
                <p className="text-sm leading-relaxed text-emerald-950 dark:text-emerald-50">
                  <RichText text={currentTrap.correctAnswer} />
                </p>
                <div className="legal-mono text-xs text-emerald-800 dark:text-emerald-300 pt-1.5 border-t border-emerald-200/70 dark:border-emerald-800/60">
                  Sustento: {currentTrap.sourceRef}
                </div>
              </div>

              {/* Autoevaluación */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => handleAssess(false)}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-red-300 bg-red-50 px-4 py-2.5 text-sm font-semibold text-[#DC2626] hover:bg-red-100 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300 dark:hover:bg-red-950/70 transition-colors"
                >
                  <XCircle className="h-4 w-4" />
                  Caí en la trampa (al Banco de Errores)
                </button>
                <button
                  type="button"
                  onClick={() => handleAssess(true)}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#059669] px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  La detecté bien
                </button>
              </div>
            </div>
          )}

          {/* Paginación directa */}
          <div className="flex items-center justify-between pt-3 border-t border-[#E2E8F0] dark:border-[#1F2937]">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => {
                setCurrentIdx((i) => Math.max(0, i - 1));
                setRevealed(false);
              }}
              className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#334155] hover:bg-slate-50 disabled:opacity-40 dark:border-[#30363D] dark:bg-[#0D1117]/60 dark:text-[#CBD5E1] dark:hover:bg-[#1F2937]"
            >
              <ChevronLeft className="h-4 w-4" /> Anterior
            </button>
            <button
              type="button"
              disabled={currentIdx >= filteredTraps.length - 1}
              onClick={() => {
                setCurrentIdx((i) => Math.min(filteredTraps.length - 1, i + 1));
                setRevealed(false);
              }}
              className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#334155] hover:bg-slate-50 disabled:opacity-40 dark:border-[#30363D] dark:bg-[#0D1117]/60 dark:text-[#CBD5E1] dark:hover:bg-[#1F2937]"
            >
              Siguiente <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </article>
      )}
    </div>
  );
};
