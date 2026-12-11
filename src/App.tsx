import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronRight,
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
import { getCourseTheme } from './utils/courseTheme';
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

  const ensureCourseLoaded = useCallback(
    async (courseId: string) => {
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
    },
    [loadedCourses]
  );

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

  const activeNavTheme = getCourseTheme(
    nav.view === 'guide'
      ? activeGuideCourseId
      : nav.courseId && nav.courseId !== 'all'
      ? nav.courseId
      : undefined
  );

  const breadcrumb = useMemo(() => {
    const currentViewLabel =
      NAV_ITEMS.find((item) => item.id === nav.view)?.label ?? 'Dashboard';

    if (nav.view === 'guide') {
      const entry = COURSE_REGISTRY.find((r) => r.meta.id === activeGuideCourseId);
      return {
        section: 'Guía Activa',
        detail: entry ? `${entry.meta.code}: ${entry.meta.shortTitle}` : undefined,
        courseId: activeGuideCourseId,
      };
    }

    if (nav.courseId && nav.courseId !== 'all') {
      const entry = COURSE_REGISTRY.find((r) => r.meta.id === nav.courseId);
      return {
        section: currentViewLabel,
        detail: entry ? `${entry.meta.code}: ${entry.meta.shortTitle}` : undefined,
        courseId: nav.courseId,
      };
    }

    return {
      section: currentViewLabel,
      detail: undefined,
      courseId: undefined,
    };
  }, [nav.view, nav.courseId, activeGuideCourseId]);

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
    <div className="min-h-screen bg-[#F4F6FA] text-[#0F172A] dark:bg-[#0D1117] dark:text-[#F1F5F9] flex">
      {/* Sidebar Desktop fijo oscuro (248px / colapsable 68px) */}
      <aside
        className={`hidden lg:flex flex-col shrink-0 sticky top-0 h-screen bg-[#0F172A] dark:bg-[#0B1120] border-r border-[#1E293B] transition-all duration-200 select-none ${
          sidebarCollapsed ? 'w-[68px]' : 'w-[248px]'
        }`}
      >
        {/* Marca arriba dentro del sidebar */}
        <div
          className={`flex items-center border-b border-[#1E293B] min-h-[56px] py-2 shrink-0 ${
            sidebarCollapsed ? 'justify-center px-2' : 'px-3.5 gap-2.5'
          }`}
        >
          <button
            type="button"
            onClick={() => handleNavigate({ view: 'dashboard' })}
            title="PAGRYS Studio — Dashboard"
            className="flex items-center gap-2.5 min-w-0 text-left group"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1E3A8A] border border-white/15 text-xs font-bold tracking-tight text-white shadow-sm group-hover:bg-[#2563EB] transition-colors">
              PS
            </span>
            {!sidebarCollapsed && (
              <div className="min-w-0">
                <div className="text-sm font-bold tracking-tight text-[#F8FAFC] leading-tight">
                  PAGRYS Studio
                </div>
                <div className="text-[11px] font-normal text-[#94A3B8] leading-snug mt-0.5">
                  ESSEG · APECOSE · Preparación SBS
                </div>
              </div>
            )}
          </button>
        </div>

        {/* Navegación principal */}
        <nav aria-label="Navegación principal" className="p-2.5 space-y-1 flex-1 overflow-y-auto">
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
                className={`relative w-full min-h-[40px] flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                  sidebarCollapsed ? 'justify-center px-0' : ''
                } ${
                  active
                    ? 'bg-[#1E293B] text-white font-semibold'
                    : 'text-[#CBD5E1] font-medium hover:bg-[#1E293B] hover:text-white'
                }`}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full ${activeNavTheme.barBg}`}
                  />
                )}
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    active ? 'text-white' : 'text-[#94A3B8]'
                  }`}
                />
                {!sidebarCollapsed && (
                  <span className="flex-1 text-left truncate">{item.label}</span>
                )}
                {!sidebarCollapsed && item.id === 'simulator' && errorBankCount > 0 && (
                  <span className="legal-mono rounded-full bg-[#DC2626]/20 border border-[#DC2626]/40 px-1.5 py-0.5 text-[10px] font-bold text-red-300">
                    {errorBankCount}
                  </span>
                )}
              </button>
            );
          })}

          {!sidebarCollapsed && (
            <div className="pt-4 mt-4 border-t border-[#1E293B]">
              <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                Cursos PAGRYS
              </div>
              <div className="space-y-1">
                {COURSE_REGISTRY.map((entry) => {
                  const active =
                    nav.view === 'guide' && activeGuideCourseId === entry.meta.id;
                  const cTheme = getCourseTheme(entry.meta.id);
                  return (
                    <button
                      key={entry.meta.id}
                      type="button"
                      onClick={() =>
                        handleNavigate({ view: 'guide', courseId: entry.meta.id })
                      }
                      className={`relative w-full min-h-[38px] flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-left text-xs transition-colors ${
                        active
                          ? `${cTheme.sidebarActiveBg} font-semibold`
                          : 'text-[#CBD5E1] font-medium hover:bg-[#1E293B] hover:text-white'
                      }`}
                    >
                      {active && (
                        <span
                          aria-hidden="true"
                          className={`absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full ${cTheme.barBg}`}
                        />
                      )}
                      <span
                        className={`inline-flex items-center justify-center rounded px-1.5 py-0.5 text-[10px] font-bold shrink-0 ${cTheme.sidebarBadge}`}
                      >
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
          <div className="px-4 py-3 border-t border-[#1E293B] text-[11px] text-[#94A3B8] shrink-0">
            <div className="font-semibold text-[#E2E8F0]">ESSEG · APECOSE</div>
            <div className="mt-0.5 text-[#64748B]">Fuente estricta · 100% local</div>
          </div>
        )}
      </aside>

      {/* Drawer Móvil / iPad (< 1024px) — mismo estilo oscuro ejecutivo */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex bg-slate-950/60 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-label="Menú móvil"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-[272px] max-w-[85vw] bg-[#0F172A] dark:bg-[#0B1120] border-r border-[#1E293B] h-full flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#1E293B] px-4 py-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1E3A8A] border border-white/15 text-xs font-bold text-white">
                  PS
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[#F8FAFC] truncate">
                    PAGRYS Studio
                  </div>
                  <div className="text-[11px] text-[#94A3B8] truncate">
                    ESSEG · APECOSE · Preparación SBS
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Cerrar menú"
                className="flex h-11 w-11 items-center justify-center rounded-lg text-[#94A3B8] hover:bg-[#1E293B] hover:text-white shrink-0"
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
                    className={`relative w-full min-h-[44px] flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                      active
                        ? 'bg-[#1E293B] text-white font-semibold'
                        : 'text-[#CBD5E1] font-medium hover:bg-[#1E293B] hover:text-white'
                    }`}
                  >
                    {active && (
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full ${activeNavTheme.barBg}`}
                      />
                    )}
                    <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-white' : 'text-[#94A3B8]'}`} />
                    <span className="flex-1 text-left">{item.label}</span>
                    {item.id === 'simulator' && errorBankCount > 0 && (
                      <span className="legal-mono rounded-full bg-[#DC2626]/20 border border-[#DC2626]/40 px-1.5 py-0.5 text-[10px] font-bold text-red-300">
                        {errorBankCount}
                      </span>
                    )}
                  </button>
                );
              })}

              <div className="pt-4 mt-4 border-t border-[#1E293B]">
                <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Cursos PAGRYS
                </div>
                <div className="space-y-1">
                  {COURSE_REGISTRY.map((entry) => {
                    const active =
                      nav.view === 'guide' && activeGuideCourseId === entry.meta.id;
                    const cTheme = getCourseTheme(entry.meta.id);
                    return (
                      <button
                        key={entry.meta.id}
                        type="button"
                        onClick={() =>
                          handleNavigate({ view: 'guide', courseId: entry.meta.id })
                        }
                        className={`relative w-full min-h-[44px] flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                          active
                            ? `${cTheme.sidebarActiveBg} font-semibold`
                            : 'text-[#CBD5E1] font-medium hover:bg-[#1E293B] hover:text-white'
                        }`}
                      >
                        {active && (
                          <span
                            aria-hidden="true"
                            className={`absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full ${cTheme.barBg}`}
                          />
                        )}
                        <span
                          className={`inline-flex items-center justify-center rounded px-1.5 py-0.5 text-[10px] font-bold shrink-0 ${cTheme.sidebarBadge}`}
                        >
                          C{entry.meta.order}
                        </span>
                        <span className="truncate">{entry.meta.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </nav>

            <div className="px-4 py-3 border-t border-[#1E293B] text-[11px] text-[#94A3B8]">
              <div className="font-semibold text-[#E2E8F0]">ESSEG · APECOSE</div>
              <div className="mt-0.5 text-[#64748B]">Fuente estricta · 100% local</div>
            </div>
          </div>
        </div>
      )}

      {/* Columna principal: Topbar (56px) + Lienzo */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-14 border-b border-[#E2E8F0] bg-white/95 backdrop-blur dark:border-[#1F2937] dark:bg-[#161B22]/95">
          <div className="flex h-full items-center justify-between gap-2 px-3 sm:px-6">
            {/* Izquierda: toggle sidebar + breadcrumb limpio */}
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Abrir menú de navegación"
                className="lg:hidden flex h-11 w-11 items-center justify-center rounded-lg text-[#475569] hover:bg-slate-100 dark:text-[#94A3B8] dark:hover:bg-[#1F2937] shrink-0"
              >
                <Menu className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => setSidebarCollapsed((c) => !c)}
                aria-label={sidebarCollapsed ? 'Expandir barra lateral' : 'Colapsar barra lateral'}
                className="hidden lg:flex h-8 w-8 items-center justify-center rounded-md text-[#64748B] hover:bg-slate-100 hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#1F2937] dark:hover:text-[#F1F5F9] shrink-0 transition-colors"
              >
                {sidebarCollapsed ? (
                  <PanelLeftOpen className="h-4 w-4" />
                ) : (
                  <PanelLeftClose className="h-4 w-4" />
                )}
              </button>

              {/* Marca compacta solo en móvil (< lg) + breadcrumb limpio */}
              <nav aria-label="Ruta actual" className="flex items-center gap-1.5 text-sm min-w-0">
                <span className="lg:hidden inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#1E3A8A] text-[10px] font-bold text-white mr-1">
                  PS
                </span>
                <span
                  className={
                    breadcrumb.detail
                      ? 'text-[#64748B] dark:text-[#94A3B8] font-medium truncate'
                      : 'text-[#0F172A] dark:text-[#F1F5F9] font-semibold truncate'
                  }
                >
                  {breadcrumb.section}
                </span>
                {breadcrumb.detail && (
                  <>
                    <ChevronRight className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    <span className="font-semibold text-[#0F172A] dark:text-[#F1F5F9] truncate">
                      {breadcrumb.detail}
                    </span>
                  </>
                )}
              </nav>
            </div>

            {/* Derecha: Buscar ⌘K, Respaldo (.json) y Toggle Dark Mode */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                aria-label="Abrir buscador global"
                className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 sm:px-3 text-xs font-medium text-[#475569] hover:border-slate-300 hover:bg-slate-100/80 hover:text-[#0F172A] dark:border-[#30363D] dark:bg-[#0D1117] dark:text-[#94A3B8] dark:hover:border-slate-600 dark:hover:text-[#F1F5F9] transition-colors"
              >
                <Search className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden sm:inline">Buscar…</span>
                <kbd className="hidden md:inline legal-mono rounded border border-[#CBD5E1] bg-white px-1.5 py-0.5 text-[10px] font-medium text-[#475569] dark:border-[#30363D] dark:bg-[#161B22] dark:text-[#94A3B8]">
                  ⌘K
                </kbd>
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setBackupMenuOpen((v) => !v)}
                  aria-expanded={backupMenuOpen}
                  aria-label="Respaldo de progreso en JSON"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-2.5 sm:px-3 text-xs font-medium text-[#334155] hover:bg-slate-50 dark:border-[#30363D] dark:bg-[#161B22] dark:text-[#CBD5E1] dark:hover:bg-[#1F2937] transition-colors"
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
                    <div className="absolute right-0 z-40 mt-1.5 w-56 rounded-xl border border-[#E2E8F0] bg-white p-1.5 shadow-lg dark:border-[#30363D] dark:bg-[#161B22]">
                      <button
                        type="button"
                        onClick={() => {
                          exportProgress();
                          setBackupMenuOpen(false);
                          showToast('ok', 'Respaldo JSON exportado.');
                        }}
                        className="flex w-full min-h-[40px] items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium text-[#334155] hover:bg-slate-100 dark:text-[#E2E8F0] dark:hover:bg-[#1F2937]"
                      >
                        <Download className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" />
                        Exportar progreso (.json)
                      </button>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="flex w-full min-h-[40px] items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium text-[#334155] hover:bg-slate-100 dark:text-[#E2E8F0] dark:hover:bg-[#1F2937]"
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

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={
                  state.theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'
                }
                className="flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#334155] hover:bg-slate-50 dark:border-[#30363D] dark:bg-[#161B22] dark:text-[#CBD5E1] dark:hover:bg-[#1F2937] transition-colors"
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

        {/* Contenido Principal */}
        <main className="flex-1 min-w-0 px-4 py-5 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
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
              course={activeGuideCourse}
              loading={loadingCourse}
              selectedModuleId={nav.moduleId}
              highlightedItemId={nav.itemId}
              completedModules={state.completedModules}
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
