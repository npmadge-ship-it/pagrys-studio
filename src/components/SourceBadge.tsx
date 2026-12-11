import React from 'react';
import { AlertTriangle, Info, FileWarning } from 'lucide-react';
import type { SourceBadge as SourceBadgeType } from '../types/study';

interface SourceBadgeProps {
  badge: SourceBadgeType;
  compact?: boolean;
}

/**
 * Badge discreto para advertencias de fidelidad estricta:
 * - not-in-source: "Fuente base no detalla: ..."
 * - syllabus-only: "Solo listado en malla Lám. 97"
 * - errata: "Fe de Erratas"
 * - source-note: "Nota de fuente"
 */
export const SourceBadge: React.FC<SourceBadgeProps> = ({ badge, compact = false }) => {
  const isAmber = badge.kind === 'errata' || badge.kind === 'source-note';

  const containerClass = isAmber
    ? 'border-amber-300/80 bg-amber-50 text-amber-900 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-200'
    : 'border-slate-200 bg-slate-100/90 text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300';

  const Icon =
    badge.kind === 'errata'
      ? AlertTriangle
      : badge.kind === 'source-note'
      ? FileWarning
      : Info;

  return (
    <span
      className={`inline-flex items-start gap-1.5 rounded-md border ${
        compact ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs'
      } leading-snug ${containerClass}`}
    >
      <Icon className="h-3.5 w-3.5 mt-0.5 shrink-0" aria-hidden="true" />
      <span>
        <span className="font-semibold">{badge.label}</span>
        {badge.detail ? <span className="font-normal"> · {badge.detail}</span> : null}
      </span>
    </span>
  );
};
