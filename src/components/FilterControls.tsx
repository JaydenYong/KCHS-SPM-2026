import React from 'react';
import {
  FlaskConical,
  TrendingUp,
  Palette,
  Layers,
  Search,
  X,
  List,
  Columns3,
  CalendarDays,
  SlidersHorizontal,
  Check
} from 'lucide-react';
import { StreamId, Language, ViewMode } from '../types';
import { UI_DICTIONARY } from '../data/timetableData';

interface FilterControlsProps {
  lang: Language;
  stream: StreamId;
  setStream: (s: StreamId) => void;
  electives: string[];
  toggleElective: (code: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  view: ViewMode;
  setView: (v: ViewMode) => void;
  totalFilteredCount: number;
  totalDaysCount: number;
}

export const FilterControls: React.FC<FilterControlsProps> = ({
  lang,
  stream,
  setStream,
  electives,
  toggleElective,
  searchQuery,
  setSearchQuery,
  view,
  setView,
  totalFilteredCount,
  totalDaysCount,
}) => {
  const t = (key: keyof typeof UI_DICTIONARY) => UI_DICTIONARY[key]?.[lang] || key;

  const streamOptions: { id: StreamId; labelKey: keyof typeof UI_DICTIONARY; icon: React.ReactNode }[] = [
    {
      id: 'science',
      labelKey: 'stream_science',
      icon: <FlaskConical className="w-3.5 h-3.5" />
    },
    {
      id: 'commerce',
      labelKey: 'stream_commerce',
      icon: <TrendingUp className="w-3.5 h-3.5" />
    },
    {
      id: 'art_commerce',
      labelKey: 'stream_art_commerce',
      icon: <Palette className="w-3.5 h-3.5" />
    },
    {
      id: 'all',
      labelKey: 'stream_all',
      icon: <Layers className="w-3.5 h-3.5" />
    }
  ];

  const electiveOptions = [
    {
      code: '2611',
      label: '2611 PSV',
      full: lang === 'zh' ? '视觉艺术' : lang === 'ms' ? 'P. Seni Visual' : 'Visual Arts'
    },
    {
      code: '2206',
      label: '2206 Lit (EN)',
      full: lang === 'zh' ? '英文文学' : lang === 'ms' ? 'Kes. Inggeris' : 'Literature in English'
    }
  ];

  return (
    <div className="mb-4 space-y-2.5 print:hidden">
      {/* Top Filter Bar: Stream Tabs + Search + 3-Way View Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 bg-[#fdf6e3] dark:bg-slate-900 p-2 sm:p-2.5 rounded-lg border border-slate-300 dark:border-slate-800 shadow-xs">
        {/* Stream Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {streamOptions.map((s) => {
            const isActive = stream === s.id;
            return (
              <button
                key={s.id}
                id={`stream-tab-${s.id}`}
                onClick={() => setStream(s.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold transition-colors border ${
                  isActive
                    ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                    : 'bg-[#eee8d5] dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-600'
                }`}
              >
                <span className={isActive ? 'text-white' : 'text-blue-600 dark:text-blue-400'}>
                  {s.icon}
                </span>
                <span>{t(s.labelKey)}</span>
              </button>
            );
          })}
        </div>

        {/* Search & 3-Way View Switcher */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          {/* Search Box */}
          <div className="relative flex-1 sm:w-52">
            <Search className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              id="search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('search_placeholder')}
              className="w-full pl-8 pr-7 py-1 text-xs rounded border border-slate-300 dark:border-slate-700 bg-[#eee8d5] dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:border-blue-500 font-medium"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* 3-View Switcher: List, Kanban, Calendar */}
          <div className="flex bg-[#eee8d5] dark:bg-slate-800 p-0.5 rounded border border-slate-300 dark:border-slate-700 shrink-0">
            <button
              id="view-list-btn"
              onClick={() => setView('list')}
              title={t('view_list')}
              className={`px-2.5 py-1 rounded text-xs font-bold flex items-center gap-1 transition-all ${
                view === 'list'
                  ? 'bg-[#fdf6e3] dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs'
                  : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-slate-100'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span className="hidden md:inline">{t('view_list')}</span>
              <span className="md:hidden">List</span>
            </button>

            <button
              id="view-kanban-btn"
              onClick={() => setView('kanban')}
              title={t('view_kanban')}
              className={`px-2.5 py-1 rounded text-xs font-bold flex items-center gap-1 transition-all ${
                view === 'kanban'
                  ? 'bg-[#fdf6e3] dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs'
                  : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-slate-100'
              }`}
            >
              <Columns3 className="w-3.5 h-3.5" />
              <span className="hidden md:inline">{t('view_kanban')}</span>
              <span className="md:hidden">Kanban</span>
            </button>

            <button
              id="view-calendar-btn"
              onClick={() => setView('calendar')}
              title={t('view_calendar')}
              className={`px-2.5 py-1 rounded text-xs font-bold flex items-center gap-1 transition-all ${
                view === 'calendar'
                  ? 'bg-[#fdf6e3] dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs'
                  : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-slate-100'
              }`}
            >
              <CalendarDays className="w-3.5 h-3.5" />
              <span className="hidden md:inline">{t('view_calendar')}</span>
              <span className="md:hidden">Cal</span>
            </button>
          </div>
        </div>
      </div>

      {/* Row 2: Elective Toggles & High Density Stats */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs">
        {/* Electives */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 flex items-center gap-1">
            <SlidersHorizontal className="w-3 h-3 text-blue-600 dark:text-blue-400" />
            {t('electives')}:
          </span>
          {electiveOptions.map((e) => {
            const isChecked = electives.includes(e.code);
            return (
              <button
                key={e.code}
                id={`elective-toggle-${e.code}`}
                onClick={() => toggleElective(e.code)}
                className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-semibold border transition-all cursor-pointer ${
                  isChecked
                    ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-400 dark:border-blue-700 text-blue-800 dark:text-blue-200'
                    : 'bg-[#fdf6e3] dark:bg-slate-900 border-slate-300 dark:border-slate-800 text-slate-800 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-700'
                }`}
              >
                <div
                  className={`w-3 h-3 rounded-xs flex items-center justify-center border transition-colors ${
                    isChecked
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'border-slate-400 dark:border-slate-600 bg-[#fdf6e3] dark:bg-slate-800'
                  }`}
                >
                  {isChecked && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                </div>
                <span className="font-mono text-[11px] font-bold">{e.label}</span>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 font-normal">
                  ({e.full})
                </span>
              </button>
            );
          })}
        </div>

        {/* Counter Info */}
        <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-mono text-[11px]">
          <span className="font-bold text-slate-900 dark:text-slate-100">
            {totalFilteredCount} {t('filter_papers_count')}
          </span>
          <span>/</span>
          <span className="font-bold text-slate-900 dark:text-slate-100">
            {totalDaysCount} {t('days_count')}
          </span>
          {searchQuery && (
            <span className="text-blue-700 dark:text-blue-400 font-sans font-bold">
              (Filter: &quot;{searchQuery}&quot;)
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
