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
    <div className="rounded-lg border border-[#E2E8F0] bg-white overflow-hidden dark:border-[#1F2937] dark:bg-[#161B22]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 dark:border-[#1F2937] dark:bg-[#0D1117]/70">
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
          <span className="text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
            {title}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {deadline && (
            <span className="legal-mono rounded border border-[#BFDBFE] bg-[#EFF6FF] px-2 py-0.5 text-xs font-semibold text-[#1D4ED8] dark:border-[#2563EB]/40 dark:bg-[#2563EB]/20 dark:text-[#93C5FD]">
              {deadline}
            </span>
          )}
          <span className="legal-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
            {sourceRef}
          </span>
        </div>
      </div>

      <div className="divide-y divide-slate-100 dark:divide-[#1F2937] text-sm">
        <div className="grid grid-cols-1 sm:grid-cols-[108px_1fr] gap-1 sm:gap-3 px-4 py-2.5">
          <span className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] pt-0.5">
            SI
          </span>
          <div className="text-[#1E293B] dark:text-[#E2E8F0] leading-relaxed">
            <RichText text={condition} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[108px_1fr] gap-1 sm:gap-3 px-4 py-2.5 bg-emerald-50/45 dark:bg-emerald-950/15">
          <span className="text-xs font-bold uppercase tracking-wider text-[#059669] dark:text-emerald-400 pt-0.5">
            ENTONCES
          </span>
          <div className="text-[#0F172A] dark:text-[#F1F5F9] leading-relaxed">
            <RichText text={then} />
          </div>
        </div>

        {exception && (
          <div className="grid grid-cols-1 sm:grid-cols-[108px_1fr] gap-1 sm:gap-3 px-4 py-2.5 bg-amber-50/55 dark:bg-amber-950/15">
            <span className="text-xs font-bold uppercase tracking-wider text-[#D97706] dark:text-amber-400 pt-0.5">
              SALVO
            </span>
            <div className="text-[#1E293B] dark:text-[#E2E8F0] leading-relaxed">
              <RichText text={exception} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
