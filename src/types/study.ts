/**
 * PAGRYS Studio (ESSEG – APECOSE · Preparación SBS)
 * Contratos de datos estrictos y extensibles (Cursos 1..N).
 *
 * Regla de inmutabilidad:
 * Todos los identificadores (CourseId, ModuleId, Flashcard.id, TrapCase.id,
 * McqQuestion.id, MandatoryInsurance.id, MasterFactRow.id) son IDs semánticos
 * estables (ej. "c1-fc-01", "c2-trap-05", "c4-seg-28"), nunca índices numéricos.
 */

export type CoreCourseId = 'c1' | 'c2' | 'c3' | 'c4' | 'c5';
/** Extensible a futuros cursos (c6, c7, ...) registrándolos en src/data/courses/index.ts */
export type CourseId = CoreCourseId | (string & {});

export type StudyTag = 'Plazos' | 'Cifras/UIT' | 'Normativa' | 'Conceptos';

export type DayCategory =
  | 'calendario'
  | 'habil'
  | 'horario_inmediato'
  | 'cifra_uit'
  | 'otro';

export type SourceBadgeKind =
  | 'not-in-source'
  | 'errata'
  | 'source-note'
  | 'syllabus-only';

export interface SourceBadge {
  kind: SourceBadgeKind;
  label: string;
  detail?: string;
}

export interface CaseThread {
  title: string;
  protagonist: string;
  summary: string;
  sourceRef: string;
}

export interface CourseMeta {
  id: CourseId;
  slug: string;
  order: number;
  code: string; // e.g. "Curso 1"
  title: string;
  shortTitle: string;
  program: string;
  instructor: string;
  editionOrDate: string;
  focus: string;
  sources: string[];
  caseThread?: CaseThread;
  /** Conteos verificados para mostrar en el Dashboard antes de cargar el módulo lazy */
  stats: {
    modules: number;
    tables: number;
    trapCases: number;
    flashcards: number;
    mcqQuestions: number;
    errata: number;
    mandatoryInsurances?: number;
  };
}

export interface ChartDatum {
  label: string;
  value: number;
  formattedValue: string;
  secondaryValue?: number;
  secondaryFormatted?: string;
  share?: string;
  highlight?: boolean;
  note?: string;
}

export type CalculatorId = 'eps-latency' | 'broker-rc' | 'uit-2026' | 'vida-ley';

export type ContentBlock =
  | {
      kind: 'paragraph';
      text: string;
      sourceRef?: string;
      badge?: SourceBadge;
    }
  | {
      kind: 'bullets';
      title?: string;
      ordered?: boolean;
      items: {
        label?: string;
        text: string;
        sourceRef?: string;
        badge?: SourceBadge;
      }[];
    }
  | {
      /** Regla condicional estructurada: SI -> ENTONCES -> SALVO */
      kind: 'rule';
      id: string;
      title: string;
      condition: string;
      then: string;
      exception?: string;
      deadline?: string;
      sourceRef: string;
      priority?: 'high' | 'medium';
    }
  | {
      /** Fórmula matemática nativa sin LaTeX crudo (<MathFraction />) */
      kind: 'formula';
      id: string;
      label: string;
      lhs?: string;
      numerator: string;
      denominator: string;
      result?: string;
      note?: string;
      sourceRef: string;
    }
  | {
      kind: 'table';
      id: string;
      title?: string;
      headers: string[];
      rows: string[][];
      /** Convierte automáticamente a tarjetas filtrables en iPad/Móvil */
      responsiveCards?: boolean;
      sourceRef?: string;
      note?: string;
    }
  | {
      kind: 'callout';
      tone: 'info' | 'warning' | 'errata' | 'source-note' | 'exam-tip';
      title: string;
      body: string;
      sourceRef?: string;
    }
  | {
      /** Artículo normativo estructurado (ej. 25 artículos Res. SBS 2829-2016) */
      kind: 'article';
      number: string;
      title: string;
      body: string;
      updatedBy?: string;
      keyPoints?: string[];
      sourceRef: string;
      badge?: SourceBadge;
    }
  | {
      /** Visualización limpia en CSS puro (0 librerías de gráficos) */
      kind: 'chart';
      id: string;
      title: string;
      subtitle?: string;
      unit: string;
      variant: 'bar-horizontal' | 'bar-vertical' | 'stacked';
      legend?: { primary: string; secondary?: string };
      items: ChartDatum[];
      sourceRef: string;
      note?: string;
    }
  | {
      kind: 'glossary';
      id: string;
      title: string;
      items: {
        term: string;
        definition: string;
        sourceRef?: string;
      }[];
      sourceRef?: string;
    }
  | {
      kind: 'calculator';
      calculatorId: CalculatorId;
    }
  | {
      /** Explorador interactivo de los 29 Seguros Obligatorios (Curso 4) */
      kind: 'mandatory-explorer';
    };

export interface ModuleSubsection {
  id: string;
  code?: string;
  title: string;
  sourceRef?: string;
  badge?: SourceBadge;
  blocks: ContentBlock[];
}

export interface StudyModule {
  id: string; // e.g. "c1-m1"
  courseId: CourseId;
  order: number;
  code: string; // e.g. "Módulo I"
  title: string;
  sourceRef: string;
  summary: string;
  /** Lista exacta de temas del bloque ## 1. MAPA DEL TEMARIO */
  syllabusTopics: string[];
  subsections: ModuleSubsection[];
}

export type MandatoryGroup = 'A' | 'B.1' | 'B.2' | 'B.3' | 'C';
export type InsuredUnit = 'UIT' | 'USD' | 'DEG' | 'Sueldos/Subvenciones' | 'Otro';

export interface MandatoryInsurance {
  id: string; // "c4-seg-01" .. "c4-seg-29"
  number: number; // 1 .. 29
  code: string; // "#01" .. "#29"
  name: string;
  group: MandatoryGroup;
  groupLabel: string;
  legalBasis: string;
  objectAndCoverage: string;
  obligatedParty: string;
  beneficiaries: string;
  insuredSum: string;
  units: InsuredUnit[];
  supervision?: string;
  exclusionsOrTerms?: string;
  sourceRef: string;
  /** Campos marcados como NO CONSTA EN LA FUENTE BASE, mostrados como badge discreto */
  missingInSource: string[];
  /** Micro-nota de fuente (erratas aritméticas/tipográficas literales del .docx) */
  sourceNote?: string;
}

export interface MasterFactRow {
  id: string; // e.g. "c2-plazo-01", "c3-fact-05"
  courseId: CourseId;
  category: 'plazo' | 'cifra' | 'formula' | 'norma' | 'entidad' | 'cobertura';
  dayType: DayCategory;
  concept: string;
  value: string;
  triggerOrRule: string;
  normAndSource: string;
  priority?: 'high' | 'medium';
  sourceNote?: string;
}

export interface ComparisonRow {
  criterion: string;
  values: string[];
  highlightDiff?: boolean;
}

export interface ComparisonTable {
  id: string; // e.g. "c1-cmp-01"
  courseId: CourseId;
  title: string;
  subtitle?: string;
  headers: string[]; // Columna 0 suele ser "Criterio" o dimensión comparada
  rows: ComparisonRow[];
  takeaway?: string;
  sourceRef: string;
  badge?: SourceBadge;
}

export interface TrapCase {
  id: string; // e.g. "c1-trap-01"
  courseId: CourseId;
  number: number;
  title: string;
  situation: string;
  commonError: string;
  correctAnswer: string;
  sourceRef: string;
  tags: StudyTag[];
}

export interface Flashcard {
  id: string; // e.g. "c1-fc-01"
  courseId: CourseId;
  number: number;
  question: string;
  answer: string;
  sourceRef: string;
  tags: StudyTag[];
}

export type McqOptionKey = 'A' | 'B' | 'C' | 'D';

export interface McqOption {
  key: McqOptionKey;
  text: string;
}

export interface McqQuestion {
  id: string; // e.g. "c1-q-01"
  courseId: CourseId;
  moduleId?: string;
  stem: string;
  /** Exactamente 4 alternativas (A/B/C/D), 0 preguntas binarias Sí/No o V/F */
  options: [McqOption, McqOption, McqOption, McqOption];
  correctKey: McqOptionKey;
  explanation: string;
  /** Por qué falla cada distractor (hechos reales cruzados del compendio) */
  distractorNotes: Record<McqOptionKey, string>;
  sourceRef: string;
  tags: StudyTag[];
}

export interface ErrataItem {
  id: string; // e.g. "c1-err-01"
  courseId: CourseId;
  kind: 'fe-de-erratas' | 'nota-de-fuente';
  location: string;
  sourceText: string;
  correction: string;
  sourceRef: string;
}

export interface CourseData {
  id: CourseId;
  meta: CourseMeta;
  modules: StudyModule[];
  mandatoryInsurances?: MandatoryInsurance[];
  masterFacts: MasterFactRow[];
  comparisons: ComparisonTable[];
  trapCases: TrapCase[];
  flashcards: Flashcard[];
  mcqQuestions: McqQuestion[];
  errata: ErrataItem[];
}

export interface CourseRegistryEntry {
  meta: CourseMeta;
  load: () => Promise<CourseData>;
}

export interface InterCourseContrastSide {
  courseId: CourseId;
  label: string;
  rule: string;
  sourceRef: string;
}

export interface InterCourseContrast {
  id: string; // "xc-01" .. "xc-07"
  number: number;
  title: string;
  category: StudyTag;
  sides: InterCourseContrastSide[];
  examTakeaway: string;
}

/* ============================================================================
 * Navegación, Búsqueda Global (Cmd+K) y Persistencia (pagrys_studio_v1)
 * ========================================================================== */

export type AppView =
  | 'dashboard'
  | 'guide'
  | 'traps'
  | 'flashcards'
  | 'simulator'
  | 'radar';

export interface NavigationTarget {
  view: AppView;
  courseId?: CourseId | 'all';
  moduleId?: string;
  itemId?: string;
  radarTab?: 'matrix' | 'contrasts';
  simulatorMode?: 'practice' | 'exam' | 'errors';
}

export type SearchItemKind =
  | 'module'
  | 'fact'
  | 'comparison'
  | 'trap'
  | 'flashcard'
  | 'insurance'
  | 'contrast'
  | 'acronym';

export interface SearchIndexItem {
  id: string;
  kind: SearchItemKind;
  courseId: CourseId | 'cross';
  title: string;
  subtitle: string;
  keywords: string;
  sourceRef?: string;
  target: NavigationTarget;
}

export type SrsRating = 1 | 2 | 3 | 4; // 1=Otra vez, 2=Difícil, 3=Bien, 4=Fácil
export type SrsStatus = 'new' | 'review' | 'mastered';

export interface FlashcardSrsRecord {
  status: SrsStatus;
  ease: number;
  intervalDays: number;
  repetitions: number;
  dueAt: string; // ISO-8601
  lastRating: SrsRating;
  updatedAt: string;
}

export interface TrapCaseRecord {
  status: 'detected' | 'trapped';
  attempts: number;
  updatedAt: string;
}

export interface ErrorBankEntry {
  itemId: string;
  kind: 'mcq' | 'trap';
  courseId: CourseId;
  /** Debe alcanzar >= 2 aciertos consecutivos para egresar del Banco de Errores */
  consecutiveCorrect: number;
  wrongCount: number;
  lastWrongAt: string;
  lastReviewedAt?: string;
}

export interface QuizSessionSummary {
  id: string;
  date: string;
  mode: 'practice' | 'exam' | 'errors';
  courseScope: CourseId | 'all';
  total: number;
  correct: number;
  durationSeconds: number;
  byCourse: Record<string, { total: number; correct: number }>;
}

export type ThemeMode = 'light' | 'dark';

export interface StudyProgressState {
  version: 1;
  theme: ThemeMode;
  lastLocation: NavigationTarget;
  completedModules: Record<string, boolean>;
  flashcards: Record<string, FlashcardSrsRecord>;
  traps: Record<string, TrapCaseRecord>;
  errorBank: Record<string, ErrorBankEntry>;
  quizHistory: QuizSessionSummary[];
  /** Precisión acumulada por pregunta para estadísticas por curso */
  mcqStats: Record<
    string,
    { courseId: CourseId; attempts: number; correct: number; lastCorrect: boolean }
  >;
}

export interface ProgressExportPayload {
  app: 'PAGRYS Studio';
  schemaVersion: 1;
  exportedAt: string;
  state: StudyProgressState;
}
