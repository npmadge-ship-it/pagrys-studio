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
import { getCourseTheme } from '../../utils/courseTheme';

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
  barColorClass,
}: {
  label: string;
  current: number;
  total: number;
  pctOverride?: number;
  barColorClass: string;
}) {
  const pct =
    pctOverride !== undefined
      ? pctOverride
      : total > 0
      ? Math.round((current / total) * 100)
      : 0;

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span className="text-[#475569] dark:text-[#94A3B8]">{label}</span>
        <span className="legal-mono font-medium text-[#0F172A] dark:text-[#E2E8F0]">
          {pctOverride !== undefined ? `${pct}%` : `${current}/${total}`}
        </span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-[#0D1117] overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${barColorClass}`}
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
  const totalTraps = registry.reduce((acc, r) => acc + r.meta.stats.trapCases, 0);
  const totalFlashcards = registry.reduce((acc, r) => acc + r.meta.stats.flashcards, 0);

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
    <div className="space-y-7">
      {/* Cabecera editorial y acciones rápidas */}
      <section className="exec-card p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
              ESSEG · APECOSE · Preparación Examen SBS
            </p>
            <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#0F172A] dark:text-[#F1F5F9]">
              Dashboard de Dominio
            </h1>
            <p className="text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
              Estudia el 100% del compendio oficial PAGRYS bajo fuente estricta: guías activas,{' '}
              {totalTraps} casos trampa, {totalFlashcards} flashcards con repetición espaciada y
              simulador de opción múltiple.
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
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:text-white dark:hover:bg-[#2563EB] transition-colors"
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
                  : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:bg-slate-100 dark:border-[#30363D] dark:bg-[#0D1117]/60 dark:text-[#CBD5E1] dark:hover:bg-[#1F2937]'
              }`}
            >
              <AlertCircle className="h-4 w-4" />
              <span>Repasar Banco de Errores ({errorCount})</span>
            </button>
          </div>
        </div>
      </section>

      {/* Tarjetas de Curso con acento por curso */}
      <section aria-labelledby="courses-heading" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2
            id="courses-heading"
            className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]"
          >
            Los {registry.length} Cursos PAGRYS
          </h2>
          <span className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
            100% Fuente Estricta
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {registry.map((entry) => {
            const { meta } = entry;
            const m = getCourseMetrics(meta.id, meta.stats);
            const cTheme = getCourseTheme(meta.id);
            return (
              <article
                key={meta.id}
                className={`exec-card ${cTheme.cardTopBorder} flex flex-col justify-between p-5 transition-colors hover:border-slate-300 dark:hover:border-[#30363D]`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold ${cTheme.pill}`}
                        >
                          {meta.code}
                        </span>
                      </div>
                      <h3 className="mt-2 text-base font-bold tracking-tight text-[#0F172A] dark:text-[#F1F5F9]">
                        {meta.title}
                      </h3>
                      <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                        {meta.instructor} · {meta.editionOrDate}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                    {meta.focus}
                  </p>

                  <div className="mt-4 space-y-2.5">
                    <ProgressBar
                      label="Módulos estudiados"
                      current={m.modulesDone}
                      total={m.modulesTotal}
                      barColorClass={cTheme.progressBar}
                    />
                    <ProgressBar
                      label="Flashcards dominadas"
                      current={m.flashcardsMastered}
                      total={m.flashcardsTotal}
                      barColorClass="bg-[#059669] dark:bg-emerald-500"
                    />
                    <ProgressBar
                      label="Casos trampa detectados"
                      current={m.trapsResolved}
                      total={m.trapsTotal}
                      barColorClass="bg-[#D97706] dark:bg-amber-500"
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
                      barColorClass="bg-[#059669] dark:bg-emerald-500"
                    />
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E2E8F0] dark:border-[#1F2937] flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({
                        view: 'guide',
                        courseId: meta.id,
                      })
                    }
                    className={`inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${cTheme.solidButton}`}
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Abrir Guía
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate({ view: 'flashcards', courseId: meta.id })}
                    className="inline-flex min-h-[38px] items-center justify-center rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-medium text-[#334155] hover:bg-slate-50 dark:border-[#30363D] dark:bg-[#0D1117]/60 dark:text-[#CBD5E1] dark:hover:bg-[#1F2937] transition-colors"
                  >
                    Flashcards
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate({ view: 'traps', courseId: meta.id })}
                    className="inline-flex min-h-[38px] items-center justify-center rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-medium text-[#334155] hover:bg-slate-50 dark:border-[#30363D] dark:bg-[#0D1117]/60 dark:text-[#CBD5E1] dark:hover:bg-[#1F2937] transition-colors"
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
                    className="inline-flex min-h-[38px] items-center justify-center rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-medium text-[#334155] hover:bg-slate-50 dark:border-[#30363D] dark:bg-[#0D1117]/60 dark:text-[#CBD5E1] dark:hover:bg-[#1F2937] transition-colors"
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
          className="exec-card text-left p-4 hover:border-[#2563EB]/50 dark:hover:border-[#60A5FA]/50 transition-colors"
        >
          <div className="flex items-center justify-between">
            <Compass className="h-5 w-5 text-[#2563EB] dark:text-[#60A5FA]" />
            <ArrowRight className="h-4 w-4 text-slate-400" />
          </div>
          <h3 className="mt-3 text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
            Radar Global y Matriz Maestra
          </h3>
          <p className="mt-1 text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
            Filtra plazos (calendario vs. hábiles), cifras UIT y los contrastes críticos
            inter-curso con mini-calculadoras.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ view: 'traps', courseId: 'all' })}
          className="exec-card text-left p-4 hover:border-[#DC2626]/50 dark:hover:border-red-500/50 transition-colors"
        >
          <div className="flex items-center justify-between">
            <ShieldAlert className="h-5 w-5 text-[#DC2626] dark:text-red-400" />
            <ArrowRight className="h-4 w-4 text-slate-400" />
          </div>
          <h3 className="mt-3 text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
            Entrenador de Casos Trampa
          </h3>
          <p className="mt-1 text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
            Modo mixto de situaciones reales de examen: analiza el error común antes de revelar la
            regla exacta.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ view: 'simulator', courseId: 'all', simulatorMode: 'exam' })}
          className="exec-card text-left p-4 hover:border-[#059669]/50 dark:hover:border-emerald-500/50 transition-colors"
        >
          <div className="flex items-center justify-between">
            <Calculator className="h-5 w-5 text-[#059669] dark:text-emerald-400" />
            <ArrowRight className="h-4 w-4 text-slate-400" />
          </div>
          <h3 className="mt-3 text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
            Examen Cronometrado SBS
          </h3>
          <p className="mt-1 text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
            Simulacro cronometrado con marcado para revisión y desglose final de aciertos por curso.
          </p>
        </button>
      </section>
    </div>
  );
};
