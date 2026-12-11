import React from 'react';
import type { ChartDatum } from '../types/study';

interface CssChartProps {
  title: string;
  subtitle?: string;
  unit: string;
  variant: 'bar-horizontal' | 'bar-vertical' | 'stacked';
  legend?: { primary: string; secondary?: string };
  items: ChartDatum[];
  sourceRef: string;
  note?: string;
  accentBarClass?: string;
}

/**
 * Gráficos analíticos en CSS puro (0 librerías de gráficos).
 */
export const CssChart: React.FC<CssChartProps> = ({
  title,
  subtitle,
  unit,
  variant,
  legend,
  items,
  sourceRef,
  note,
  accentBarClass = 'bg-[#2563EB] dark:bg-[#60A5FA]',
}) => {
  const maxVal = Math.max(
    1,
    ...items.map((item) => item.value + (variant === 'stacked' ? item.secondaryValue ?? 0 : 0))
  );

  return (
    <div className="rounded-lg border border-[#E2E8F0] bg-white p-4 sm:p-5 dark:border-[#1F2937] dark:bg-[#161B22]">
      <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
        <div>
          <h4 className="text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
            {title}
          </h4>
          {subtitle && (
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
        <span className="legal-mono text-[11px] rounded bg-slate-100 px-2 py-0.5 text-[#475569] dark:bg-[#0D1117] dark:text-[#94A3B8]">
          {unit} · {sourceRef}
        </span>
      </div>

      {legend && (
        <div className="flex flex-wrap items-center gap-4 mb-3 text-xs text-[#475569] dark:text-[#94A3B8]">
          <span className="inline-flex items-center gap-1.5">
            <span className={`h-2.5 w-2.5 rounded-sm ${accentBarClass}`} />
            {legend.primary}
          </span>
          {legend.secondary && (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-amber-500 dark:bg-amber-400" />
              {legend.secondary}
            </span>
          )}
        </div>
      )}

      {variant === 'bar-vertical' ? (
        <div className="overflow-x-auto pb-1">
          <div className="flex items-end gap-2 sm:gap-3 h-44 min-w-[300px] pt-6">
            {items.map((item) => {
              const pct = Math.max(4, Math.round((item.value / maxVal) * 100));
              return (
                <div
                  key={item.label}
                  className="flex-1 flex flex-col items-center justify-end h-full min-w-[44px]"
                >
                  <span className="legal-mono text-[11px] font-semibold text-[#334155] dark:text-[#E2E8F0] mb-1 text-center">
                    {item.formattedValue}
                  </span>
                  <div className="w-full flex-1 flex items-end">
                    <div
                      className={`w-full rounded-t transition-all ${
                        item.highlight
                          ? 'bg-[#059669] dark:bg-emerald-500'
                          : accentBarClass
                      }`}
                      style={{ height: `${pct}%` }}
                      title={`${item.label}: ${item.formattedValue}`}
                    />
                  </div>
                  <span className="legal-mono text-[11px] text-[#64748B] dark:text-[#94A3B8] mt-1.5 text-center truncate w-full">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-2.5">
          {items.map((item) => {
            const primaryPct = Math.max(2, (item.value / maxVal) * 100);
            const secondaryPct =
              variant === 'stacked' && item.secondaryValue
                ? Math.max(1, (item.secondaryValue / maxVal) * 100)
                : 0;
            return (
              <div key={item.label} className="space-y-1">
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <span
                    className={`truncate ${
                      item.highlight
                        ? 'text-[#0F172A] dark:text-[#F1F5F9] font-semibold'
                        : 'font-medium text-[#334155] dark:text-[#CBD5E1]'
                    }`}
                  >
                    {item.label}
                  </span>
                  <span className="legal-mono shrink-0 text-[#0F172A] dark:text-[#E2E8F0] font-medium">
                    {item.formattedValue}
                    {item.share ? (
                      <span className="text-[#64748B] dark:text-[#94A3B8]"> ({item.share})</span>
                    ) : null}
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-[#0D1117] overflow-hidden flex">
                  <div
                    className={`h-full ${
                      item.highlight
                        ? 'bg-[#DC2626] dark:bg-red-500'
                        : accentBarClass
                    }`}
                    style={{ width: `${Math.min(100, primaryPct)}%` }}
                  />
                  {secondaryPct > 0 && (
                    <div
                      className="h-full bg-amber-500 dark:bg-amber-400"
                      style={{ width: `${Math.min(100 - primaryPct, secondaryPct)}%` }}
                    />
                  )}
                </div>
                {item.note && (
                  <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                    {item.note}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {note && (
        <p className="mt-3 pt-2.5 border-t border-[#E2E8F0] dark:border-[#1F2937] text-xs text-[#64748B] dark:text-[#94A3B8]">
          {note}
        </p>
      )}
    </div>
  );
};
