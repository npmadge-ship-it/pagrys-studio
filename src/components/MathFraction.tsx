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
    <div className="rounded-lg border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-slate-900/70">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        {label && (
          <span className="text-xs font-semibold uppercase tracking-wider text-[#1E3A8A] dark:text-[#60A5FA]">
            {label}
          </span>
        )}
        {sourceRef && (
          <span className="legal-mono text-[11px] text-slate-500 dark:text-slate-400">
            {sourceRef}
          </span>
        )}
      </div>

      <div className="overflow-x-auto py-1">
        <div
          className="legal-mono inline-flex flex-wrap items-center gap-3 text-sm sm:text-base text-slate-900 dark:text-slate-100"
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
              <span className="rounded bg-[#1E3A8A]/10 px-2 py-0.5 font-semibold text-[#1E3A8A] dark:bg-[#60A5FA]/15 dark:text-[#60A5FA]">
                {result}
              </span>
            </>
          )}
        </div>
      </div>

      {note && (
        <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          {note}
        </p>
      )}
    </div>
  );
};
