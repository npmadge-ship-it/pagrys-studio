import type {
  ProgressExportPayload,
  StudyProgressState,
  ThemeMode,
} from '../types/study';

export const STORAGE_KEY = 'pagrys_studio_v1';

export function createDefaultState(): StudyProgressState {
  return {
    version: 1,
    theme: 'light',
    lastLocation: { view: 'dashboard' },
    completedModules: {},
    flashcards: {},
    traps: {},
    errorBank: {},
    quizHistory: [],
    mcqStats: {},
  };
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function sanitizeState(raw: unknown): StudyProgressState {
  const fallback = createDefaultState();
  if (!isPlainObject(raw)) return fallback;

  const theme: ThemeMode = raw.theme === 'dark' ? 'dark' : 'light';
  const lastLocation =
    isPlainObject(raw.lastLocation) && typeof raw.lastLocation.view === 'string'
      ? (raw.lastLocation as unknown as StudyProgressState['lastLocation'])
      : fallback.lastLocation;

  return {
    version: 1,
    theme,
    lastLocation,
    completedModules: isPlainObject(raw.completedModules)
      ? (raw.completedModules as StudyProgressState['completedModules'])
      : {},
    flashcards: isPlainObject(raw.flashcards)
      ? (raw.flashcards as StudyProgressState['flashcards'])
      : {},
    traps: isPlainObject(raw.traps)
      ? (raw.traps as StudyProgressState['traps'])
      : {},
    errorBank: isPlainObject(raw.errorBank)
      ? (raw.errorBank as StudyProgressState['errorBank'])
      : {},
    quizHistory: Array.isArray(raw.quizHistory)
      ? (raw.quizHistory as StudyProgressState['quizHistory']).slice(0, 100)
      : [],
    mcqStats: isPlainObject(raw.mcqStats)
      ? (raw.mcqStats as StudyProgressState['mcqStats'])
      : {},
  };
}

export function loadProgressState(): StudyProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed: unknown = JSON.parse(raw);
    return sanitizeState(parsed);
  } catch {
    return createDefaultState();
  }
}

export function saveProgressState(state: StudyProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Fallo silencioso ante cuota llena o navegación privada estricta
  }
}

export function buildExportPayload(state: StudyProgressState): ProgressExportPayload {
  return {
    app: 'PAGRYS Studio',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    state,
  };
}

export function formatExportFilename(now = new Date()): string {
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `pagrys-progreso-${yyyy}-${mm}-${dd}.json`;
}

export function validateImportJson(
  text: string
): { ok: true; state: StudyProgressState } | { ok: false; error: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return { ok: false, error: 'El archivo no contiene un JSON válido.' };
  }

  if (!isPlainObject(parsed)) {
    return { ok: false, error: 'Estructura JSON inválida: se esperaba un objeto raíz.' };
  }

  // Acepta formato envolvente oficial (ProgressExportPayload) o estado directo version: 1
  if (parsed.app === 'PAGRYS Studio' && parsed.schemaVersion === 1 && isPlainObject(parsed.state)) {
    if (parsed.state.version !== 1) {
      return { ok: false, error: 'Versión de esquema de progreso no soportada.' };
    }
    return { ok: true, state: sanitizeState(parsed.state) };
  }

  if (parsed.version === 1 && isPlainObject(parsed.completedModules)) {
    return { ok: true, state: sanitizeState(parsed) };
  }

  return {
    ok: false,
    error:
      'El JSON no corresponde a un respaldo válido de PAGRYS Studio (schemaVersion 1).',
  };
}
