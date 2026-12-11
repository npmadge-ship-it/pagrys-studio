import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ClipboardCheck,
  Compass,
  Download,
  Home,
  Layers,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  ShieldAlert,
  Sun,
  Upload,
  X,
} from 'lucide-react';
import type { AppView, CourseData, NavigationTarget } from './types/study';
import { COURSE_REGISTRY, loadAllCourses, loadCourseById } from './data/courses';
import { INTER_COURSE_CONTRASTS } from './data/crossCourse';
import { useStudyStore } from './hooks/useStudyStore';
import { buildSearchIndex } from './utils/search';
import { CommandPalette } from './components/CommandPalette';
import { DashboardView } from './features/dashboard/DashboardView';
import { CourseGuideView } from './features/guide/CourseGuideView';
import { TrapTrainerView } from './features/traps/TrapTrainerView';
import { FlashcardsView } from './features/flashcards/FlashcardsView';
import { SimulatorView } from './features/simulator/SimulatorView';
import { RadarView } from './features/radar/RadarView';

const NAV_ITEMS: {
  id: AppView;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'guide', label: 'Guía Activa', icon: BookOpen },
  { id: 'traps', label: 'Casos Trampa', icon: ShieldAlert },
  { id: 'flashcards', label: 'Flashcards', icon: Layers },
  { id: 'simulator', label: 'Simulador SBS', icon: ClipboardCheck },
  { id: 'radar', label: 'Radar Global', icon: Compass },
];

export const App: React.FC = () => {
  const {
    state,
    toggleTheme,
    recordLocation,
    toggleModuleComplete,
    rateFlashcard,
    recordTrapOutcome,
    recordMcqAnswer,
    addQuizSession,
    exportProgress,
    importProgress,
  } = useStudyStore();

  const [nav, setNav] = useState<NavigationTarget>({ view: 'dashboard', courseId: 'c1' });
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [backupMenuOpen, setBackupMenuOpen] = useState(false);
  const [toast, setToast] = useState<{ tone: 'ok' | 'err'; text: string } | null>(null);

  const [loadedCourses, setLoadedCourses] = useState<Record<string, CourseData>>({});
  const [loadingCourse, setLoadingCourse] = useState(false);
  const [loadingAll, setLoadingAll] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const showToast = useCallback((tone: 'ok' | 'err', text: string) => {
    setToast({ tone, text });
    window.setTimeout(() => setToast(null), 4000);
  }, []);

  const ensureCourseLoaded = useCallback(async (courseId: string) => {
    if (loadedCourses[courseId]) return;
    setLoadingCourse(true);
    try {
      const data = await loadCourseById(courseId);
      if (data) {
        setLoadedCourses((prev) => ({ ...prev, [data.id]: data }));
      }
    } finally {
      setLoadingCourse(false);
    }
  }, [loadedCourses]);

  const ensureAllCoursesLoaded = useCallback(async () => {
    if (Object.keys(loadedCourses).length >= COURSE_REGISTRY.length) return;
    setLoadingAll(true);
    try {
      const list = await loadAllCourses();
      const map: Record<string, CourseData> = {};
      for (const c of list) map[c.id] = c;
      setLoadedCourses((prev) => ({ ...prev, ...map }));
    } finally {
      setLoadingAll(false);
    }
  }, [loadedCourses]);

  // Carga inicial diferida del Curso 1
  useEffect(() => {
    void ensureCourseLoaded('c1');
  }, [ensureCourseLoaded]);

  // Al entrar a vistas transversales o Cmd+K, carga todos los módulos de curso
  useEffect(() => {
    if (
      cmdOpen ||
      nav.view === 'traps' ||
      nav.view === 'flashcards' ||
      nav.view === 'simulator' ||
      nav.view === 'radar'
    ) {
      void ensureAllCoursesLoaded();
    } else if (nav.view === 'guide' && nav.courseId && nav.courseId !== 'all') {
      void ensureCourseLoaded(nav.courseId);
    }
  }, [cmdOpen, nav.view, nav.courseId, ensureAllCoursesLoaded, ensureCourseLoaded]);

  // Atajo global Cmd+K / Ctrl+K
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = useCallback(
    (target: NavigationTarget) => {
      setNav(target);
      recordLocation(target);
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [recordLocation]
  );

  const coursesList = useMemo(() => {
    return COURSE_REGISTRY.map((r) => loadedCourses[r.meta.id]).filter(
      (c): c is CourseData => Boolean(c)
    );
  }, [loadedCourses]);

  const searchIndex = useMemo(
    () => buildSearchIndex(coursesList, INTER_COURSE_CONTRASTS),
    [coursesList]
  );

  const activeGuideCourseId =
    nav.courseId && nav.courseId !== 'all' ? nav.courseId : 'c1';
  const activeGuideCourse = loadedCourses[activeGuideCourseId] ?? null;
  const errorBankCount = Object.keys(state.errorBank).length;

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const res = importProgress(text);
      if (res.ok) {
        showToast('ok', 'Progreso importado y validado correctamente.');
      } else {
        showToast('err', res.error);
      }
      setBackupMenuOpen(false);
    };
    reader.readAsText(file, 'utf-8');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] dark:bg-[#0B1120] dark:text-[#F8FAFC] flex flex-col">
      {/* Barra superior fija discreta */}
      <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white/95 backdrop-blur dark:border-[#1F2937] dark:bg-[#111827]/95">
        <div className="flex h-14 items-center justify-between gap-2 px-3 sm:px-5">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Abrir menú de navegación"
              className="lg:hidden flex h-11 w-11 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 shrink-0"
            >
              <Menu className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setSidebarCollapsed((c) => !c)}
              aria-label={sidebarCollapsed ? 'Expandir barra lateral' : 'Colapsar barra lateral'}
              className="hidden lg:flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 shrink-0"
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen className="h-4 w-4" />
              ) : (
                <PanelLeftClose className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleNavigate({ view: 'dashboard' })}
              className="text-left min-w-0 py-1"
            >
              <div className="flex items-baseline gap-2 truncate">
                <span className="text-sm sm:text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
                  PAGRYS Studio
                </span>
                <span className="hidden md:inline legal-mono text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  ESSEG – APECOSE · Preparación SBS
                </span>
              </div>
            </button>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Buscador Global Cmd+K */}
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              aria-label="Abrir buscador global"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 sm:px-3 text-xs text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Search className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">Buscar…</span>
              <kbd className="hidden md:inline legal-mono rounded border border-slate-300 bg-white px-1.5 py-0.5 text-[10px] text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                ⌘K
              </kbd>
            </button>

            {/* Menú Respaldo (.json) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setBackupMenuOpen((v) => !v)}
                aria-expanded={backupMenuOpen}
                aria-label="Respaldo de progreso en JSON"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 sm:px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Download className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden sm:inline">Respaldo (.json)</span>
              </button>

              {backupMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setBackupMenuOpen(false)}
                  />
                  <div className="absolute right-0 z-40 mt-1.5 w-56 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg dark:border-slate-700 dark:bg-[#111827]">
                    <button
                      type="button"
                      onClick={() => {
                        exportProgress();
                        setBackupMenuOpen(false);
                        showToast('ok', 'Respaldo JSON exportado.');
                      }}
                      className="flex w-full min-h-[40px] items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <Download className="h-4 w-4 text-[#1E3A8A] dark:text-[#60A5FA]" />
                      Exportar progreso (.json)
                    </button>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex w-full min-h-[40px] items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <Upload className="h-4 w-4 text-[#059669] dark:text-emerald-400" />
                      Importar progreso (.json)
                    </button>
                  </div>
                </>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                className="hidden"
                onChange={handleImportFile}
              />
            </div>

            {/* Toggle Light/Dark persistente */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                state.theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'
              }
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {state.theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Toast discreto de Export/Import */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-4 right-4 z-50 rounded-lg border px-4 py-2.5 text-xs sm:text-sm font-medium shadow-lg ${
            toast.tone === 'ok'
              ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-100'
              : 'border-red-300 bg-red-50 text-red-950 dark:border-red-800 dark:bg-red-950 dark:text-red-100'
          }`}
        >
          {toast.text}
        </div>
      )}

      <div className="flex flex-1 min-h-0">
        {/* Sidebar Desktop colapsable */}
        <aside
          className={`hidden lg:flex flex-col shrink-0 border-r border-[#E2E8F0] bg-white dark:border-[#1F2937] dark:bg-[#111827] transition-all ${
            sidebarCollapsed ? 'w-[68px]' : 'w-60'
          }`}
        >
          <nav aria-label="Navegación principal" className="p-2.5 space-y-1 flex-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = nav.view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  title={sidebarCollapsed ? item.label : undefined}
                  onClick={() =>
                    handleNavigate({
                      view: item.id,
                      courseId: item.id === 'guide' ? activeGuideCourseId : 'all',
                    })
                  }
                  className={`w-full min-h-[42px] flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#1E3A8A]/10 text-[#1E3A8A] font-semibold dark:bg-[#60A5FA]/15 dark:text-[#60A5FA]'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {!sidebarCollapsed && (
                    <span className="flex-1 text-left truncate">{item.label}</span>
                  )}
                  {!sidebarCollapsed && item.id === 'simulator' && errorBankCount > 0 && (
                    <span className="legal-mono rounded-full bg-red-100 px-1.5 py-0.5 text-[10px] font-bold text-[#DC2626] dark:bg-red-950/60 dark:text-red-300">
                      {errorBankCount}
                    </span>
                  )}
                </button>
              );
            })}

            {!sidebarCollapsed && (
              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Cursos PAGRYS
                </div>
                <div className="space-y-0.5">
                  {COURSE_REGISTRY.map((entry) => {
                    const active =
                      nav.view === 'guide' && activeGuideCourseId === entry.meta.id;
                    return (
                      <button
                        key={entry.meta.id}
                        type="button"
                        onClick={() =>
                          handleNavigate({ view: 'guide', courseId: entry.meta.id })
                        }
                        className={`w-full min-h-[38px] flex items-center gap-2 rounded-lg px-3 py-1.5 text-left text-xs transition-colors ${
                          active
                            ? 'bg-slate-100 font-semibold text-slate-900 dark:bg-slate-800 dark:text-slate-100'
                            : 'text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800/50'
                        }`}
                      >
                        <span className="legal-mono text-[10px] font-semibold text-[#1E3A8A] dark:text-[#60A5FA]">
                          C{entry.meta.order}
                        </span>
                        <span className="truncate">{entry.meta.shortTitle}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </nav>

          {!sidebarCollapsed && (
            <div className="p-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
              <div className="font-medium text-slate-700 dark:text-slate-300">
                ESSEG – APECOSE
              </div>
              <div className="legal-mono mt-0.5">Fuente estricta · 100% local</div>
            </div>
          )}
        </aside>

        {/* Drawer Móvil / iPad */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden flex bg-slate-950/50"
            role="dialog"
            aria-modal="true"
            aria-label="Menú móvil"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div
              className="w-72 max-w-[85vw] bg-white dark:bg-[#111827] h-full flex flex-col shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-50">
                    PAGRYS Studio
                  </div>
                  <div className="legal-mono text-[10px] text-slate-500">
                    ESSEG – APECOSE · SBS
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Cerrar menú"
                  className="flex h-11 w-11 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="p-3 space-y-1 flex-1 overflow-y-auto">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = nav.view === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        handleNavigate({
                          view: item.id,
                          courseId: item.id === 'guide' ? activeGuideCourseId : 'all',
                        })
                      }
                      className={`w-full min-h-[46px] flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${
                        active
                          ? 'bg-[#1E3A8A]/10 text-[#1E3A8A] font-semibold dark:bg-[#60A5FA]/15 dark:text-[#60A5FA]'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}

                <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-800">
                  <div className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Cursos Base
                  </div>
                  {COURSE_REGISTRY.map((entry) => (
                    <button
                      key={entry.meta.id}
                      type="button"
                      onClick={() =>
                        handleNavigate({ view: 'guide', courseId: entry.meta.id })
                      }
                      className="w-full min-h-[44px] flex items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      <span className="legal-mono text-[#1E3A8A] dark:text-[#60A5FA] font-semibold">
                        C{entry.meta.order}
                      </span>
                      <span>{entry.meta.title}</span>
                    </button>
                  ))}
                </div>
              </nav>
            </div>
          </div>
        )}

        {/* Contenido Principal */}
        <main className="flex-1 min-w-0 px-4 py-6 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
          {nav.view === 'dashboard' && (
            <DashboardView
              registry={COURSE_REGISTRY}
              loadedCourses={loadedCourses}
              state={state}
              onNavigate={handleNavigate}
            />
          )}

          {nav.view === 'guide' && (
            <CourseGuideView
              registry={COURSE_REGISTRY}
              course={activeGuideCourse}
              loading={loadingCourse}
              selectedCourseId={activeGuideCourseId}
              selectedModuleId={nav.moduleId}
              highlightedItemId={nav.itemId}
              completedModules={state.completedModules}
              onSelectCourse={(cid) =>
                handleNavigate({ view: 'guide', courseId: cid })
              }
              onSelectModule={(mid) =>
                handleNavigate({
                  view: 'guide',
                  courseId: activeGuideCourseId,
                  moduleId: mid,
                })
              }
              onToggleComplete={toggleModuleComplete}
              onNavigate={handleNavigate}
            />
          )}

          {nav.view === 'traps' && (
            <TrapTrainerView
              registry={COURSE_REGISTRY}
              courses={coursesList}
              initialCourseScope={nav.courseId ?? 'all'}
              initialItemId={nav.itemId}
              trapProgress={state.traps}
              onRecordOutcome={recordTrapOutcome}
            />
          )}

          {nav.view === 'flashcards' && (
            <FlashcardsView
              registry={COURSE_REGISTRY}
              courses={coursesList}
              initialCourseScope={nav.courseId ?? 'all'}
              initialItemId={nav.itemId}
              progress={state.flashcards}
              onRate={rateFlashcard}
            />
          )}

          {nav.view === 'simulator' && (
            <SimulatorView
              registry={COURSE_REGISTRY}
              courses={coursesList}
              initialCourseScope={nav.courseId ?? 'all'}
              initialMode={nav.simulatorMode ?? 'practice'}
              errorBank={state.errorBank}
              onRecordMcq={recordMcqAnswer}
              onRecordTrap={recordTrapOutcome}
              onSaveSession={addQuizSession}
            />
          )}

          {nav.view === 'radar' && (
            <RadarView
              registry={COURSE_REGISTRY}
              courses={coursesList}
              contrasts={INTER_COURSE_CONTRASTS}
              initialTab={nav.radarTab ?? 'matrix'}
              initialCourseScope={nav.courseId ?? 'all'}
              highlightedItemId={nav.itemId}
            />
          )}
        </main>
      </div>

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        index={searchIndex}
        onSelect={handleNavigate}
        loadingAllCourses={loadingAll}
      />
    </div>
  );
};

export default App;
