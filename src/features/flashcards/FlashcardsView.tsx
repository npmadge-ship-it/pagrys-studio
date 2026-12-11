import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';
import type {
  CourseData,
  CourseRegistryEntry,
  FlashcardSrsRecord,
  SrsRating,
  SrsStatus,
  StudyTag,
} from '../../types/study';
import { RichText } from '../../components/RichText';
import { formatIntervalLabel, getEffectiveSrsStatus } from '../../utils/srs';

interface FlashcardsViewProps {
  registry: CourseRegistryEntry[];
  courses: CourseData[];
  initialCourseScope: string;
  initialItemId?: string;
  progress: Record<string, FlashcardSrsRecord>;
  onRate: (cardId: string, rating: SrsRating) => void;
}

const TAGS: ('ALL' | StudyTag)[] = ['ALL', 'Plazos', 'Cifras/UIT', 'Normativa', 'Conceptos'];

const STATUS_FILTERS: { value: 'all' | SrsStatus; label: string }[] = [
  { value: 'all', label: 'Todas' },
  { value: 'new', label: 'Nuevas' },
  { value: 'review', label: 'Por repasar' },
  { value: 'mastered', label: 'Dominadas' },
];

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  registry,
  courses,
  initialCourseScope,
  initialItemId,
  progress,
  onRate,
}) => {
  const [courseScope, setCourseScope] = useState<string>(initialCourseScope || 'all');
  const [tagFilter, setTagFilter] = useState<'ALL' | StudyTag>('ALL');
  const [statusFilter, setStatusFilter] = useState<'all' | SrsStatus>('all');
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setCourseScope(initialCourseScope || 'all');
  }, [initialCourseScope]);

  const allCards = useMemo(() => courses.flatMap((c) => c.flashcards), [courses]);

  const filteredCards = useMemo(() => {
    return allCards.filter((fc) => {
      if (courseScope !== 'all' && fc.courseId !== courseScope) return false;
      if (tagFilter !== 'ALL' && !fc.tags.includes(tagFilter)) return false;
      const st = getEffectiveSrsStatus(progress[fc.id]);
      if (statusFilter !== 'all' && st !== statusFilter) return false;
      return true;
    });
  }, [allCards, courseScope, tagFilter, statusFilter, progress]);

  useEffect(() => {
    if (initialItemId) {
      const found = filteredCards.findIndex((c) => c.id === initialItemId);
      if (found >= 0) {
        setIndex(found);
        setFlipped(false);
        return;
      }
    }
    setIndex(0);
    setFlipped(false);
  }, [courseScope, tagFilter, statusFilter, initialItemId, filteredCards.length]);

  const safeIndex = Math.min(index, Math.max(0, filteredCards.length - 1));
  const currentCard = filteredCards[safeIndex];
  const currentRecord = currentCard ? progress[currentCard.id] : undefined;
  const currentStatus = currentCard ? getEffectiveSrsStatus(currentRecord) : 'new';

  const handleRate = (rating: SrsRating) => {
    if (!currentCard) return;
    onRate(currentCard.id, rating);
    setFlipped(false);
    if (safeIndex < filteredCards.length - 1) {
      setIndex((i) => i + 1);
    } else {
      setIndex(0);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (!currentCard) return;

      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((v) => !v);
      } else if (flipped && ['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault();
        handleRate(Number(e.key) as SrsRating);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const counts = useMemo(() => {
    let n = 0;
    let r = 0;
    let m = 0;
    for (const c of allCards) {
      if (courseScope !== 'all' && c.courseId !== courseScope) continue;
      const st = getEffectiveSrsStatus(progress[c.id]);
      if (st === 'new') n++;
      else if (st === 'review') r++;
      else m++;
    }
    return { new: n, review: r, mastered: m };
  }, [allCards, courseScope, progress]);

  return (
    <div className="space-y-6 editorial-measure">
      <header className="space-y-1.5">
        <p className="legal-mono text-xs font-semibold uppercase tracking-wider text-[#1E3A8A] dark:text-[#60A5FA]">
          Repetición Espaciada SM-2 / Leitner
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Flashcards Oficiales
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Tarjetas literales del compendio. Usa <kbd className="legal-mono rounded border border-slate-300 px-1.5 py-0.5 text-xs dark:border-slate-700">Espacio</kbd> para voltear y{' '}
          <kbd className="legal-mono rounded border border-slate-300 px-1.5 py-0.5 text-xs dark:border-slate-700">1–4</kbd> para calificar retención.
        </p>
      </header>

      {/* Resumen de estados */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-[#111827]">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Nuevas
          </div>
          <div className="legal-mono text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
            {counts.new}
          </div>
        </div>
        <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-3 dark:border-amber-900/60 dark:bg-amber-950/20">
          <div className="text-[11px] uppercase tracking-wider text-[#D97706] dark:text-amber-400">
            Por repasar
          </div>
          <div className="legal-mono text-xl font-bold text-[#D97706] dark:text-amber-300 mt-0.5">
            {counts.review}
          </div>
        </div>
        <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-3 dark:border-emerald-900/60 dark:bg-emerald-950/20">
          <div className="text-[11px] uppercase tracking-wider text-[#059669] dark:text-emerald-400">
            Dominadas
          </div>
          <div className="legal-mono text-xl font-bold text-[#059669] dark:text-emerald-300 mt-0.5">
            {counts.mastered}
          </div>
        </div>
      </div>

      {/* Filtros de curso, etiqueta y estado */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setCourseScope('all')}
            className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-medium ${
              courseScope === 'all'
                ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white dark:border-[#60A5FA] dark:bg-[#60A5FA] dark:text-slate-950'
                : 'border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300'
            }`}
          >
            Todos ({allCards.length})
          </button>
          {registry.map((r) => {
            const cCount = allCards.filter((fc) => fc.courseId === r.meta.id).length;
            return (
              <button
                key={r.meta.id}
                type="button"
                disabled={cCount === 0}
                onClick={() => setCourseScope(r.meta.id)}
                className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-medium disabled:opacity-40 ${
                  courseScope === r.meta.id
                    ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white dark:border-[#60A5FA] dark:bg-[#60A5FA] dark:text-slate-950'
                    : 'border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300'
                }`}
              >
                {r.meta.code} ({cCount})
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setTagFilter(tag)}
                className={`min-h-[36px] rounded-md px-2.5 py-1 text-xs font-medium ${
                  tagFilter === tag
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                    : 'border border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300'
                }`}
              >
                {tag === 'ALL' ? 'Todas las etiquetas' : tag}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1">
            {STATUS_FILTERS.map((sf) => (
              <button
                key={sf.value}
                type="button"
                onClick={() => setStatusFilter(sf.value)}
                className={`min-h-[36px] rounded-md px-2.5 py-1 text-xs font-medium ${
                  statusFilter === sf.value
                    ? 'bg-[#1E3A8A]/10 text-[#1E3A8A] font-semibold dark:bg-[#60A5FA]/20 dark:text-[#60A5FA]'
                    : 'text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                }`}
              >
                {sf.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tarjeta interactiva */}
      {!currentCard ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-400">
          No hay flashcards que coincidan con este filtro.
        </div>
      ) : (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-[#111827] min-h-[290px] flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                <span className="legal-mono rounded bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                  {currentCard.courseId.toUpperCase()} · #{currentCard.number}
                </span>
                {currentCard.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-slate-200 px-2 py-0.5 text-[11px] text-slate-600 dark:border-slate-700 dark:text-slate-400"
                  >
                    {t}
                  </span>
                ))}
                <span
                  className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                    currentStatus === 'mastered'
                      ? 'bg-emerald-100 text-[#059669] dark:bg-emerald-950/60 dark:text-emerald-300'
                      : currentStatus === 'review'
                      ? 'bg-amber-100 text-[#D97706] dark:bg-amber-950/60 dark:text-amber-300'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  {currentStatus === 'mastered'
                    ? `Dominada (${formatIntervalLabel(currentRecord?.intervalDays ?? 1)})`
                    : currentStatus === 'review'
                    ? 'Por repasar'
                    : 'Nueva'}
                </span>
              </div>
              <span className="legal-mono text-xs text-slate-500 dark:text-slate-400">
                {safeIndex + 1} / {filteredCards.length}
              </span>
            </div>

            <div className="py-6 space-y-5">
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Pregunta
                </span>
                <h2 className="text-base sm:text-lg font-semibold leading-relaxed text-slate-900 dark:text-slate-50">
                  <RichText text={currentCard.question} />
                </h2>
              </div>

              {flipped && (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/70 dark:bg-emerald-950/25 space-y-2.5">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#059669] dark:text-emerald-400">
                    Respuesta exacta
                  </span>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-slate-900 dark:text-slate-100">
                    <RichText text={currentCard.answer} />
                  </p>
                  <div className="legal-mono pt-2 border-t border-emerald-200/70 dark:border-emerald-800/60 text-xs text-emerald-900 dark:text-emerald-300">
                    Sustento: {currentCard.sourceRef}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-2">
              {!flipped ? (
                <button
                  type="button"
                  onClick={() => setFlipped(true)}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#1E3A8A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#172554] dark:bg-[#60A5FA] dark:text-slate-950 dark:hover:bg-blue-400 transition-colors"
                >
                  <RotateCw className="h-4 w-4" />
                  Mostrar respuesta (Espacio)
                </button>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => handleRate(1)}
                    className="min-h-[48px] rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-xs sm:text-sm font-semibold text-[#DC2626] hover:bg-red-100 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300"
                  >
                    <span className="legal-mono block text-[10px] opacity-75">[1] Hoy</span>
                    Otra vez
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRate(2)}
                    className="min-h-[48px] rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs sm:text-sm font-semibold text-[#D97706] hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
                  >
                    <span className="legal-mono block text-[10px] opacity-75">[2] 1 día</span>
                    Difícil
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRate(3)}
                    className="min-h-[48px] rounded-lg border border-blue-300 bg-blue-50 px-3 py-2 text-xs sm:text-sm font-semibold text-[#1E3A8A] hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/40 dark:text-[#60A5FA]"
                  >
                    <span className="legal-mono block text-[10px] opacity-75">[3] Repaso</span>
                    Bien
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRate(4)}
                    className="min-h-[48px] rounded-lg bg-[#059669] px-3 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-700"
                  >
                    <span className="legal-mono block text-[10px] opacity-85">[4] Dominada</span>
                    Fácil
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button
              type="button"
              disabled={safeIndex === 0}
              onClick={() => {
                setIndex((i) => Math.max(0, i - 1));
                setFlipped(false);
              }}
              className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 disabled:opacity-40 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300"
            >
              <ChevronLeft className="h-4 w-4" /> Anterior
            </button>
            <button
              type="button"
              disabled={safeIndex >= filteredCards.length - 1}
              onClick={() => {
                setIndex((i) => Math.min(filteredCards.length - 1, i + 1));
                setFlipped(false);
              }}
              className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 disabled:opacity-40 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300"
            >
              Siguiente <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
