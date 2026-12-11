import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookMarked,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  GitCompare,
  Layers,
  ShieldAlert,
} from 'lucide-react';
import type {
  ContentBlock,
  CourseData,
  NavigationTarget,
} from '../../types/study';
import { getCourseTheme } from '../../utils/courseTheme';
import { CssChart } from '../../components/CssChart';
import { MathFraction } from '../../components/MathFraction';
import { ResponsiveTable } from '../../components/ResponsiveTable';
import { RichText } from '../../components/RichText';
import { RuleCard } from '../../components/RuleCard';
import { SourceBadge } from '../../components/SourceBadge';
import { MiniCalculatorById } from '../calculators/MiniCalculators';
import { MandatoryExplorer } from './MandatoryExplorer';

interface CourseGuideViewProps {
  course: CourseData | null;
  loading: boolean;
  selectedModuleId?: string;
  highlightedItemId?: string;
  completedModules: Record<string, boolean>;
  onSelectModule: (moduleId: string) => void;
  onToggleComplete: (moduleId: string) => void;
  onNavigate: (target: NavigationTarget) => void;
}

const CALLOUT_STYLES = {
  info: 'border-[#E2E8F0] bg-[#F8FAFC] text-[#1E293B] dark:border-[#30363D] dark:bg-[#0D1117]/70 dark:text-[#E2E8F0]',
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
  course,
  loading,
  selectedModuleId,
  highlightedItemId,
  completedModules,
  onSelectModule,
  onToggleComplete,
  onNavigate,
}) => {
  const [threadOpen, setThreadOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'modules' | 'comparisons' | 'errata'>('modules');

  useEffect(() => {
    setThreadOpen(false);
    if (!highlightedItemId) {
      setActiveTab('modules');
    }
  }, [course?.id, highlightedItemId]);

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

  const theme = getCourseTheme(course?.id);
  const activeModule =
    course?.modules.find((m) => m.id === selectedModuleId) ?? course?.modules[0];

  const renderBlock = (block: ContentBlock, idx: number) => {
    switch (block.kind) {
      case 'paragraph':
        return (
          <div key={idx} className="space-y-1.5">
            <p className="text-sm sm:text-[15px] leading-7 text-[#334155] dark:text-[#CBD5E1]">
              <RichText text={block.text} />
              {block.sourceRef && (
                <span className="legal-mono ml-2 text-[11px] text-[#64748B] dark:text-slate-500">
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
              <h4 className="text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                {block.title}
              </h4>
            )}
            <ListTag
              className={`space-y-2 pl-5 text-sm sm:text-[15px] leading-relaxed text-[#334155] dark:text-[#CBD5E1] ${
                block.ordered ? 'list-decimal' : 'list-disc'
              }`}
            >
              {block.items.map((item, iIdx) => (
                <li key={iIdx} className="space-y-1">
                  <div>
                    {item.label && (
                      <strong className="font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                        <RichText text={item.label} />:{' '}
                      </strong>
                    )}
                    <RichText text={item.text} />
                    {item.sourceRef && (
                      <span className="legal-mono ml-1.5 text-[11px] text-[#64748B] dark:text-slate-500">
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
            className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]/50 p-4 dark:border-[#1F2937] dark:bg-[#0D1117]/50 space-y-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`legal-mono rounded px-2 py-0.5 text-xs font-semibold ${theme.pill}`}>
                  {block.number}
                </span>
                <h4 className="text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                  {block.title}
                </h4>
              </div>
              <span className="legal-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                {block.sourceRef}
              </span>
            </div>
            {block.updatedBy && (
              <div className="legal-mono text-[11px] text-[#D97706] dark:text-amber-400">
                Modificado por: {block.updatedBy}
              </div>
            )}
            <p className="text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
              <RichText text={block.body} />
            </p>
            {block.keyPoints && block.keyPoints.length > 0 && (
              <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[#334155] dark:text-[#CBD5E1]">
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
            accentBarClass={theme.progressBar}
          />
        );

      case 'glossary':
        return (
          <div
            key={block.id}
            className="rounded-lg border border-[#E2E8F0] bg-white overflow-hidden dark:border-[#1F2937] dark:bg-[#161B22]"
          >
            <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 dark:border-[#1F2937] dark:bg-[#0D1117]/70">
              <h4 className="text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                {block.title}
              </h4>
              {block.sourceRef && (
                <span className="legal-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                  {block.sourceRef}
                </span>
              )}
            </div>
            <dl className="divide-y divide-slate-100 dark:divide-[#1F2937]">
              {block.items.map((g, gIdx) => (
                <div
                  key={gIdx}
                  className="grid grid-cols-1 sm:grid-cols-[190px_1fr] gap-1 sm:gap-4 px-4 py-3 text-sm"
                >
                  <dt className={`font-semibold ${theme.accentText}`}>
                    {g.term}
                  </dt>
                  <dd className="text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                    <RichText text={g.definition} />
                    {g.sourceRef && (
                      <span className="legal-mono ml-1.5 text-[11px] text-[#64748B]">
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

  if (loading || !course) {
    return (
      <div className="exec-card p-10 text-center text-sm text-[#64748B] dark:text-[#94A3B8]">
        Cargando módulo del curso…
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Cabecera compacta del curso (UI-01 sin selector duplicado, UI-02 compacta) */}
      <section className={`exec-card overflow-hidden ${theme.cardTopBorder}`}>
        <div className="px-5 pt-4 pb-3 space-y-2.5">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569] dark:text-[#94A3B8]">
                <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold ${theme.pill}`}>
                  {course.meta.code}
                </span>
                <span className="font-medium text-[#334155] dark:text-[#CBD5E1]">
                  {course.meta.instructor}
                </span>
                <span aria-hidden="true">·</span>
                <span>{course.meta.editionOrDate}</span>
              </div>
              <h1 className="text-[24px] leading-tight font-bold tracking-tight text-[#0F172A] dark:text-[#F1F5F9]">
                {course.meta.title}
              </h1>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                Fuentes: {course.meta.sources.join(' + ')}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate({ view: 'traps', courseId: course.id })}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#334155] hover:bg-slate-50 dark:border-[#30363D] dark:bg-[#0D1117]/60 dark:text-[#CBD5E1] dark:hover:bg-[#1F2937] transition-colors"
              >
                <ShieldAlert className="h-3.5 w-3.5 text-[#DC2626] dark:text-red-400" />
                {course.trapCases.length} Trampas
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ view: 'flashcards', courseId: course.id })}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#334155] hover:bg-slate-50 dark:border-[#30363D] dark:bg-[#0D1117]/60 dark:text-[#CBD5E1] dark:hover:bg-[#1F2937] transition-colors"
              >
                <Layers className={`h-3.5 w-3.5 ${theme.accentText}`} />
                {course.flashcards.length} Flashcards
              </button>
            </div>
          </div>

          {/* Barra colapsable slim para Caso Hilo Conductor */}
          {course.meta.caseThread && (
            <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] dark:border-[#1F2937] dark:bg-[#0D1117]/60">
              <button
                type="button"
                onClick={() => setThreadOpen((v) => !v)}
                aria-expanded={threadOpen}
                className="flex w-full min-h-[38px] items-center justify-between gap-2 px-3 py-1.5 text-left"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <BookMarked className={`h-3.5 w-3.5 shrink-0 ${theme.accentText}`} />
                  <span className="text-xs font-semibold text-[#0F172A] dark:text-[#F1F5F9] truncate">
                    Caso Hilo Conductor: {course.meta.caseThread.title}
                  </span>
                </div>
                {threadOpen ? (
                  <ChevronDown className="h-4 w-4 text-[#64748B] shrink-0" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-[#64748B] shrink-0" />
                )}
              </button>
              {threadOpen && (
                <div className="border-t border-[#E2E8F0] px-3.5 py-2.5 text-xs sm:text-sm text-[#334155] dark:border-[#1F2937] dark:text-[#CBD5E1] leading-relaxed">
                  <RichText text={course.meta.caseThread.summary} />
                  <div className="legal-mono mt-1.5 text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                    {course.meta.caseThread.sourceRef}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Tabs con línea inferior border-b-2 en color del curso (UI-02 y UI-03) */}
        <div
          role="tablist"
          aria-label="Secciones del curso"
          className="flex flex-wrap gap-1 border-t border-[#E2E8F0] px-5 dark:border-[#1F2937]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'modules'}
            onClick={() => setActiveTab('modules')}
            className={`min-h-[40px] -mb-px px-3 py-2 text-xs font-semibold transition-colors ${
              activeTab === 'modules'
                ? theme.tabActive
                : 'border-b-2 border-transparent text-[#64748B] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
            }`}
          >
            Módulos ({course.modules.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'comparisons'}
            onClick={() => setActiveTab('comparisons')}
            className={`inline-flex min-h-[40px] -mb-px items-center gap-1.5 px-3 py-2 text-xs font-semibold transition-colors ${
              activeTab === 'comparisons'
                ? theme.tabActive
                : 'border-b-2 border-transparent text-[#64748B] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
            }`}
          >
            <GitCompare className="h-3.5 w-3.5" />
            Tablas Comparativas ({course.comparisons.length})
          </button>
          {course.errata.length > 0 && (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'errata'}
              onClick={() => setActiveTab('errata')}
              className={`inline-flex min-h-[40px] -mb-px items-center gap-1.5 px-3 py-2 text-xs font-semibold transition-colors ${
                activeTab === 'errata'
                  ? theme.tabActive
                  : 'border-b-2 border-transparent text-[#64748B] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
              }`}
            >
              <AlertTriangle className="h-3.5 w-3.5 text-[#D97706] dark:text-amber-400" />
              Fe de Erratas y Notas ({course.errata.length})
            </button>
          )}
        </div>
      </section>

      {activeTab === 'modules' && activeModule && (
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-5 items-start">
          {/* MAPA DEL TEMARIO sticky ergonómico (UI-05) */}
          <aside
            aria-label="Mapa del temario"
            className="exec-card p-3 lg:sticky lg:top-20 max-h-[calc(100vh-6rem)] overflow-y-auto"
          >
            <div className="px-2.5 pb-2 text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
              Mapa del Temario
            </div>
            <nav className="space-y-1">
              {course.modules.map((mod) => {
                const isSelected = mod.id === activeModule.id;
                const isDone = Boolean(completedModules[mod.id]);
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => onSelectModule(mod.id)}
                    className={`relative w-full min-h-[42px] flex items-start gap-2.5 rounded-lg pl-3 pr-2.5 py-2 text-left text-xs transition-colors ${
                      isSelected
                        ? theme.moduleActive
                        : 'text-[#334155] font-medium hover:bg-slate-50 dark:text-[#CBD5E1] dark:hover:bg-[#1F2937]/60'
                    }`}
                  >
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full ${theme.barBg}`}
                      />
                    )}
                    {isDone ? (
                      <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[#059669] dark:text-emerald-400" />
                    ) : isSelected ? (
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 mt-1.5 ml-1 mr-1 rounded-full shrink-0 ${theme.dotBg}`}
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 mt-1.5 ml-1 mr-1 rounded-full shrink-0 border border-slate-300 dark:border-slate-600"
                      />
                    )}
                    <span className="leading-snug min-w-0">
                      <span className="block text-[10px] font-semibold uppercase tracking-wide opacity-75">
                        {mod.code}
                      </span>
                      <span>{mod.title}</span>
                    </span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Área de lectura editorial máx. 78ch */}
          <article className="editorial-measure w-full space-y-4">
            {/* Encabezado de módulo compacto (UI-02: sin caja repetida TEMAS INCLUIDOS EN ESTE MÓDULO) */}
            <header className="exec-card px-5 py-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className={`font-semibold ${theme.accentText}`}>
                    {activeModule.code}
                  </span>
                  <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span className="legal-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                    {activeModule.sourceRef}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleComplete(activeModule.id)}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-semibold transition-colors ${
                    completedModules[activeModule.id]
                      ? 'border-emerald-300 bg-emerald-50 text-[#059669] dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                      : 'border-[#E2E8F0] bg-white text-[#334155] hover:bg-slate-50 dark:border-[#30363D] dark:bg-[#0D1117]/60 dark:text-[#CBD5E1] dark:hover:bg-[#1F2937]'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {completedModules[activeModule.id]
                    ? 'Módulo estudiado'
                    : 'Marcar módulo como estudiado'}
                </button>
              </div>

              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#0F172A] dark:text-[#F1F5F9]">
                {activeModule.title}
              </h2>
              <p className="text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                {activeModule.summary}
              </p>
            </header>

            {activeModule.subsections.map((sub) => (
              <section
                key={sub.id}
                id={sub.id}
                className="exec-card p-5 sm:p-6 space-y-4"
              >
                <div className="space-y-1.5 border-b border-[#E2E8F0] pb-3 dark:border-[#1F2937]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base sm:text-lg font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                      {sub.code && !sub.title.toLowerCase().startsWith(sub.code.toLowerCase()) ? (
                        <span className={`mr-2 font-bold ${theme.accentText}`}>
                          {sub.code}
                        </span>
                      ) : null}
                      {sub.title}
                    </h3>
                    {sub.sourceRef && (
                      <span className="legal-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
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
                    ? 'bg-[#059669] text-white hover:bg-emerald-700'
                    : theme.solidButton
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
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-medium text-[#0F172A] hover:bg-slate-50 dark:border-[#30363D] dark:bg-[#161B22] dark:text-[#F1F5F9] dark:hover:bg-[#1F2937] transition-colors"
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
              <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                {err.location}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                <div className="rounded-md bg-white/90 p-2.5 dark:bg-[#161B22]/90 border border-amber-200/70 dark:border-amber-900/40">
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                    Texto literal en lámina/fuente
                  </span>
                  <span className="text-[#334155] dark:text-[#CBD5E1]">
                    <RichText text={err.sourceText} />
                  </span>
                </div>
                <div className="rounded-md bg-white p-2.5 dark:bg-[#161B22] border border-emerald-200 dark:border-emerald-900/60">
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#059669] dark:text-emerald-400">
                    Dato correcto verificado
                  </span>
                  <span className="font-medium text-[#0F172A] dark:text-[#F1F5F9]">
                    <RichText text={err.correction} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
