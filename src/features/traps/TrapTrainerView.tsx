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

  const handleAssess = (detected: boolean) => {
    if (!currentTrap) return;
    onRecordOutcome(currentTrap.id, currentTrap.courseId, detected);
    if (currentIdx < filteredTraps.length - 1) {
      setCurrentIdx((i) => i + 1);
      setRevealed(false);
    }
  };

  return (
    <div className="space-y-6 editorial-measure">
      <header className="space-y-1.5">
        <p className="legal-mono text-xs font-semibold uppercase tracking-wider text-[#DC2626] dark:text-red-400">
          Entrenamiento de Alta Discriminación
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Entrenador de Casos Trampa
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Analiza primero la situación real de examen y revela el análisis solo cuando tengas tu
          respuesta. Si caes en la trampa, el caso pasa automáticamente al Banco de Errores.
        </p>
      </header>

      {/* Filtros */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setCourseScope('all')}
          className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-medium ${
            courseScope === 'all'
              ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white dark:border-[#60A5FA] dark:bg-[#60A5FA] dark:text-slate-950'
              : 'border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300'
          }`}
        >
          Mixto ({allTraps.length})
        </button>
        {registry.map((r) => {
          const count = allTraps.filter((t) => t.courseId === r.meta.id).length;
          return (
            <button
              key={r.meta.id}
              type="button"
              disabled={count === 0}
              onClick={() => setCourseScope(r.meta.id)}
              className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-medium disabled:opacity-40 ${
                courseScope === r.meta.id
                  ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white dark:border-[#60A5FA] dark:bg-[#60A5FA] dark:text-slate-950'
                  : 'border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300'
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
              className={`min-h-[36px] rounded-md px-2.5 py-1 text-xs font-medium ${
                statusFilter === val
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      {!currentTrap ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-400">
          No hay casos trampa disponibles con los filtros seleccionados.
        </div>
      ) : (
        <article className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#111827] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              <span className="legal-mono rounded bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                {currentTrap.courseId.toUpperCase()} · Caso #{currentTrap.number}
              </span>
              {trapProgress[currentTrap.id] && (
                <span
                  className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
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
            <span className="legal-mono text-xs text-slate-500 dark:text-slate-400">
              {currentIdx + 1} / {filteredTraps.length}
            </span>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50">
              {currentTrap.title}
            </h2>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Situación de examen
              </span>
              <p className="text-sm sm:text-[15px] leading-relaxed text-slate-800 dark:text-slate-200">
                <RichText text={currentTrap.situation} />
              </p>
            </div>
          </div>

          {!revealed ? (
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#1E3A8A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#172554] dark:bg-[#60A5FA] dark:text-slate-950 dark:hover:bg-blue-400 transition-colors"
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
                <div className="legal-mono text-xs text-emerald-800 dark:text-emerald-300 pt-1 border-t border-emerald-200/70 dark:border-emerald-800/60">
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
          <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => {
                setCurrentIdx((i) => Math.max(0, i - 1));
                setRevealed(false);
              }}
              className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300"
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
              className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300"
            >
              Siguiente <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </article>
      )}
    </div>
  );
};
