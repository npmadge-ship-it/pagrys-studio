import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookMarked,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  GitCompare,
  Layers,
  ShieldAlert,
} from 'lucide-react';
import type {
  ContentBlock,
  CourseData,
  CourseRegistryEntry,
  NavigationTarget,
} from '../../types/study';
import { CssChart } from '../../components/CssChart';
import { MathFraction } from '../../components/MathFraction';
import { ResponsiveTable } from '../../components/ResponsiveTable';
import { RichText } from '../../components/RichText';
import { RuleCard } from '../../components/RuleCard';
import { SourceBadge } from '../../components/SourceBadge';
import { MiniCalculatorById } from '../calculators/MiniCalculators';
import { MandatoryExplorer } from './MandatoryExplorer';

interface CourseGuideViewProps {
  registry: CourseRegistryEntry[];
  course: CourseData | null;
  loading: boolean;
  selectedCourseId: string;
  selectedModuleId?: string;
  highlightedItemId?: string;
  completedModules: Record<string, boolean>;
  onSelectCourse: (courseId: string) => void;
  onSelectModule: (moduleId: string) => void;
  onToggleComplete: (moduleId: string) => void;
  onNavigate: (target: NavigationTarget) => void;
}

const CALLOUT_STYLES = {
  info: 'border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-200',
  warning:
    'border-amber-300 bg-amber-50/70 text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/30 dark:text-amber-100',
  errata:
    'border-amber-300 bg-amber-50/80 text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/30 dark:text-amber-100',
  'source-note':
    'border-amber-300 bg-amber-50/60 text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/25 dark:text-amber-100',
  'exam-tip':
    'border-red-200 bg-red-50/70 text-red-950 dark:border-red-800/60 dark:bg-red-950/30 dark:text-red-100',
};

export const CourseGuideView: React.FC<CourseGuideViewProps> = ({
  registry,
  course,
  loading,
  selectedCourseId,
  selectedModuleId,
  highlightedItemId,
  completedModules,
  onSelectCourse,
  onSelectModule,
  onToggleComplete,
  onNavigate,
}) => {
  const [threadOpen, setThreadOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'modules' | 'comparisons' | 'errata'>('modules');

  useEffect(() => {
    if (highlightedItemId && course) {
      if (course.comparisons.some((c) => c.id === highlightedItemId)) {
        setActiveTab('comparisons');
      } else {
        setActiveTab('modules');
      }
      setTimeout(() => {
        const el = document.getElementById(highlightedItemId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 120);
    }
  }, [highlightedItemId, course]);

  const activeModule =
    course?.modules.find((m) => m.id === selectedModuleId) ?? course?.modules[0];

  const renderBlock = (block: ContentBlock, idx: number) => {
    switch (block.kind) {
      case 'paragraph':
        return (
          <div key={idx} className="space-y-1.5">
            <p className="text-sm sm:text-[15px] leading-7 text-slate-700 dark:text-slate-300">
              <RichText text={block.text} />
              {block.sourceRef && (
                <span className="legal-mono ml-2 text-[11px] text-slate-400 dark:text-slate-500">
                  [{block.sourceRef}]
                </span>
              )}
            </p>
            {block.badge && <SourceBadge badge={block.badge} compact />}
          </div>
        );

      case 'bullets': {
        const ListTag = block.ordered ? 'ol' : 'ul';
        return (
          <div key={idx} className="space-y-2">
            {block.title && (
              <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {block.title}
              </h4>
            )}
            <ListTag
              className={`space-y-2 pl-5 text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-300 ${
                block.ordered ? 'list-decimal' : 'list-disc'
              }`}
            >
              {block.items.map((item, iIdx) => (
                <li key={iIdx} className="space-y-1">
                  <div>
                    {item.label && (
                      <strong className="font-semibold text-slate-900 dark:text-slate-100">
                        <RichText text={item.label} />:{' '}
                      </strong>
                    )}
                    <RichText text={item.text} />
                    {item.sourceRef && (
                      <span className="legal-mono ml-1.5 text-[11px] text-slate-400 dark:text-slate-500">
                        [{item.sourceRef}]
                      </span>
                    )}
                  </div>
                  {item.badge && (
                    <div>
                      <SourceBadge badge={item.badge} compact />
                    </div>
                  )}
                </li>
              ))}
            </ListTag>
          </div>
        );
      }

      case 'rule':
        return (
          <RuleCard
            key={block.id}
            title={block.title}
            condition={block.condition}
            then={block.then}
            exception={block.exception}
            deadline={block.deadline}
            sourceRef={block.sourceRef}
            priority={block.priority}
          />
        );

      case 'formula':
        return (
          <MathFraction
            key={block.id}
            label={block.label}
            lhs={block.lhs}
            numerator={block.numerator}
            denominator={block.denominator}
            result={block.result}
            note={block.note}
            sourceRef={block.sourceRef}
          />
        );

      case 'table':
        return (
          <ResponsiveTable
            key={block.id}
            title={block.title}
            headers={block.headers}
            rows={block.rows}
            sourceRef={block.sourceRef}
            note={block.note}
            searchable={block.rows.length > 6}
          />
        );

      case 'callout':
        return (
          <div
            key={idx}
            className={`rounded-lg border p-4 text-sm leading-relaxed ${CALLOUT_STYLES[block.tone]}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <span className="font-semibold">{block.title}</span>
              {block.sourceRef && (
                <span className="legal-mono text-[11px] opacity-75">{block.sourceRef}</span>
              )}
            </div>
            <p>
              <RichText text={block.body} />
            </p>
          </div>
        );

      case 'article':
        return (
          <div
            key={idx}
            className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827] space-y-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="legal-mono rounded bg-[#1E3A8A]/10 px-2 py-0.5 text-xs font-semibold text-[#1E3A8A] dark:bg-[#60A5FA]/15 dark:text-[#60A5FA]">
                  {block.number}
                </span>
                <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {block.title}
                </h4>
              </div>
              <span className="legal-mono text-[11px] text-slate-500 dark:text-slate-400">
                {block.sourceRef}
              </span>
            </div>
            {block.updatedBy && (
              <div className="legal-mono text-[11px] text-[#D97706] dark:text-amber-400">
                Modificado por: {block.updatedBy}
              </div>
            )}
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              <RichText text={block.body} />
            </p>
            {block.keyPoints && block.keyPoints.length > 0 && (
              <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                {block.keyPoints.map((kp, kIdx) => (
                  <li key={kIdx}>
                    <RichText text={kp} />
                  </li>
                ))}
              </ul>
            )}
            {block.badge && <SourceBadge badge={block.badge} compact />}
          </div>
        );

      case 'chart':
        return (
          <CssChart
            key={block.id}
            title={block.title}
            subtitle={block.subtitle}
            unit={block.unit}
            variant={block.variant}
            legend={block.legend}
            items={block.items}
            sourceRef={block.sourceRef}
            note={block.note}
          />
        );

      case 'glossary':
        return (
          <div
            key={block.id}
            className="rounded-lg border border-slate-200 bg-white overflow-hidden dark:border-slate-800 dark:bg-[#111827]"
          >
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50/80 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900/70">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {block.title}
              </h4>
              {block.sourceRef && (
                <span className="legal-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {block.sourceRef}
                </span>
              )}
            </div>
            <dl className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {block.items.map((g, gIdx) => (
                <div
                  key={gIdx}
                  className="grid grid-cols-1 sm:grid-cols-[190px_1fr] gap-1 sm:gap-4 px-4 py-3 text-sm"
                >
                  <dt className="legal-mono font-semibold text-[#1E3A8A] dark:text-[#60A5FA]">
                    {g.term}
                  </dt>
                  <dd className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    <RichText text={g.definition} />
                    {g.sourceRef && (
                      <span className="legal-mono ml-1.5 text-[11px] text-slate-400">
                        [{g.sourceRef}]
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        );

      case 'calculator':
        return <MiniCalculatorById key={idx} id={block.calculatorId} />;

      case 'mandatory-explorer':
        return course?.mandatoryInsurances ? (
          <MandatoryExplorer
            key={idx}
            items={course.mandatoryInsurances}
            highlightedId={highlightedItemId}
          />
        ) : null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Selector horizontal de curso */}
      <div className="flex flex-wrap items-center gap-2">
        {registry.map((entry) => {
          const active = entry.meta.id === selectedCourseId;
          return (
            <button
              key={entry.meta.id}
              type="button"
              onClick={() => {
                onSelectCourse(entry.meta.id);
                setActiveTab('modules');
              }}
              className={`min-h-[40px] rounded-lg border px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors ${
                active
                  ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white dark:border-[#60A5FA] dark:bg-[#60A5FA] dark:text-slate-950'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <span className="legal-mono mr-1.5 opacity-80">{entry.meta.code}:</span>
              {entry.meta.shortTitle}
            </button>
          );
        })}
      </div>

      {loading || !course ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-400">
          Cargando módulo del curso…
        </div>
      ) : course.modules.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-[#111827] space-y-2">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            {course.meta.code}: {course.meta.title}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Este curso se ingerirá de forma secuencial en la Fase 2 del protocolo de fidelidad
            estricta (1 curso completo por turno). Actualmente está activo el{' '}
            <strong>Curso 1: Introducción a los Seguros</strong> al 100%.
          </p>
        </div>
      ) : (
        <>
          {/* Ficha del curso + Caso Hilo Conductor colapsable */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111827] space-y-4">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="legal-mono font-semibold text-[#1E3A8A] dark:text-[#60A5FA]">
                    {course.meta.code}
                  </span>
                  <span>·</span>
                  <span>{course.meta.instructor}</span>
                  <span>·</span>
                  <span>{course.meta.editionOrDate}</span>
                </div>
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                  {course.meta.title}
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Fuentes: {course.meta.sources.join(' + ')}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'traps', courseId: course.id })}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <ShieldAlert className="h-3.5 w-3.5 text-[#DC2626]" />
                  {course.trapCases.length} Trampas
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'flashcards', courseId: course.id })}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <Layers className="h-3.5 w-3.5 text-[#1E3A8A] dark:text-[#60A5FA]" />
                  {course.flashcards.length} Flashcards
                </button>
              </div>
            </div>

            {course.meta.caseThread && (
              <div className="rounded-lg border border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/60">
                <button
                  type="button"
                  onClick={() => setThreadOpen((v) => !v)}
                  aria-expanded={threadOpen}
                  className="flex w-full min-h-[44px] items-center justify-between gap-2 px-4 py-2.5 text-left"
                >
                  <div className="flex items-center gap-2">
                    <BookMarked className="h-4 w-4 text-[#1E3A8A] dark:text-[#60A5FA] shrink-0" />
                    <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100">
                      Caso Hilo Conductor: {course.meta.caseThread.title}
                    </span>
                  </div>
                  {threadOpen ? (
                    <ChevronDown className="h-4 w-4 text-slate-500 shrink-0" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-slate-500 shrink-0" />
                  )}
                </button>
                {threadOpen && (
                  <div className="border-t border-slate-200 px-4 py-3 text-sm text-slate-700 dark:border-slate-800 dark:text-slate-300 leading-relaxed">
                    <RichText text={course.meta.caseThread.summary} />
                    <div className="legal-mono mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                      {course.meta.caseThread.sourceRef}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Sub-pestañas de la guía */}
            <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setActiveTab('modules')}
                className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  activeTab === 'modules'
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                }`}
              >
                Módulos ({course.modules.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('comparisons')}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  activeTab === 'comparisons'
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                }`}
              >
                <GitCompare className="h-3.5 w-3.5" />
                Tablas Comparativas ({course.comparisons.length})
              </button>
              {course.errata.length > 0 && (
                <button
                  type="button"
                  onClick={() => setActiveTab('errata')}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    activeTab === 'errata'
                      ? 'bg-amber-600 text-white dark:bg-amber-500 dark:text-slate-950'
                      : 'text-[#D97706] hover:bg-amber-50 dark:text-amber-400 dark:hover:bg-amber-950/40'
                  }`}
                >
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Fe de Erratas y Notas ({course.errata.length})
                </button>
              )}
            </div>
          </section>

          {activeTab === 'modules' && activeModule && (
            <div className="grid grid-cols-1 xl:grid-cols-[270px_1fr] gap-6 items-start">
              {/* Índice fiel a ## 1. MAPA DEL TEMARIO */}
              <aside
                aria-label="Mapa del temario"
                className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-[#111827] xl:sticky xl:top-20"
              >
                <div className="px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Mapa del Temario
                </div>
                <nav className="mt-1 space-y-1">
                  {course.modules.map((mod) => {
                    const isSelected = mod.id === activeModule.id;
                    const isDone = Boolean(completedModules[mod.id]);
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => onSelectModule(mod.id)}
                        className={`w-full min-h-[44px] flex items-start gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                          isSelected
                            ? 'bg-[#1E3A8A]/10 text-[#1E3A8A] font-semibold dark:bg-[#60A5FA]/15 dark:text-[#60A5FA]'
                            : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[#059669] dark:text-emerald-400" />
                        ) : (
                          <Circle className="h-4 w-4 mt-0.5 shrink-0 text-slate-300 dark:text-slate-600" />
                        )}
                        <span className="leading-snug">
                          <span className="legal-mono block text-[10px] opacity-75">
                            {mod.code}
                          </span>
                          {mod.title}
                        </span>
                      </button>
                    );
                  })}
                </nav>
              </aside>

              {/* Área de lectura editorial máx. 78ch */}
              <article className="editorial-measure w-full space-y-6">
                <header className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111827] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="legal-mono text-xs font-semibold text-[#1E3A8A] dark:text-[#60A5FA]">
                      {activeModule.code} · {activeModule.sourceRef}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleComplete(activeModule.id)}
                      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        completedModules[activeModule.id]
                          ? 'border-emerald-300 bg-emerald-50 text-[#059669] dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                      }`}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      {completedModules[activeModule.id]
                        ? 'Módulo estudiado'
                        : 'Marcar módulo como estudiado'}
                    </button>
                  </div>

                  <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">
                    {activeModule.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {activeModule.summary}
                  </p>

                  {activeModule.syllabusTopics.length > 0 && (
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                        Temas incluidos en este módulo
                      </div>
                      <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
                        {activeModule.syllabusTopics.map((topic, tIdx) => (
                          <li key={tIdx} className="flex items-start gap-2">
                            <span className="legal-mono text-slate-400">•</span>
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </header>

                {activeModule.subsections.map((sub) => (
                  <section
                    key={sub.id}
                    id={sub.id}
                    className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#111827] space-y-4"
                  >
                    <div className="space-y-1.5 border-b border-slate-100 pb-3 dark:border-slate-800">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-50">
                          {sub.code ? (
                            <span className="legal-mono mr-2 text-[#1E3A8A] dark:text-[#60A5FA]">
                              {sub.code}
                            </span>
                          ) : null}
                          {sub.title}
                        </h3>
                        {sub.sourceRef && (
                          <span className="legal-mono text-[11px] text-slate-500 dark:text-slate-400">
                            {sub.sourceRef}
                          </span>
                        )}
                      </div>
                      {sub.badge && <SourceBadge badge={sub.badge} />}
                    </div>

                    <div className="space-y-4">
                      {sub.blocks.map((block, bIdx) => renderBlock(block, bIdx))}
                    </div>
                  </section>
                ))}

                {/* Navegación entre módulos */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onToggleComplete(activeModule.id)}
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                      completedModules[activeModule.id]
                        ? 'bg-[#059669] text-white'
                        : 'bg-[#1E3A8A] text-white hover:bg-[#172554] dark:bg-[#60A5FA] dark:text-slate-950'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {completedModules[activeModule.id]
                      ? 'Completado (desmarcar)'
                      : 'Marcar módulo como estudiado'}
                  </button>

                  {(() => {
                    const idx = course.modules.findIndex((m) => m.id === activeModule.id);
                    const nextMod = course.modules[idx + 1];
                    if (!nextMod) return null;
                    return (
                      <button
                        type="button"
                        onClick={() => {
                          onSelectModule(nextMod.id);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        Siguiente: {nextMod.code}
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    );
                  })()}
                </div>
              </article>
            </div>
          )}

          {activeTab === 'comparisons' && (
            <div className="space-y-5">
              {course.comparisons.map((cmp) => (
                <div key={cmp.id} id={cmp.id} className="space-y-2">
                  <ResponsiveTable
                    title={cmp.title}
                    headers={cmp.headers}
                    rows={cmp.rows.map((r) => [r.criterion, ...r.values])}
                    sourceRef={cmp.sourceRef}
                    note={cmp.takeaway}
                    highlightRowIndexes={cmp.rows
                      .map((r, i) => (r.highlightDiff ? i : -1))
                      .filter((i) => i >= 0)}
                  />
                  {cmp.badge && <SourceBadge badge={cmp.badge} />}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'errata' && (
            <div className="editorial-measure space-y-3">
              {course.errata.map((err) => (
                <div
                  key={err.id}
                  className="rounded-xl border border-amber-300/80 bg-amber-50/70 p-4 dark:border-amber-700/60 dark:bg-amber-950/25 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <SourceBadge
                      compact
                      badge={{
                        kind: err.kind === 'fe-de-erratas' ? 'errata' : 'source-note',
                        label:
                          err.kind === 'fe-de-erratas' ? 'Fe de Erratas' : 'Nota de fuente',
                      }}
                    />
                    <span className="legal-mono text-[11px] text-amber-900/80 dark:text-amber-300/80">
                      {err.sourceRef}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {err.location}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                    <div className="rounded-md bg-white/80 p-2.5 dark:bg-slate-900/60">
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        Texto literal en lámina/fuente
                      </span>
                      <span className="text-slate-700 dark:text-slate-300">
                        <RichText text={err.sourceText} />
                      </span>
                    </div>
                    <div className="rounded-md bg-white/90 p-2.5 dark:bg-slate-900/80 border border-emerald-200 dark:border-emerald-900/60">
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#059669] dark:text-emerald-400">
                        Dato correcto verificado
                      </span>
                      <span className="font-medium text-slate-900 dark:text-slate-100">
                        <RichText text={err.correction} />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};
