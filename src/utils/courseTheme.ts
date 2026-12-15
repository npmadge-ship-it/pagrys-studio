import type { CourseId } from '../types/study';

export interface CourseThemeTokens {
  id: CourseId | 'cross';
  accentHex: string;
  darkAccentHex: string;
  softBgHex: string;
  borderHex: string;
  /** Pill suave tintado con borde para Curso X / badges */
  pill: string;
  /** Chip compacto para C1..C4 en Cmd+K, tablas y tarjetas */
  chip: string;
  /** Badge C1..C4 sobre el sidebar oscuro */
  sidebarBadge: string;
  /** Estado activo del curso en el sidebar oscuro */
  sidebarActiveBg: string;
  /** Barra lateral izquierda de 3px (light + dark) */
  barBg: string;
  /** Barra de progreso CSS */
  progressBar: string;
  /** Borde superior de 3px en tarjetas del Dashboard */
  cardTopBorder: string;
  /** Texto de acento del curso */
  accentText: string;
  /** Tab activo con borde inferior de 2px */
  tabActive: string;
  /** Módulo activo en MAPA DEL TEMARIO */
  moduleActive: string;
  /** Punto indicador sólido del módulo activo */
  dotBg: string;
  /** Botón/filtro activo tintado (estado activo unificado UI-03) */
  filterActive: string;
  /** Botón primario sólido del curso */
  solidButton: string;
  /** Anillo de resaltado al navegar desde Cmd+K */
  highlightRing: string;
}

const C1_THEME: CourseThemeTokens = {
  id: 'c1',
  accentHex: '#2563EB',
  darkAccentHex: '#60A5FA',
  softBgHex: '#EFF6FF',
  borderHex: '#BFDBFE',
  pill: 'bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] dark:bg-[#2563EB]/15 dark:text-[#60A5FA] dark:border-[#2563EB]/40',
  chip: 'bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] dark:bg-[#2563EB]/20 dark:text-[#93C5FD] dark:border-[#2563EB]/40',
  sidebarBadge: 'bg-[#2563EB]/20 text-[#93C5FD] border border-[#2563EB]/40',
  sidebarActiveBg: 'bg-[#2563EB]/20 text-white',
  barBg: 'bg-[#2563EB] dark:bg-[#60A5FA]',
  progressBar: 'bg-[#2563EB] dark:bg-[#60A5FA]',
  cardTopBorder: 'border-t-[3px] border-t-[#2563EB] dark:border-t-[#60A5FA]',
  accentText: 'text-[#2563EB] dark:text-[#60A5FA]',
  tabActive: 'border-b-2 border-[#2563EB] text-[#1D4ED8] dark:border-[#60A5FA] dark:text-[#60A5FA]',
  moduleActive:
    'bg-[#EFF6FF] text-[#1E40AF] font-semibold dark:bg-[#2563EB]/15 dark:text-[#93C5FD]',
  dotBg: 'bg-[#2563EB] dark:bg-[#60A5FA]',
  filterActive:
    'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8] font-semibold dark:border-[#60A5FA] dark:bg-[#2563EB]/20 dark:text-[#93C5FD]',
  solidButton:
    'bg-[#2563EB] text-white hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:text-white dark:hover:bg-[#2563EB]',
  highlightRing: 'border-[#2563EB] ring-2 ring-[#2563EB]/20 dark:border-[#60A5FA] dark:ring-[#60A5FA]/25',
};

const C2_THEME: CourseThemeTokens = {
  id: 'c2',
  accentHex: '#9F1239',
  darkAccentHex: '#FB7185',
  softBgHex: '#FFF1F2',
  borderHex: '#FECDD3',
  pill: 'bg-[#FFF1F2] text-[#9F1239] border border-[#FECDD3] dark:bg-[#9F1239]/20 dark:text-[#FDA4AF] dark:border-[#FB7185]/35',
  chip: 'bg-[#FFF1F2] text-[#9F1239] border border-[#FECDD3] dark:bg-[#9F1239]/25 dark:text-[#FDA4AF] dark:border-[#FB7185]/35',
  sidebarBadge: 'bg-[#9F1239]/30 text-[#FDA4AF] border border-[#FB7185]/35',
  sidebarActiveBg: 'bg-[#9F1239]/25 text-white',
  barBg: 'bg-[#9F1239] dark:bg-[#FB7185]',
  progressBar: 'bg-[#9F1239] dark:bg-[#FB7185]',
  cardTopBorder: 'border-t-[3px] border-t-[#9F1239] dark:border-t-[#FB7185]',
  accentText: 'text-[#9F1239] dark:text-[#FB7185]',
  tabActive: 'border-b-2 border-[#9F1239] text-[#9F1239] dark:border-[#FB7185] dark:text-[#FDA4AF]',
  moduleActive:
    'bg-[#FFF1F2] text-[#881337] font-semibold dark:bg-[#9F1239]/20 dark:text-[#FDA4AF]',
  dotBg: 'bg-[#9F1239] dark:bg-[#FB7185]',
  filterActive:
    'border-[#9F1239] bg-[#FFF1F2] text-[#9F1239] font-semibold dark:border-[#FB7185] dark:bg-[#9F1239]/25 dark:text-[#FDA4AF]',
  solidButton:
    'bg-[#9F1239] text-white hover:bg-[#881337] dark:bg-[#E11D48] dark:text-white dark:hover:bg-[#BE123C]',
  highlightRing: 'border-[#9F1239] ring-2 ring-[#9F1239]/20 dark:border-[#FB7185] dark:ring-[#FB7185]/25',
};

const C3_THEME: CourseThemeTokens = {
  id: 'c3',
  accentHex: '#0F766E',
  darkAccentHex: '#2DD4BF',
  softBgHex: '#F0FDFA',
  borderHex: '#99F6E4',
  pill: 'bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4] dark:bg-[#0F766E]/20 dark:text-[#5EEAD4] dark:border-[#2DD4BF]/35',
  chip: 'bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4] dark:bg-[#0F766E]/25 dark:text-[#5EEAD4] dark:border-[#2DD4BF]/35',
  sidebarBadge: 'bg-[#0F766E]/30 text-[#5EEAD4] border border-[#2DD4BF]/35',
  sidebarActiveBg: 'bg-[#0F766E]/25 text-white',
  barBg: 'bg-[#0F766E] dark:bg-[#2DD4BF]',
  progressBar: 'bg-[#0F766E] dark:bg-[#2DD4BF]',
  cardTopBorder: 'border-t-[3px] border-t-[#0F766E] dark:border-t-[#2DD4BF]',
  accentText: 'text-[#0F766E] dark:text-[#2DD4BF]',
  tabActive: 'border-b-2 border-[#0F766E] text-[#0F766E] dark:border-[#2DD4BF] dark:text-[#5EEAD4]',
  moduleActive:
    'bg-[#F0FDFA] text-[#115E59] font-semibold dark:bg-[#0F766E]/20 dark:text-[#5EEAD4]',
  dotBg: 'bg-[#0F766E] dark:bg-[#2DD4BF]',
  filterActive:
    'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E] font-semibold dark:border-[#2DD4BF] dark:bg-[#0F766E]/25 dark:text-[#5EEAD4]',
  solidButton:
    'bg-[#0F766E] text-white hover:bg-[#115E59] dark:bg-[#0D9488] dark:text-white dark:hover:bg-[#0F766E]',
  highlightRing: 'border-[#0F766E] ring-2 ring-[#0F766E]/20 dark:border-[#2DD4BF] dark:ring-[#2DD4BF]/25',
};

const C4_THEME: CourseThemeTokens = {
  id: 'c4',
  accentHex: '#B45309',
  darkAccentHex: '#FBBF24',
  softBgHex: '#FFFBEB',
  borderHex: '#FDE68A',
  pill: 'bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A] dark:bg-[#B45309]/20 dark:text-[#FCD34D] dark:border-[#FBBF24]/35',
  chip: 'bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A] dark:bg-[#B45309]/25 dark:text-[#FCD34D] dark:border-[#FBBF24]/35',
  sidebarBadge: 'bg-[#B45309]/30 text-[#FCD34D] border border-[#FBBF24]/35',
  sidebarActiveBg: 'bg-[#B45309]/25 text-white',
  barBg: 'bg-[#B45309] dark:bg-[#FBBF24]',
  progressBar: 'bg-[#B45309] dark:bg-[#FBBF24]',
  cardTopBorder: 'border-t-[3px] border-t-[#B45309] dark:border-t-[#FBBF24]',
  accentText: 'text-[#B45309] dark:text-[#FBBF24]',
  tabActive: 'border-b-2 border-[#B45309] text-[#B45309] dark:border-[#FBBF24] dark:text-[#FCD34D]',
  moduleActive:
    'bg-[#FFFBEB] text-[#92400E] font-semibold dark:bg-[#B45309]/20 dark:text-[#FCD34D]',
  dotBg: 'bg-[#B45309] dark:bg-[#FBBF24]',
  filterActive:
    'border-[#B45309] bg-[#FFFBEB] text-[#B45309] font-semibold dark:border-[#FBBF24] dark:bg-[#B45309]/25 dark:text-[#FCD34D]',
  solidButton:
    'bg-[#B45309] text-white hover:bg-[#92400E] dark:bg-[#D97706] dark:text-slate-950 dark:hover:bg-[#F59E0B]',
  highlightRing: 'border-[#B45309] ring-2 ring-[#B45309]/20 dark:border-[#FBBF24] dark:ring-[#FBBF24]/25',
};

const C5_THEME: CourseThemeTokens = {
  id: 'c5',
  accentHex: '#6D28D9',
  darkAccentHex: '#A78BFA',
  softBgHex: '#F5F3FF',
  borderHex: '#DDD6FE',
  pill: 'bg-[#F5F3FF] text-[#6D28D9] border border-[#DDD6FE] dark:bg-[#6D28D9]/20 dark:text-[#C4B5FD] dark:border-[#A78BFA]/35',
  chip: 'bg-[#F5F3FF] text-[#6D28D9] border border-[#DDD6FE] dark:bg-[#6D28D9]/25 dark:text-[#C4B5FD] dark:border-[#A78BFA]/35',
  sidebarBadge: 'bg-[#6D28D9]/30 text-[#C4B5FD] border border-[#A78BFA]/35',
  sidebarActiveBg: 'bg-[#6D28D9]/25 text-white',
  barBg: 'bg-[#6D28D9] dark:bg-[#A78BFA]',
  progressBar: 'bg-[#6D28D9] dark:bg-[#A78BFA]',
  cardTopBorder: 'border-t-[3px] border-t-[#6D28D9] dark:border-t-[#A78BFA]',
  accentText: 'text-[#6D28D9] dark:text-[#A78BFA]',
  tabActive: 'border-b-2 border-[#6D28D9] text-[#6D28D9] dark:border-[#A78BFA] dark:text-[#C4B5FD]',
  moduleActive:
    'bg-[#F5F3FF] text-[#5B21B6] font-semibold dark:bg-[#6D28D9]/20 dark:text-[#C4B5FD]',
  dotBg: 'bg-[#6D28D9] dark:bg-[#A78BFA]',
  filterActive:
    'border-[#6D28D9] bg-[#F5F3FF] text-[#6D28D9] font-semibold dark:border-[#A78BFA] dark:bg-[#6D28D9]/25 dark:text-[#C4B5FD]',
  solidButton:
    'bg-[#6D28D9] text-white hover:bg-[#5B21B6] dark:bg-[#7C3AED] dark:text-white dark:hover:bg-[#6D28D9]',
  highlightRing: 'border-[#6D28D9] ring-2 ring-[#6D28D9]/20 dark:border-[#A78BFA] dark:ring-[#A78BFA]/25',
};

const CROSS_THEME: CourseThemeTokens = {
  id: 'cross',
  accentHex: '#2563EB',
  darkAccentHex: '#60A5FA',
  softBgHex: '#EFF6FF',
  borderHex: '#BFDBFE',
  pill: 'bg-slate-100 text-slate-700 border border-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700',
  chip: 'bg-slate-100 text-slate-700 border border-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700',
  sidebarBadge: 'bg-slate-700/60 text-slate-200 border border-slate-600',
  sidebarActiveBg: 'bg-[#1E293B] text-white',
  barBg: 'bg-[#2563EB] dark:bg-[#60A5FA]',
  progressBar: 'bg-[#2563EB] dark:bg-[#60A5FA]',
  cardTopBorder: 'border-t-[3px] border-t-[#2563EB] dark:border-t-[#60A5FA]',
  accentText: 'text-[#2563EB] dark:text-[#60A5FA]',
  tabActive: 'border-b-2 border-[#2563EB] text-[#1D4ED8] dark:border-[#60A5FA] dark:text-[#60A5FA]',
  moduleActive:
    'bg-[#EFF6FF] text-[#1E40AF] font-semibold dark:bg-[#2563EB]/15 dark:text-[#93C5FD]',
  dotBg: 'bg-[#2563EB] dark:bg-[#60A5FA]',
  filterActive:
    'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8] font-semibold dark:border-[#60A5FA] dark:bg-[#2563EB]/20 dark:text-[#93C5FD]',
  solidButton:
    'bg-[#2563EB] text-white hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:text-white dark:hover:bg-[#2563EB]',
  highlightRing: 'border-[#2563EB] ring-2 ring-[#2563EB]/20 dark:border-[#60A5FA] dark:ring-[#60A5FA]/25',
};

export const COURSE_THEMES: Record<string, CourseThemeTokens> = {
  c1: C1_THEME,
  c2: C2_THEME,
  c3: C3_THEME,
  c4: C4_THEME,
  c5: C5_THEME,
  cross: CROSS_THEME,
};

export function getCourseTheme(courseId?: string): CourseThemeTokens {
  if (!courseId) return CROSS_THEME;
  return COURSE_THEMES[courseId] ?? CROSS_THEME;
}
