import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Calculator,
  Compass,
  Play,
  ShieldAlert,
} from 'lucide-react';
import type {
  CourseData,
  CourseId,
  CourseRegistryEntry,
  NavigationTarget,
  StudyProgressState,
} from '../../types/study';
import { getEffectiveSrsStatus } from '../../utils/srs';

interface DashboardViewProps {
  registry: CourseRegistryEntry[];
  loadedCourses: Record<string, CourseData>;
  state: StudyProgressState;
  onNavigate: (target: NavigationTarget) => void;
}

function ProgressBar({
  label,
  current,
  total,
  pctOverride,
  tone = 'navy',
}: {
  label: string;
  current: number;
  total: number;
  pctOverride?: number;
  tone?: 'navy' | 'green' | 'amber';
}) {
  const pct =
    pctOverride !== undefined
      ? pctOverride
      : total > 0
      ? Math.round((current / total) * 100)
      : 0;
  const barColor =
    tone === 'green'
      ? 'bg-[#059669] dark:bg-emerald-500'
      : tone === 'amber'
      ? 'bg-[#D97706] dark:bg-amber-500'
      : 'bg-[#1E3A8A] dark:bg-[#60A5FA]';

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span className="text-slate-600 dark:text-slate-400">{label}</span>
        <span className="legal-mono font-medium text-slate-800 dark:text-slate-200">
          {pctOverride !== undefined ? `${pct}%` : `${current}/${total}`}
        </span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${barColor}`}
          style={{ width: `${Math.min(100, Math.max(0, pct))}%` }}
        />
      </div>
    </div>
  );
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  registry,
  loadedCourses,
  state,
  onNavigate,
}) => {
  const errorEntries = Object.values(state.errorBank);
  const errorCount = errorEntries.length;
  const hasResumeLocation = state.lastLocation && state.lastLocation.view !== 'dashboard';

  const getCourseMetrics = (courseId: CourseId, stats: CourseRegistryEntry['meta']['stats']) => {
    const prefix = `${courseId}-`;
    const modulesDone = Object.keys(state.completedModules).filter(
      (k) => k.startsWith(prefix) && state.completedModules[k]
    ).length;

    const flashcardsMastered = Object.entries(state.flashcards).filter(
      ([id, rec]) => id.startsWith(prefix) && getEffectiveSrsStatus(rec) === 'mastered'
    ).length;

    const trapsResolved = Object.entries(state.traps).filter(
      ([id, rec]) => id.startsWith(prefix) && rec.status === 'detected'
    ).length;

    const courseMcqs = Object.values(state.mcqStats).filter((m) => m.courseId === courseId);
    const totalAttempts = courseMcqs.reduce((acc, m) => acc + m.attempts, 0);
    const totalCorrect = courseMcqs.reduce((acc, m) => acc + m.correct, 0);
    const accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

    const loaded = loadedCourses[courseId];
    const isIngested = loaded ? loaded.modules.length > 0 : true;

    return {
      modulesDone,
      modulesTotal: stats.modules,
      flashcardsMastered,
      flashcardsTotal: stats.flashcards,
      trapsResolved,
      trapsTotal: stats.trapCases,
      accuracy,
      hasAttempts: totalAttempts > 0,
      isIngested,
    };
  };

  return (
    <div className="space-y-8">
      {/* Cabecera editorial y acciones rápidas */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#111827]">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <p className="legal-mono text-xs font-medium uppercase tracking-wider text-[#1E3A8A] dark:text-[#60A5FA]">
              ESSEG – APECOSE · Preparación Examen SBS
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Dashboard de Dominio
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Estudia el 100% del compendio oficial PAGRYS bajo fuente estricta: guías activas,
              40 casos trampa, 80 flashcards con repetición espaciada y simulador de opción múltiple.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() =>
                onNavigate(
                  hasResumeLocation
                    ? state.lastLocation
                    : { view: 'guide', courseId: 'c1', moduleId: 'c1-m1' }
                )
              }
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1E3A8A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#172554] dark:bg-[#60A5FA] dark:text-slate-950 dark:hover:bg-blue-400 transition-colors"
            >
              <Play className="h-4 w-4" />
              {hasResumeLocation ? 'Continuar donde lo dejé' : 'Iniciar Curso 1'}
            </button>

            <button
              type="button"
              onClick={() =>
                onNavigate({ view: 'simulator', courseId: 'all', simulatorMode: 'errors' })
              }
              className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors ${
                errorCount > 0
                  ? 'border-red-300 bg-red-50 text-[#DC2626] hover:bg-red-100 dark:border-red-800/70 dark:bg-red-950/40 dark:text-red-300 dark:hover:bg-red-950/60'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <AlertCircle className="h-4 w-4" />
              <span>Repasar Banco de Errores ({errorCount})</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4 Tarjetas de Curso */}
      <section aria-labelledby="courses-heading" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2
            id="courses-heading"
            className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
          >
            Los 4 Cursos Base PAGRYS
          </h2>
          <span className="legal-mono text-xs text-slate-500 dark:text-slate-400">
            100% Fuente Estricta
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {registry.map((entry) => {
            const { meta } = entry;
            const m = getCourseMetrics(meta.id, meta.stats);
            return (
              <article
                key={meta.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-slate-700"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="legal-mono rounded bg-[#1E3A8A]/10 px-2 py-0.5 text-xs font-semibold text-[#1E3A8A] dark:bg-[#60A5FA]/15 dark:text-[#60A5FA]">
                          {meta.code}
                        </span>
                        {!m.isIngested && (
                          <span className="legal-mono rounded bg-amber-100 px-2 py-0.5 text-[11px] font-medium text-[#D97706] dark:bg-amber-950/50 dark:text-amber-300">
                            Carga en Fase 2
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2 text-base font-semibold text-slate-900 dark:text-slate-50">
                        {meta.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {meta.instructor} · {meta.editionOrDate}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {meta.focus}
                  </p>

                  <div className="mt-4 space-y-2.5">
                    <ProgressBar
                      label="Módulos estudiados"
                      current={m.modulesDone}
                      total={m.modulesTotal}
                      tone="navy"
                    />
                    <ProgressBar
                      label="Flashcards dominadas"
                      current={m.flashcardsMastered}
                      total={m.flashcardsTotal}
                      tone="green"
                    />
                    <ProgressBar
                      label="Casos trampa detectados"
                      current={m.trapsResolved}
                      total={m.trapsTotal}
                      tone="amber"
                    />
                    <ProgressBar
                      label={
                        m.hasAttempts
                          ? 'Precisión en simulacros'
                          : 'Precisión en simulacros (sin intentos)'
                      }
                      current={m.accuracy}
                      total={100}
                      pctOverride={m.accuracy}
                      tone="green"
                    />
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({
                        view: 'guide',
                        courseId: meta.id,
                      })
                    }
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white transition-colors"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Abrir Guía
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate({ view: 'flashcards', courseId: meta.id })}
                    className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    Flashcards
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate({ view: 'traps', courseId: meta.id })}
                    className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    Trampas
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({
                        view: 'simulator',
                        courseId: meta.id,
                        simulatorMode: 'practice',
                      })
                    }
                    className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    Simulador
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Accesos Transversales */}
      <section aria-labelledby="tools-heading" className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <h2 id="tools-heading" className="sr-only">
          Herramientas transversales
        </h2>

        <button
          type="button"
          onClick={() => onNavigate({ view: 'radar', radarTab: 'matrix', courseId: 'all' })}
          className="text-left rounded-xl border border-slate-200 bg-white p-4 hover:border-[#1E3A8A]/40 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-[#60A5FA]/50 transition-colors"
        >
          <div className="flex items-center justify-between">
            <Compass className="h-5 w-5 text-[#1E3A8A] dark:text-[#60A5FA]" />
            <ArrowRight className="h-4 w-4 text-slate-400" />
          </div>
          <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
            Radar Global y Matriz Maestra
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Filtra plazos (calendario vs. hábiles), cifras UIT y los 7 contrastes críticos
            inter-curso.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ view: 'traps', courseId: 'all' })}
          className="text-left rounded-xl border border-slate-200 bg-white p-4 hover:border-[#DC2626]/40 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-red-500/50 transition-colors"
        >
          <div className="flex items-center justify-between">
            <ShieldAlert className="h-5 w-5 text-[#DC2626] dark:text-red-400" />
            <ArrowRight className="h-4 w-4 text-slate-400" />
          </div>
          <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
            Entrenador de Casos Trampa
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Modo mixto de situaciones reales de examen: analiza el error común antes de revelar la
            regla exacta.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ view: 'simulator', courseId: 'all', simulatorMode: 'exam' })}
          className="text-left rounded-xl border border-slate-200 bg-white p-4 hover:border-[#059669]/40 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-emerald-500/50 transition-colors"
        >
          <div className="flex items-center justify-between">
            <Calculator className="h-5 w-5 text-[#059669] dark:text-emerald-400" />
            <ArrowRight className="h-4 w-4 text-slate-400" />
          </div>
          <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
            Examen Cronometrado SBS
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Simulacro cronometrado con marcado para revisión y desglose final de aciertos por curso.
          </p>
        </button>
      </section>
    </div>
  );
};
