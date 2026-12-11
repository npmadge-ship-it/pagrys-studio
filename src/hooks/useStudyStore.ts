import { useCallback, useEffect, useState } from 'react';
import type {
  CourseId,
  NavigationTarget,
  QuizSessionSummary,
  SrsRating,
  StudyProgressState,
  ThemeMode,
} from '../types/study';
import { applyErrorBankOutcome } from '../utils/errorBank';
import { computeNextSrs } from '../utils/srs';
import {
  buildExportPayload,
  createDefaultState,
  formatExportFilename,
  loadProgressState,
  saveProgressState,
  validateImportJson,
} from '../utils/storage';

export function useStudyStore() {
  const [state, setState] = useState<StudyProgressState>(() => loadProgressState());

  useEffect(() => {
    saveProgressState(state);
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  const setTheme = useCallback((theme: ThemeMode) => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const recordLocation = useCallback((target: NavigationTarget) => {
    if (target.view === 'dashboard') return;
    setState((prev) => ({ ...prev, lastLocation: target }));
  }, []);

  const toggleModuleComplete = useCallback((moduleId: string) => {
    setState((prev) => {
      const next = { ...prev.completedModules };
      if (next[moduleId]) {
        delete next[moduleId];
      } else {
        next[moduleId] = true;
      }
      return { ...prev, completedModules: next };
    });
  }, []);

  const rateFlashcard = useCallback((cardId: string, rating: SrsRating) => {
    setState((prev) => ({
      ...prev,
      flashcards: {
        ...prev.flashcards,
        [cardId]: computeNextSrs(prev.flashcards[cardId], rating),
      },
    }));
  }, []);

  const recordTrapOutcome = useCallback(
    (trapId: string, courseId: CourseId, detected: boolean) => {
      const nowIso = new Date().toISOString();
      setState((prev) => {
        const prevTrap = prev.traps[trapId];
        const nextTraps = {
          ...prev.traps,
          [trapId]: {
            status: detected ? ('detected' as const) : ('trapped' as const),
            attempts: (prevTrap?.attempts ?? 0) + 1,
            updatedAt: nowIso,
          },
        };

        return {
          ...prev,
          traps: nextTraps,
          errorBank: applyErrorBankOutcome(prev.errorBank, {
            itemId: trapId,
            kind: 'trap',
            courseId,
            isCorrect: detected,
            nowIso,
          }),
        };
      });
    },
    []
  );

  const recordMcqAnswer = useCallback(
    (questionId: string, courseId: CourseId, isCorrect: boolean) => {
      const nowIso = new Date().toISOString();
      setState((prev) => {
        const prevStat = prev.mcqStats[questionId];
        const nextMcqStats = {
          ...prev.mcqStats,
          [questionId]: {
            courseId,
            attempts: (prevStat?.attempts ?? 0) + 1,
            correct: (prevStat?.correct ?? 0) + (isCorrect ? 1 : 0),
            lastCorrect: isCorrect,
          },
        };

        return {
          ...prev,
          mcqStats: nextMcqStats,
          errorBank: applyErrorBankOutcome(prev.errorBank, {
            itemId: questionId,
            kind: 'mcq',
            courseId,
            isCorrect,
            nowIso,
          }),
        };
      });
    },
    []
  );

  const addQuizSession = useCallback((summary: QuizSessionSummary) => {
    setState((prev) => ({
      ...prev,
      quizHistory: [summary, ...prev.quizHistory].slice(0, 100),
    }));
  }, []);

  const exportProgress = useCallback(() => {
    const payload = buildExportPayload(state);
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = formatExportFilename();
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [state]);

  const importProgress = useCallback(
    (jsonText: string): { ok: true } | { ok: false; error: string } => {
      const result = validateImportJson(jsonText);
      if (!result.ok) return result;
      setState(result.state);
      return { ok: true };
    },
    []
  );

  const resetProgress = useCallback(() => {
    setState((prev) => ({
      ...createDefaultState(),
      theme: prev.theme,
    }));
  }, []);

  return {
    state,
    setTheme,
    toggleTheme,
    recordLocation,
    toggleModuleComplete,
    rateFlashcard,
    recordTrapOutcome,
    recordMcqAnswer,
    addQuizSession,
    exportProgress,
    importProgress,
    resetProgress,
  };
}
