import type { CourseId, ErrorBankEntry } from '../types/study';

/**
 * Transición determinística del Banco de Errores:
 * - Fallo (isCorrect = false): ingresa al banco o reinicia racha a 0 (incrementa wrongCount).
 * - Acierto (isCorrect = true) estando en el banco:
 *   - streak 0 -> 1 (permanece en el banco)
 *   - streak 1 -> 2 (egresa automáticamente del banco)
 * - Acierto sin estar en el banco: sin cambios.
 */
export function applyErrorBankOutcome(
  bank: Record<string, ErrorBankEntry>,
  params: {
    itemId: string;
    kind: 'mcq' | 'trap';
    courseId: CourseId;
    isCorrect: boolean;
    nowIso?: string;
  }
): Record<string, ErrorBankEntry> {
  const { itemId, kind, courseId, isCorrect } = params;
  const nowIso = params.nowIso ?? new Date().toISOString();
  const next = { ...bank };
  const existing = next[itemId];

  if (!isCorrect) {
    next[itemId] = {
      itemId,
      kind,
      courseId,
      consecutiveCorrect: 0,
      wrongCount: (existing?.wrongCount ?? 0) + 1,
      lastWrongAt: nowIso,
      lastReviewedAt: nowIso,
    };
  } else if (existing) {
    const streak = existing.consecutiveCorrect + 1;
    if (streak >= 2) {
      delete next[itemId];
    } else {
      next[itemId] = {
        ...existing,
        consecutiveCorrect: streak,
        lastReviewedAt: nowIso,
      };
    }
  }

  return next;
}
