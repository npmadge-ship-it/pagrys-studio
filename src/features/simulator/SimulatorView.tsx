import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Flag,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import type {
  CourseData,
  CourseId,
  CourseRegistryEntry,
  ErrorBankEntry,
  McqOptionKey,
  McqQuestion,
  QuizSessionSummary,
  TrapCase,
} from '../../types/study';
import { getCourseTheme } from '../../utils/courseTheme';
import { RichText } from '../../components/RichText';

interface SimulatorViewProps {
  registry: CourseRegistryEntry[];
  courses: CourseData[];
  initialCourseScope: string;
  initialMode?: 'practice' | 'exam' | 'errors';
  errorBank: Record<string, ErrorBankEntry>;
  onRecordMcq: (questionId: string, courseId: CourseId, isCorrect: boolean) => void;
  onRecordTrap: (trapId: string, courseId: CourseId, detected: boolean) => void;
  onSaveSession: (summary: QuizSessionSummary) => void;
}

function formatClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const SimulatorView: React.FC<SimulatorViewProps> = ({
  registry,
  courses,
  initialCourseScope,
  initialMode = 'practice',
  errorBank,
  onRecordMcq,
  onRecordTrap,
  onSaveSession,
}) => {
  const [mode, setMode] = useState<'practice' | 'exam' | 'errors'>(initialMode);
  const [courseScope, setCourseScope] = useState<string>(initialCourseScope || 'all');

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    setCourseScope(initialCourseScope || 'all');
  }, [initialCourseScope]);

  const allQuestions = useMemo(() => courses.flatMap((c) => c.mcqQuestions), [courses]);
  const allTraps = useMemo(() => courses.flatMap((c) => c.trapCases), [courses]);

  const scopedQuestions = useMemo(
    () =>
      allQuestions.filter((q) => (courseScope === 'all' ? true : q.courseId === courseScope)),
    [allQuestions, courseScope]
  );

  // ---------------- MODO PRÁCTICA ----------------
  const [pIdx, setPIdx] = useState(0);
  const [pSelected, setPSelected] = useState<McqOptionKey | null>(null);

  useEffect(() => {
    setPIdx(0);
    setPSelected(null);
  }, [courseScope, mode]);

  const currentPracticeQ = scopedQuestions[Math.min(pIdx, Math.max(0, scopedQuestions.length - 1))];
  const practiceTheme = getCourseTheme(currentPracticeQ?.courseId);
  const scopeTheme = getCourseTheme(courseScope === 'all' ? undefined : courseScope);
  const defaultTheme = getCourseTheme();

  const handlePracticeSelect = (key: McqOptionKey) => {
    if (!currentPracticeQ || pSelected !== null) return;
    setPSelected(key);
    onRecordMcq(currentPracticeQ.id, currentPracticeQ.courseId, key === currentPracticeQ.correctKey);
  };

  // ---------------- MODO EXAMEN CRONOMETRADO ----------------
  const [examActive, setExamActive] = useState(false);
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [examQuestions, setExamQuestions] = useState<McqQuestion[]>([]);
  const [examIdx, setExamIdx] = useState(0);
  const [examAnswers, setExamAnswers] = useState<Record<string, McqOptionKey>>({});
  const [examFlagged, setExamFlagged] = useState<Record<string, boolean>>({});
  const [examSeconds, setExamSeconds] = useState(0);
  const [examPaused, setExamPaused] = useState(false);
  const [examSize, setExamSize] = useState<number>(20);

  useEffect(() => {
    if (!examActive || examSubmitted || examPaused) return;
    const id = window.setInterval(() => {
      setExamSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [examActive, examSubmitted, examPaused]);

  const startExam = () => {
    const pool = [...scopedQuestions];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const chosen = pool.slice(0, Math.min(examSize, pool.length));
    setExamQuestions(chosen);
    setExamIdx(0);
    setExamAnswers({});
    setExamFlagged({});
    setExamSeconds(0);
    setExamPaused(false);
    setExamSubmitted(false);
    setExamActive(true);
  };

  const finishExam = () => {
    let correct = 0;
    const byCourse: Record<string, { total: number; correct: number }> = {};

    for (const q of examQuestions) {
      const chosen = examAnswers[q.id];
      const ok = chosen === q.correctKey;
      if (ok) correct += 1;
      if (!byCourse[q.courseId]) byCourse[q.courseId] = { total: 0, correct: 0 };
      byCourse[q.courseId].total += 1;
      if (ok) byCourse[q.courseId].correct += 1;
      onRecordMcq(q.id, q.courseId, ok);
    }

    onSaveSession({
      id: `sim-${Date.now()}`,
      date: new Date().toISOString(),
      mode: 'exam',
      courseScope: courseScope as CourseId | 'all',
      total: examQuestions.length,
      correct,
      durationSeconds: examSeconds,
      byCourse,
    });
    setExamSubmitted(true);
  };

  // ---------------- BANCO DE ERRORES ----------------
  const errorBankItems = useMemo(() => {
    const list: (
      | { entry: ErrorBankEntry; kind: 'mcq'; item: McqQuestion }
      | { entry: ErrorBankEntry; kind: 'trap'; item: TrapCase }
    )[] = [];
    for (const entry of Object.values(errorBank)) {
      if (courseScope !== 'all' && entry.courseId !== courseScope) continue;
      if (entry.kind === 'mcq') {
        const q = allQuestions.find((x) => x.id === entry.itemId);
        if (q) list.push({ entry, kind: 'mcq', item: q });
      } else {
        const t = allTraps.find((x) => x.id === entry.itemId);
        if (t) list.push({ entry, kind: 'trap', item: t });
      }
    }
    return list;
  }, [errorBank, courseScope, allQuestions, allTraps]);

  const [errIdx, setErrIdx] = useState(0);
  const [errSelected, setErrSelected] = useState<McqOptionKey | null>(null);
  const [errTrapRevealed, setErrTrapRevealed] = useState(false);

  const safeErrIdx = Math.min(errIdx, Math.max(0, errorBankItems.length - 1));
  const activeErrItem = errorBankItems[safeErrIdx];

  return (
    <div className="space-y-5 editorial-measure">
      <header className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
          Opción Múltiple (A/B/C/D) · Distractores 100% Fuente Base
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] dark:text-[#F1F5F9]">
          Simulador de Examen y Banco de Errores
        </h1>
        <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
          Toda pregunta o caso trampa fallado ingresa automáticamente al Banco de Errores y solo
          egresa tras <strong>2 aciertos consecutivos</strong>.
        </p>
      </header>

      {/* Selector de modo con tabs underline unificados (UI-03) */}
      <div
        role="tablist"
        aria-label="Modos del simulador"
        className="flex flex-wrap gap-1 border-b border-[#E2E8F0] dark:border-[#1F2937]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'practice'}
          onClick={() => setMode('practice')}
          className={`min-h-[42px] -mb-px px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors ${
            mode === 'practice'
              ? defaultTheme.tabActive
              : 'border-b-2 border-transparent text-[#64748B] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
          }`}
        >
          Modo Práctica
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'exam'}
          onClick={() => setMode('exam')}
          className={`min-h-[42px] -mb-px px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors ${
            mode === 'exam'
              ? defaultTheme.tabActive
              : 'border-b-2 border-transparent text-[#64748B] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
          }`}
        >
          Examen Cronometrado
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'errors'}
          onClick={() => {
            setMode('errors');
            setErrIdx(0);
            setErrSelected(null);
            setErrTrapRevealed(false);
          }}
          className={`inline-flex min-h-[42px] -mb-px items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors ${
            mode === 'errors'
              ? 'border-b-2 border-[#DC2626] text-[#DC2626] dark:border-red-400 dark:text-red-400'
              : 'border-b-2 border-transparent text-[#DC2626]/80 hover:text-[#DC2626] dark:text-red-400/80 dark:hover:text-red-300'
          }`}
        >
          <AlertCircle className="h-4 w-4" />
          Banco de Errores ({Object.keys(errorBank).length})
        </button>
      </div>

      {/* Filtro de curso por color de curso (UI-03) */}
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setCourseScope('all')}
          className={`min-h-[36px] rounded-lg border px-3 py-1 text-xs transition-colors ${
            courseScope === 'all'
              ? defaultTheme.filterActive
              : 'border-[#E2E8F0] bg-white font-medium text-[#334155] hover:bg-slate-50 dark:border-[#30363D] dark:bg-[#161B22] dark:text-[#CBD5E1] dark:hover:bg-[#1F2937]'
          }`}
        >
          Mixto SBS ({allQuestions.length})
        </button>
        {registry.map((r) => {
          const count = allQuestions.filter((q) => q.courseId === r.meta.id).length;
          const cTheme = getCourseTheme(r.meta.id);
          return (
            <button
              key={r.meta.id}
              type="button"
              disabled={count === 0}
              onClick={() => setCourseScope(r.meta.id)}
              className={`min-h-[36px] rounded-lg border px-3 py-1 text-xs disabled:opacity-40 transition-colors ${
                courseScope === r.meta.id
                  ? cTheme.filterActive
                  : 'border-[#E2E8F0] bg-white font-medium text-[#334155] hover:bg-slate-50 dark:border-[#30363D] dark:bg-[#161B22] dark:text-[#CBD5E1] dark:hover:bg-[#1F2937]'
              }`}
            >
              {r.meta.code} ({count})
            </button>
          );
        })}
      </div>

      {/* ================= PRÁCTICA ================= */}
      {mode === 'practice' && (
        <>
          {!currentPracticeQ ? (
            <div className="exec-card p-8 text-center text-sm text-[#64748B] dark:text-[#94A3B8]">
              No hay preguntas disponibles para este filtro.
            </div>
          ) : (
            <article className={`exec-card ${practiceTheme.cardTopBorder} p-5 sm:p-6 space-y-5`}>
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3 dark:border-[#1F2937]">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-md px-2 py-0.5 text-xs font-semibold ${practiceTheme.pill}`}
                  >
                    {currentPracticeQ.courseId.toUpperCase()}
                  </span>
                  <span className="legal-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                    {currentPracticeQ.id}
                  </span>
                  {currentPracticeQ.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-[#E2E8F0] px-2 py-0.5 text-[11px] font-medium text-[#475569] dark:border-[#30363D] dark:text-[#94A3B8]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span className="legal-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                  {pIdx + 1} / {scopedQuestions.length}
                </span>
              </div>

              <h2 className="text-base sm:text-lg font-semibold leading-relaxed text-[#0F172A] dark:text-[#F1F5F9]">
                <RichText text={currentPracticeQ.stem} />
              </h2>

              <div className="space-y-2.5">
                {currentPracticeQ.options.map((opt) => {
                  const isChosen = pSelected === opt.key;
                  const isCorrect = opt.key === currentPracticeQ.correctKey;
                  let style =
                    'border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] hover:border-slate-300 dark:border-[#30363D] dark:bg-[#0D1117]/60 dark:hover:bg-[#1F2937]';
                  if (pSelected !== null) {
                    if (isCorrect) {
                      style =
                        'border-emerald-400 bg-emerald-50 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-100';
                    } else if (isChosen) {
                      style =
                        'border-red-400 bg-red-50 text-red-950 dark:border-red-700 dark:bg-red-950/40 dark:text-red-100';
                    } else {
                      style =
                        'border-[#E2E8F0] bg-[#F8FAFC]/60 opacity-75 dark:border-[#1F2937] dark:bg-[#0D1117]/30';
                    }
                  }

                  return (
                    <button
                      key={opt.key}
                      type="button"
                      disabled={pSelected !== null}
                      onClick={() => handlePracticeSelect(opt.key)}
                      className={`w-full min-h-[48px] flex items-start gap-3 rounded-lg border p-3.5 text-left text-sm transition-colors ${style}`}
                    >
                      <span className="legal-mono font-bold shrink-0 mt-0.5">{opt.key})</span>
                      <span className="leading-relaxed">
                        <RichText text={opt.text} />
                      </span>
                    </button>
                  );
                })}
              </div>

              {pSelected !== null && (
                <div className="space-y-3 pt-2">
                  <div
                    className={`rounded-lg border p-4 space-y-2 ${
                      pSelected === currentPracticeQ.correctKey
                        ? 'border-emerald-200 bg-emerald-50/80 dark:border-emerald-900 dark:bg-emerald-950/30'
                        : 'border-red-200 bg-red-50/80 dark:border-red-900 dark:bg-red-950/30'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                      {pSelected === currentPracticeQ.correctKey ? (
                        <span className="inline-flex items-center gap-1.5 text-[#059669] dark:text-emerald-400">
                          <CheckCircle2 className="h-4 w-4" /> Veredicto: Correcto
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[#DC2626] dark:text-red-400">
                          <XCircle className="h-4 w-4" /> Incorrecto (respuesta correcta:{' '}
                          {currentPracticeQ.correctKey}) · Enviada al Banco de Errores
                        </span>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed text-[#0F172A] dark:text-[#F1F5F9]">
                      <RichText text={currentPracticeQ.explanation} />
                    </p>
                    <div className="legal-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                      Sustento: {currentPracticeQ.sourceRef}
                    </div>
                  </div>

                  {/* Por qué fallan los distractores */}
                  <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#1F2937] dark:bg-[#0D1117]/70 space-y-2">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                      Análisis de alternativas (por qué fallan los distractores)
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#334155] dark:text-[#CBD5E1]">
                      {(['A', 'B', 'C', 'D'] as McqOptionKey[]).map((k) => (
                        <li key={k} className="flex items-start gap-2">
                          <span
                            className={`legal-mono font-bold shrink-0 ${
                              k === currentPracticeQ.correctKey
                                ? 'text-[#059669] dark:text-emerald-400'
                                : 'text-[#64748B]'
                            }`}
                          >
                            {k}:
                          </span>
                          <span>
                            <RichText text={currentPracticeQ.distractorNotes[k]} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-3 border-t border-[#E2E8F0] dark:border-[#1F2937]">
                <button
                  type="button"
                  disabled={pIdx === 0}
                  onClick={() => {
                    setPIdx((i) => Math.max(0, i - 1));
                    setPSelected(null);
                  }}
                  className="min-h-[42px] rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-medium text-[#334155] hover:bg-slate-50 disabled:opacity-40 dark:border-[#30363D] dark:bg-[#0D1117]/60 dark:text-[#CBD5E1]"
                >
                  Anterior
                </button>
                <button
                  type="button"
                  disabled={pIdx >= scopedQuestions.length - 1}
                  onClick={() => {
                    setPIdx((i) => Math.min(scopedQuestions.length - 1, i + 1));
                    setPSelected(null);
                  }}
                  className={`min-h-[42px] rounded-lg px-4 py-2 text-xs font-semibold disabled:opacity-40 transition-colors ${practiceTheme.solidButton}`}
                >
                  Siguiente pregunta
                </button>
              </div>
            </article>
          )}
        </>
      )}

      {/* ================= EXAMEN CRONOMETRADO ================= */}
      {mode === 'exam' && (
        <div className="exec-card p-5 sm:p-6 space-y-5">
          {!examActive ? (
            <div className="space-y-4">
              <h2 className="text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#F1F5F9]">
                Configurar Examen Cronometrado
              </h2>
              <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
                Sin pistas inmediatas. Puedes pausar el reloj, marcar preguntas para revisar y al
                finalizar obtendrás el reporte desglosado por curso.
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                  Cantidad de preguntas:
                </span>
                {[10, 20, 40, scopedQuestions.length]
                  .filter(
                    (v, idx, arr) => v > 0 && v <= scopedQuestions.length && arr.indexOf(v) === idx
                  )
                  .map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setExamSize(sz)}
                      className={`legal-mono min-h-[38px] rounded-lg border px-3 py-1.5 text-xs transition-colors ${
                        examSize === sz
                          ? scopeTheme.filterActive
                          : 'border-[#E2E8F0] bg-white font-medium text-[#334155] hover:bg-slate-50 dark:border-[#30363D] dark:bg-[#0D1117]/60 dark:text-[#CBD5E1]'
                      }`}
                    >
                      {sz} preguntas
                    </button>
                  ))}
              </div>
              <button
                type="button"
                disabled={scopedQuestions.length === 0}
                onClick={startExam}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${scopeTheme.solidButton}`}
              >
                <Play className="h-4 w-4" /> Iniciar Examen Cronometrado
              </button>
            </div>
          ) : examSubmitted ? (
            <div className="space-y-5">
              {(() => {
                const correctCount = examQuestions.filter(
                  (q) => examAnswers[q.id] === q.correctKey
                ).length;
                const pct = examQuestions.length
                  ? Math.round((correctCount / examQuestions.length) * 100)
                  : 0;
                const breakdown = examQuestions.reduce<
                  Record<string, { total: number; correct: number }>
                >((acc, q) => {
                  if (!acc[q.courseId]) acc[q.courseId] = { total: 0, correct: 0 };
                  acc[q.courseId].total += 1;
                  if (examAnswers[q.id] === q.correctKey) acc[q.courseId].correct += 1;
                  return acc;
                }, {});

                return (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4 dark:border-[#1F2937]">
                      <div>
                        <h2 className="text-xl font-bold tracking-tight text-[#0F172A] dark:text-[#F1F5F9]">
                          Resultado del Simulacro
                        </h2>
                        <p className="legal-mono text-xs text-[#64748B] dark:text-[#94A3B8] mt-1">
                          Tiempo empleado: {formatClock(examSeconds)}
                        </p>
                      </div>
                      <div className="text-right">
                        <div
                          className={`legal-mono text-3xl font-bold ${
                            pct >= 70
                              ? 'text-[#059669] dark:text-emerald-400'
                              : 'text-[#DC2626] dark:text-red-400'
                          }`}
                        >
                          {pct}%
                        </div>
                        <div className="legal-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                          {correctCount} / {examQuestions.length} correctas
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {Object.entries(breakdown).map(([cid, stat]) => {
                        const cTheme = getCourseTheme(cid);
                        return (
                          <div
                            key={cid}
                            className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 dark:border-[#1F2937] dark:bg-[#0D1117]/60 flex items-center justify-between"
                          >
                            <span className={`rounded px-2 py-0.5 text-xs font-bold ${cTheme.chip}`}>
                              {cid.toUpperCase()}
                            </span>
                            <span className="legal-mono text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                              {stat.correct}/{stat.total} (
                              {Math.round((stat.correct / stat.total) * 100)}%)
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="space-y-3">
                      <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                        Revisión detallada
                      </h3>
                      {examQuestions.map((q, idx) => {
                        const ans = examAnswers[q.id];
                        const ok = ans === q.correctKey;
                        return (
                          <div
                            key={q.id}
                            className={`rounded-lg border p-3.5 text-sm space-y-1.5 ${
                              ok
                                ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-900/60 dark:bg-emerald-950/20'
                                : 'border-red-200 bg-red-50/50 dark:border-red-900/60 dark:bg-red-950/20'
                            }`}
                          >
                            <div className="font-medium text-[#0F172A] dark:text-[#F1F5F9]">
                              <span className="legal-mono mr-1.5">{idx + 1}.</span>
                              <RichText text={q.stem} />
                            </div>
                            <div className="legal-mono text-xs">
                              Tu respuesta: <strong>{ans ?? 'Sin responder'}</strong> · Correcta:{' '}
                              <strong className="text-[#059669] dark:text-emerald-400">
                                {q.correctKey}
                              </strong>
                            </div>
                            <p className="text-xs text-[#334155] dark:text-[#CBD5E1]">
                              <RichText text={q.explanation} />{' '}
                              <span className="legal-mono text-[#64748B]">({q.sourceRef})</span>
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => setExamActive(false)}
                      className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold ${defaultTheme.solidButton}`}
                    >
                      <RotateCcw className="h-4 w-4" /> Nuevo Simulacro
                    </button>
                  </>
                );
              })()}
            </div>
          ) : (
            (() => {
              const q = examQuestions[examIdx];
              if (!q) return null;
              const chosen = examAnswers[q.id];
              const isFlagged = Boolean(examFlagged[q.id]);
              const qTheme = getCourseTheme(q.courseId);
              return (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3 dark:border-[#1F2937]">
                    <div className="flex items-center gap-2">
                      <span className="legal-mono text-xs font-semibold text-[#334155] dark:text-[#CBD5E1]">
                        Pregunta {examIdx + 1} / {examQuestions.length}
                      </span>
                      <span className={`rounded px-2 py-0.5 text-xs font-bold ${qTheme.chip}`}>
                        {q.courseId.toUpperCase()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="legal-mono inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-[#0F172A] dark:bg-[#0D1117] dark:text-[#F1F5F9]">
                        <Clock className="h-3.5 w-3.5" />
                        {formatClock(examSeconds)}
                      </span>
                      <button
                        type="button"
                        onClick={() => setExamPaused((p) => !p)}
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 text-xs font-medium text-[#334155] hover:bg-slate-50 dark:border-[#30363D] dark:bg-[#0D1117]/60 dark:text-[#CBD5E1]"
                      >
                        {examPaused ? (
                          <Play className="h-3.5 w-3.5" />
                        ) : (
                          <Pause className="h-3.5 w-3.5" />
                        )}
                        {examPaused ? 'Reanudar' : 'Pausar'}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setExamFlagged((f) => ({ ...f, [q.id]: !f[q.id] }))
                        }
                        className={`inline-flex min-h-[36px] items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium ${
                          isFlagged
                            ? 'border-amber-400 bg-amber-50 text-[#D97706] dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
                            : 'border-[#E2E8F0] bg-white text-[#475569] dark:border-[#30363D] dark:bg-[#0D1117]/60 dark:text-[#94A3B8]'
                        }`}
                      >
                        <Flag className="h-3.5 w-3.5" />
                        {isFlagged ? 'Marcada' : 'Revisar'}
                      </button>
                    </div>
                  </div>

                  {/* Mapa rápido de preguntas */}
                  <div className="flex flex-wrap gap-1.5">
                    {examQuestions.map((eq, i) => {
                      const answered = Boolean(examAnswers[eq.id]);
                      const flagged = Boolean(examFlagged[eq.id]);
                      return (
                        <button
                          key={eq.id}
                          type="button"
                          onClick={() => setExamIdx(i)}
                          className={`legal-mono h-8 w-8 rounded text-xs font-semibold border transition-colors ${
                            i === examIdx
                              ? defaultTheme.filterActive
                              : flagged
                              ? 'border-amber-400 bg-amber-50 text-[#D97706] dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
                              : answered
                              ? 'border-emerald-300 bg-emerald-50 text-[#059669] dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300'
                              : 'border-[#E2E8F0] bg-white text-[#475569] dark:border-[#30363D] dark:bg-[#0D1117]/60 dark:text-[#94A3B8]'
                          }`}
                        >
                          {i + 1}
                        </button>
                      );
                    })}
                  </div>

                  <h2 className="text-base sm:text-lg font-semibold leading-relaxed text-[#0F172A] dark:text-[#F1F5F9]">
                    <RichText text={q.stem} />
                  </h2>

                  <div className="space-y-2.5">
                    {q.options.map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() =>
                          setExamAnswers((prev) => ({ ...prev, [q.id]: opt.key }))
                        }
                        className={`w-full min-h-[48px] flex items-start gap-3 rounded-lg border p-3.5 text-left text-sm transition-colors ${
                          chosen === opt.key
                            ? qTheme.filterActive
                            : 'border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] dark:border-[#30363D] dark:bg-[#0D1117]/60 dark:hover:bg-[#1F2937]'
                        }`}
                      >
                        <span className="legal-mono font-bold shrink-0 mt-0.5">{opt.key})</span>
                        <span>
                          <RichText text={opt.text} />
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#E2E8F0] dark:border-[#1F2937]">
                    <button
                      type="button"
                      disabled={examIdx === 0}
                      onClick={() => setExamIdx((i) => Math.max(0, i - 1))}
                      className="min-h-[42px] rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-medium text-[#334155] disabled:opacity-40 dark:border-[#30363D] dark:bg-[#0D1117]/60 dark:text-[#CBD5E1]"
                    >
                      Anterior
                    </button>
                    <div className="flex items-center gap-2">
                      {examIdx < examQuestions.length - 1 ? (
                        <button
                          type="button"
                          onClick={() => setExamIdx((i) => i + 1)}
                          className={`min-h-[42px] rounded-lg px-4 py-2 text-xs font-semibold ${defaultTheme.solidButton}`}
                        >
                          Siguiente
                        </button>
                      ) : null}
                      <button
                        type="button"
                        onClick={finishExam}
                        className="min-h-[42px] rounded-lg bg-[#059669] px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                      >
                        Finalizar y Calificar ({Object.keys(examAnswers).length}/
                        {examQuestions.length})
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()
          )}
        </div>
      )}

      {/* ================= BANCO DE ERRORES ================= */}
      {mode === 'errors' && (
        <div className="space-y-4">
          {errorBankItems.length === 0 ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/75 p-8 text-center dark:border-emerald-900/60 dark:bg-emerald-950/20 space-y-2">
              <CheckCircle2 className="h-8 w-8 mx-auto text-[#059669] dark:text-emerald-400" />
              <h2 className="text-base font-semibold text-emerald-950 dark:text-emerald-100">
                Banco de Errores limpio
              </h2>
              <p className="text-sm text-emerald-800 dark:text-emerald-300">
                No tienes preguntas ni casos trampa pendientes de corrección en este filtro.
              </p>
            </div>
          ) : activeErrItem ? (
            <article className="exec-card border-t-[3px] border-t-[#DC2626] dark:border-t-red-500 p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3 dark:border-[#1F2937]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-red-100 px-2 py-0.5 text-xs font-semibold text-[#DC2626] dark:bg-red-950/60 dark:text-red-300">
                    {activeErrItem.kind === 'mcq' ? 'Pregunta MCQ' : 'Caso Trampa'} ·{' '}
                    {activeErrItem.entry.courseId.toUpperCase()}
                  </span>
                  <span className="legal-mono rounded-md bg-amber-100 px-2 py-0.5 text-xs font-semibold text-[#D97706] dark:bg-amber-950/50 dark:text-amber-300">
                    Racha para egresar: {activeErrItem.entry.consecutiveCorrect}/2
                  </span>
                </div>
                <span className="legal-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                  {safeErrIdx + 1} / {errorBankItems.length}
                </span>
              </div>

              {activeErrItem.kind === 'mcq' ? (
                <div className="space-y-4">
                  <h2 className="text-base sm:text-lg font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                    <RichText text={activeErrItem.item.stem} />
                  </h2>
                  <div className="space-y-2">
                    {activeErrItem.item.options.map((opt) => {
                      const chosen = errSelected === opt.key;
                      const isCorrect = opt.key === activeErrItem.item.correctKey;
                      let cls =
                        'border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] dark:border-[#30363D] dark:bg-[#0D1117]/60 dark:hover:bg-[#1F2937]';
                      if (errSelected !== null) {
                        if (isCorrect)
                          cls =
                            'border-emerald-400 bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-950/40';
                        else if (chosen)
                          cls = 'border-red-400 bg-red-50 dark:border-red-700 dark:bg-red-950/40';
                      }
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          disabled={errSelected !== null}
                          onClick={() => {
                            setErrSelected(opt.key);
                          }}
                          className={`w-full min-h-[46px] flex items-start gap-3 rounded-lg border p-3 text-left text-sm ${cls}`}
                        >
                          <span className="legal-mono font-bold">{opt.key})</span>
                          <span>
                            <RichText text={opt.text} />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {errSelected !== null && (
                    <div className="space-y-3">
                      <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-sm dark:border-[#1F2937] dark:bg-[#0D1117]/70">
                        <RichText text={activeErrItem.item.explanation} />
                        <div className="legal-mono text-xs text-[#64748B] mt-1">
                          Sustento: {activeErrItem.item.sourceRef}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const ok = errSelected === activeErrItem.item.correctKey;
                          onRecordMcq(activeErrItem.item.id, activeErrItem.item.courseId, ok);
                          setErrSelected(null);
                          setErrIdx((i) =>
                            errorBankItems.length <= 1 ? 0 : (i + 1) % errorBankItems.length
                          );
                        }}
                        className={`min-h-[44px] rounded-lg px-4 py-2 text-sm font-semibold ${defaultTheme.solidButton}`}
                      >
                        Registrar intento y continuar
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]">
                    <ShieldAlert className="h-4 w-4 text-[#DC2626]" />
                    {activeErrItem.item.title}
                  </div>
                  <p className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-sm dark:border-[#1F2937] dark:bg-[#0D1117]/70">
                    <RichText text={activeErrItem.item.situation} />
                  </p>
                  {!errTrapRevealed ? (
                    <button
                      type="button"
                      onClick={() => setErrTrapRevealed(true)}
                      className={`min-h-[44px] rounded-lg px-4 py-2 text-sm font-semibold ${defaultTheme.solidButton}`}
                    >
                      Revelar análisis
                    </button>
                  ) : (
                    <div className="space-y-3">
                      <div className="rounded-lg border border-red-200 bg-red-50/70 p-3.5 text-sm dark:border-red-900/70 dark:bg-red-950/30">
                        <strong className="text-[#DC2626] dark:text-red-400">Error común: </strong>
                        <RichText text={activeErrItem.item.commonError} />
                      </div>
                      <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3.5 text-sm dark:border-emerald-900/70 dark:bg-emerald-950/30">
                        <strong className="text-[#059669] dark:text-emerald-400">
                          Respuesta correcta:{' '}
                        </strong>
                        <RichText text={activeErrItem.item.correctAnswer} />
                        <div className="legal-mono text-xs mt-1 text-emerald-800 dark:text-emerald-300">
                          Sustento: {activeErrItem.item.sourceRef}
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            onRecordTrap(
                              activeErrItem.item.id,
                              activeErrItem.item.courseId,
                              false
                            );
                            setErrTrapRevealed(false);
                          }}
                          className="min-h-[44px] rounded-lg border border-red-300 bg-red-50 px-4 py-2 text-sm font-semibold text-[#DC2626] dark:border-red-800 dark:bg-red-950/40 dark:text-red-300"
                        >
                          Volví a caer (reinicia racha 0/2)
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onRecordTrap(
                              activeErrItem.item.id,
                              activeErrItem.item.courseId,
                              true
                            );
                            setErrTrapRevealed(false);
                          }}
                          className="min-h-[44px] rounded-lg bg-[#059669] px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                        >
                          La detecté bien (+1 racha)
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </article>
          ) : null}
        </div>
      )}
    </div>
  );
};
