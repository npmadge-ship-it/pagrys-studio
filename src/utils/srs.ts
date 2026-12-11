import type {
  FlashcardSrsRecord,
  SrsRating,
  SrsStatus,
} from '../types/study';

const DAY_MS = 24 * 60 * 60 * 1000;

export function createInitialSrs(now = new Date()): FlashcardSrsRecord {
  const iso = now.toISOString();
  return {
    status: 'new',
    ease: 2.5,
    intervalDays: 0,
    repetitions: 0,
    dueAt: iso,
    lastRating: 3,
    updatedAt: iso,
  };
}

/**
 * Algoritmo SM-2 / Leitner simplificado:
 * - 1 (Otra vez): reinicia repeticiones, intervalo 0 días (revisar hoy), estado 'review'
 * - 2 (Difícil): intervalo corto (1 día o 1.2x), reduce ease, estado 'review'
 * - 3 (Bien): progresión 1d -> 4d -> interval * ease, pasa a 'mastered' tras >= 2 repeticiones
 * - 4 (Fácil): progresión 3d -> 7d -> interval * ease * 1.3, pasa a 'mastered' inmediato
 */
export function computeNextSrs(
  prev: FlashcardSrsRecord | undefined,
  rating: SrsRating,
  now = new Date()
): FlashcardSrsRecord {
  const base = prev ?? createInitialSrs(now);
  let ease = base.ease;
  let repetitions = base.repetitions;
  let intervalDays = base.intervalDays;
  let status: SrsStatus = 'review';

  if (rating === 1) {
    repetitions = 0;
    intervalDays = 0;
    ease = Math.max(1.3, Number((ease - 0.2).toFixed(2)));
    status = 'review';
  } else if (rating === 2) {
    repetitions = Math.max(1, repetitions);
    intervalDays = Math.max(1, Math.round(intervalDays === 0 ? 1 : intervalDays * 1.2));
    ease = Math.max(1.3, Number((ease - 0.15).toFixed(2)));
    status = 'review';
  } else if (rating === 3) {
    repetitions += 1;
    if (repetitions === 1) {
      intervalDays = 1;
    } else if (repetitions === 2) {
      intervalDays = 4;
    } else {
      intervalDays = Math.round(intervalDays * ease);
    }
    status = repetitions >= 2 ? 'mastered' : 'review';
  } else {
    // rating === 4 (Fácil)
    repetitions += 1;
    ease = Math.min(3.0, Number((ease + 0.15).toFixed(2)));
    if (repetitions === 1) {
      intervalDays = 3;
    } else if (repetitions === 2) {
      intervalDays = 7;
    } else {
      intervalDays = Math.round(intervalDays * ease * 1.3);
    }
    status = 'mastered';
  }

  const dueDate = new Date(now.getTime() + intervalDays * DAY_MS);
  return {
    status,
    ease,
    intervalDays,
    repetitions,
    dueAt: dueDate.toISOString(),
    lastRating: rating,
    updatedAt: now.toISOString(),
  };
}

export function getEffectiveSrsStatus(
  record: FlashcardSrsRecord | undefined,
  now = new Date()
): SrsStatus {
  if (!record || record.status === 'new') return 'new';
  if (record.status === 'mastered') {
    const due = Date.parse(record.dueAt);
    if (!Number.isNaN(due) && due <= now.getTime()) {
      return 'review';
    }
    return 'mastered';
  }
  return 'review';
}

export function formatIntervalLabel(days: number): string {
  if (days <= 0) return 'Hoy';
  if (days === 1) return '1 día';
  return `${days} días`;
}
