import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  FileText,
  GitCompare,
  Layers,
  Search,
  ShieldAlert,
  ShieldCheck,
  Tag,
  X,
} from 'lucide-react';
import type { NavigationTarget, SearchIndexItem } from '../types/study';
import { filterSearchIndex } from '../utils/search';
import { getCourseTheme } from '../utils/courseTheme';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  index: SearchIndexItem[];
  onSelect: (target: NavigationTarget) => void;
  loadingAllCourses: boolean;
}

const KIND_META: Record<
  SearchIndexItem['kind'],
  { label: string; icon: React.ComponentType<{ className?: string }> }
> = {
  module: { label: 'Módulo', icon: BookOpen },
  insurance: { label: 'Seguro Oblig.', icon: ShieldCheck },
  fact: { label: 'Plazo / Cifra', icon: FileText },
  comparison: { label: 'Comparativa', icon: GitCompare },
  trap: { label: 'Caso Trampa', icon: ShieldAlert },
  flashcard: { label: 'Flashcard', icon: Layers },
  contrast: { label: 'Contraste', icon: GitCompare },
  acronym: { label: 'Sigla / Término', icon: Tag },
};

const COURSE_BADGE: Record<string, string> = {
  c1: 'C1',
  c2: 'C2',
  c3: 'C3',
  c4: 'C4',
  c5: 'C5',
  cross: 'Inter',
};

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  index,
  onSelect,
  loadingAllCourses,
}) => {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => filterSearchIndex(index, query, 24), [index, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((prev) => (results.length ? (prev + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((prev) =>
          results.length ? (prev - 1 + results.length) % results.length : 0
        );
      } else if (e.key === 'Enter' && results[activeIdx]) {
        e.preventDefault();
        onSelect(results[activeIdx].target);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, results, activeIdx, onSelect, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 backdrop-blur-[1px] p-3 sm:p-6 pt-12 sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Buscador global PAGRYS Studio"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-2xl dark:border-[#30363D] dark:bg-[#161B22]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#E2E8F0] px-4 py-3 dark:border-[#1F2937]">
          <Search className="h-4 w-4 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Buscar módulos, normas, plazos, siglas, seguros obligatorios"
            className="flex-1 bg-transparent text-sm text-[#0F172A] focus:outline-none dark:text-[#F1F5F9]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar buscador"
            className="flex h-8 w-8 items-center justify-center rounded-md text-[#64748B] hover:bg-slate-100 dark:text-[#94A3B8] dark:hover:bg-[#1F2937]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-1.5 text-[11px] text-[#64748B] flex items-center justify-between dark:border-[#1F2937] dark:bg-[#0D1117]/70 dark:text-[#94A3B8]">
          <span>
            Busca por norma (ej. 29946, 808-2019), plazo (30 días), sigla, seguro o concepto
          </span>
          {loadingAllCourses ? (
            <span>Indexando cursos…</span>
          ) : (
            <span className="legal-mono">{index.length} entradas</span>
          )}
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-slate-100 dark:divide-[#1F2937]">
          {results.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#64748B] dark:text-[#94A3B8]">
              No se encontraron coincidencias para &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((item, idx) => {
              const meta = KIND_META[item.kind];
              const Icon = meta.icon;
              const isSelected = idx === activeIdx;
              const cTheme = getCourseTheme(item.courseId);
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    onSelect(item.target);
                    onClose();
                  }}
                  className={`w-full text-left px-4 py-3 flex items-start gap-3 transition-colors ${
                    isSelected
                      ? 'bg-[#EFF6FF]/75 dark:bg-[#1F2937]/80'
                      : 'hover:bg-slate-50 dark:hover:bg-[#1F2937]/40'
                  }`}
                >
                  <Icon className={`h-4 w-4 mt-0.5 shrink-0 ${cTheme.accentText}`} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${cTheme.chip}`}
                      >
                        {COURSE_BADGE[item.courseId] ?? item.courseId.toUpperCase()}
                      </span>
                      <span className="text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8]">
                        {meta.label}
                      </span>
                      {item.sourceRef && (
                        <span className="legal-mono text-[10px] text-slate-400 dark:text-slate-500 truncate">
                          {item.sourceRef}
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-medium text-[#0F172A] dark:text-[#F1F5F9] line-clamp-1 mt-0.5">
                      {item.title}
                    </div>
                    <div className="text-xs text-[#475569] dark:text-[#94A3B8] line-clamp-1 mt-0.5">
                      {item.subtitle}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="hidden sm:flex items-center justify-between border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 text-[11px] text-[#64748B] dark:border-[#1F2937] dark:bg-[#0D1117]/70 dark:text-[#94A3B8]">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="legal-mono font-medium">↑↓</kbd> navegar
            </span>
            <span>
              <kbd className="legal-mono font-medium">↵</kbd> abrir
            </span>
            <span>
              <kbd className="legal-mono font-medium">ESC</kbd> cerrar
            </span>
          </div>
          <span className="legal-mono">⌘K / Ctrl+K</span>
        </div>
      </div>
    </div>
  );
};
