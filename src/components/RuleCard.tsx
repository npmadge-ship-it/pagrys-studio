import React from 'react';
import { RichText } from './RichText';

interface RuleCardProps {
  title: string;
  condition: string;
  then: string;
  exception?: string;
  deadline?: string;
  sourceRef: string;
  priority?: 'high' | 'medium';
}

/**
 * Bloque estructurado SI -> ENTONCES -> SALVO para reglas normativas y técnicas.
 */
export const RuleCard: React.FC<RuleCardProps> = ({
  title,
  condition,
  then,
  exception,
  deadline,
  sourceRef,
  priority,
}) => {
  return (
    <div className="rounded-lg border border-slate-200 bg-white overflow-hidden dark:border-slate-800 dark:bg-[#111827]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/80 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex items-center gap-2">
          {priority === 'high' && (
            <span className="rounded bg-red-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#DC2626] dark:bg-red-950/60 dark:text-red-300">
              Prioridad Examen
            </span>
          )}
          {priority === 'medium' && (
            <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#D97706] dark:bg-amber-950/60 dark:text-amber-300">
              Clave
            </span>
          )}
          <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {title}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {deadline && (
            <span className="legal-mono rounded bg-[#1E3A8A]/10 px-2 py-0.5 text-xs font-semibold text-[#1E3A8A] dark:bg-[#60A5FA]/15 dark:text-[#60A5FA]">
              {deadline}
            </span>
          )}
          <span className="legal-mono text-[11px] text-slate-500 dark:text-slate-400">
            {sourceRef}
          </span>
        </div>
      </div>

      <div className="divide-y divide-slate-100 dark:divide-slate-800/80 text-sm">
        <div className="grid grid-cols-1 sm:grid-cols-[108px_1fr] gap-1 sm:gap-3 px-4 py-2.5">
          <span className="legal-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 pt-0.5">
            SI
          </span>
          <div className="text-slate-800 dark:text-slate-200 leading-relaxed">
            <RichText text={condition} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[108px_1fr] gap-1 sm:gap-3 px-4 py-2.5 bg-emerald-50/40 dark:bg-emerald-950/15">
          <span className="legal-mono text-xs font-semibold uppercase tracking-wider text-[#059669] dark:text-emerald-400 pt-0.5">
            ENTONCES
          </span>
          <div className="text-slate-900 dark:text-slate-100 leading-relaxed">
            <RichText text={then} />
          </div>
        </div>

        {exception && (
          <div className="grid grid-cols-1 sm:grid-cols-[108px_1fr] gap-1 sm:gap-3 px-4 py-2.5 bg-amber-50/50 dark:bg-amber-950/15">
            <span className="legal-mono text-xs font-semibold uppercase tracking-wider text-[#D97706] dark:text-amber-400 pt-0.5">
              SALVO
            </span>
            <div className="text-slate-800 dark:text-slate-200 leading-relaxed">
              <RichText text={exception} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
