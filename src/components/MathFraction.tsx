import React from 'react';

interface MathFractionProps {
  label?: string;
  lhs?: string;
  numerator: string;
  denominator: string;
  result?: string;
  note?: string;
  sourceRef?: string;
}

/**
 * Renderiza fórmulas matemáticas fraccionarias en HTML/CSS nativo limpio,
 * evitando delimitadores LaTeX crudos y sin dependencias externas (KaTeX/MathJax).
 */
export const MathFraction: React.FC<MathFractionProps> = ({
  label,
  lhs,
  numerator,
  denominator,
  result,
  note,
  sourceRef,
}) => {
  return (
    <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#1F2937] dark:bg-[#0D1117]/70">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        {label && (
          <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
            {label}
          </span>
        )}
        {sourceRef && (
          <span className="legal-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
            {sourceRef}
          </span>
        )}
      </div>

      <div className="overflow-x-auto py-1">
        <div
          className="legal-mono inline-flex flex-wrap items-center gap-3 text-sm sm:text-base text-[#0F172A] dark:text-[#F1F5F9]"
          role="math"
          aria-label={`${lhs ? `${lhs} = ` : ''}(${numerator}) dividido entre (${denominator})${result ? ` = ${result}` : ''}`}
        >
          {lhs && (
            <>
              <span className="font-semibold">{lhs}</span>
              <span className="text-slate-400 dark:text-slate-500">=</span>
            </>
          )}

          <span className="inline-flex flex-col items-center align-middle px-1">
            <span className="px-2 pb-1 text-center font-medium leading-snug">
              {numerator}
            </span>
            <span
              className="w-full h-[1.5px] bg-slate-700 dark:bg-slate-300"
              aria-hidden="true"
            />
            <span className="px-2 pt-1 text-center font-medium leading-snug">
              {denominator}
            </span>
          </span>

          {result && (
            <>
              <span className="text-slate-400 dark:text-slate-500">=</span>
              <span className="rounded border border-[#BFDBFE] bg-[#EFF6FF] px-2 py-0.5 font-semibold text-[#1D4ED8] dark:border-[#2563EB]/40 dark:bg-[#2563EB]/20 dark:text-[#93C5FD]">
                {result}
              </span>
            </>
          )}
        </div>
      </div>

      {note && (
        <p className="mt-2.5 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
          {note}
        </p>
      )}
    </div>
  );
};
