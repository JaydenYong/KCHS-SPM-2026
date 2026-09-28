import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  X,
  List,
  CalendarDays,
  ChevronDown,
  Check,
  SlidersHorizontal,
  FlaskConical,
  TrendingUp,
  Palette,
  Layers,
  Sparkles,
  RotateCcw
} from 'lucide-react';
import { StreamId, Language, ViewMode } from '../types';
import { UI_DICTIONARY } from '../data/timetableData';

interface FilterControlsProps {
  lang: Language;
  stream: StreamId;
  setStream: (s: StreamId) => void;
  electives: string[];
  toggleElective: (code: string) => void;
  clearElectives: () => void;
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
  clearElectives,
  searchQuery,
  setSearchQuery,
  view,
  setView,
  totalFilteredCount,
  totalDaysCount,
}) => {
  const [streamDropdownOpen, setStreamDropdownOpen] = useState(false);
  const [electivesDropdownOpen, setElectivesDropdownOpen] = useState(false);

  const streamRef = useRef<HTMLDivElement>(null);
  const electivesRef = useRef<HTMLDivElement>(null);

  const t = (key: keyof typeof UI_DICTIONARY) => UI_DICTIONARY[key]?.[lang] || key;

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (streamRef.current && !streamRef.current.contains(e.target as Node)) {
        setStreamDropdownOpen(false);
      }
      if (electivesRef.current && !electivesRef.current.contains(e.target as Node)) {
        setElectivesDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const streamOptions: { id: StreamId; labelKey: keyof typeof UI_DICTIONARY; icon: React.ReactNode }[] = [
    {
      id: 'science',
      labelKey: 'stream_science',
      icon: <FlaskConical className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
    },
    {
      id: 'commerce',
      labelKey: 'stream_commerce',
      icon: <TrendingUp className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
    },
    {
      id: 'art_commerce',
      labelKey: 'stream_art_commerce',
      icon: <Palette className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
    },
    {
      id: 'all',
      labelKey: 'stream_all',
      icon: <Layers className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
    }
  ];

  const currentStream = streamOptions.find((s) => s.id === stream) || streamOptions[0];

  const electiveOptions = [
    {
      code: '2611',
      label: '2611 PSV',
      full: lang === 'zh' ? '视觉艺术 (Visual Arts)' : lang === 'ms' ? 'Pendidikan Seni Visual' : 'Visual Arts'
    },
    {
      code: '2206',
      label: '2206 Lit',
      full: lang === 'zh' ? '英文文学 (Literature in English)' : lang === 'ms' ? 'Kesusasteraan Inggeris' : 'Literature in English'
    }
  ];

  const hasActiveFilters = searchQuery !== '' || stream !== 'science' || electives.length > 0;

  const handleResetFilters = () => {
    setSearchQuery('');
    setStream('science');
    clearElectives();
  };

  return (
    <div className="mb-5 space-y-2.5 print:hidden">
      {/* Sleek Toolbar Container */}
      <div className="bg-[#fdf6e3] dark:bg-slate-900 p-2 sm:p-2.5 rounded-xl border border-stone-300/80 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-2.5">
        
        {/* Left / Center Section: Aesthetic Search Bar */}
        <div className="relative flex-1 max-w-full md:max-w-md">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-stone-500 dark:text-slate-400 absolute left-3 pointer-events-none" />
            <input
              id="search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('search_placeholder')}
              className="w-full pl-9 pr-8 py-2 text-xs rounded-lg border border-stone-300/80 dark:border-slate-800 bg-[#eee8d5]/70 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-stone-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all font-sans font-medium"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 p-0.5 rounded-full text-stone-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Right Section: Stream Dropdown, Electives Dropdown, and View Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Stream Dropdown */}
          <div className="relative" ref={streamRef}>
            <button
              id="stream-dropdown-btn"
              onClick={() => {
                setStreamDropdownOpen(!streamDropdownOpen);
                setElectivesDropdownOpen(false);
              }}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg border border-stone-300/80 dark:border-slate-700 bg-[#eee8d5] dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:bg-[#e4dcbf] dark:hover:bg-slate-700 cursor-pointer transition-colors shadow-2xs"
            >
              <span>{currentStream.icon}</span>
              <span>{t(currentStream.labelKey)}</span>
              <ChevronDown className={`w-3.5 h-3.5 text-stone-500 transition-transform ${streamDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {streamDropdownOpen && (
              <div className="absolute left-0 sm:left-auto sm:right-0 mt-1.5 w-56 rounded-xl border border-stone-300/80 dark:border-slate-800 bg-[#fdf6e3] dark:bg-slate-900 shadow-xl z-30 py-1 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
                <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 border-b border-stone-200 dark:border-slate-800">
                  {t('stream_label')}
                </div>
                {streamOptions.map((s) => {
                  const isSelected = stream === s.id;
                  return (
                    <button
                      key={s.id}
                      onClick={() => {
                        setStream(s.id);
                        setStreamDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs font-bold flex items-center justify-between gap-2 hover:bg-[#eee8d5] dark:hover:bg-slate-800 cursor-pointer transition-colors ${
                        isSelected ? 'text-blue-600 dark:text-blue-400 bg-blue-50/60 dark:bg-blue-950/40' : 'text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {s.icon}
                        <span>{t(s.labelKey)}</span>
                      </div>
                      {isSelected && <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Electives Dropdown */}
          <div className="relative" ref={electivesRef}>
            <button
              id="electives-dropdown-btn"
              onClick={() => {
                setElectivesDropdownOpen(!electivesDropdownOpen);
                setStreamDropdownOpen(false);
              }}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg border border-stone-300/80 dark:border-slate-700 bg-[#eee8d5] dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:bg-[#e4dcbf] dark:hover:bg-slate-700 cursor-pointer transition-colors shadow-2xs"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>{t('electives_label')}</span>
              {electives.length > 0 && (
                <span className="w-4 h-4 rounded-full bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center">
                  {electives.length}
                </span>
              )}
              <ChevronDown className={`w-3.5 h-3.5 text-stone-500 transition-transform ${electivesDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {electivesDropdownOpen && (
              <div className="absolute left-0 sm:left-auto sm:right-0 mt-1.5 w-64 rounded-xl border border-stone-300/80 dark:border-slate-800 bg-[#fdf6e3] dark:bg-slate-900 shadow-xl z-30 py-1 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
                <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 border-b border-stone-200 dark:border-slate-800 flex items-center justify-between">
                  <span>{t('electives')}</span>
                  {electives.length > 0 && (
                    <button
                      onClick={clearElectives}
                      className="text-[10px] text-blue-600 dark:text-blue-400 hover:underline cursor-pointer lowercase"
                    >
                      {t('clear_all_electives')}
                    </button>
                  )}
                </div>

                <div className="p-1 space-y-0.5">
                  {electiveOptions.map((e) => {
                    const isChecked = electives.includes(e.code);
                    return (
                      <button
                        key={e.code}
                        onClick={() => toggleElective(e.code)}
                        className="w-full text-left p-2 rounded-lg text-xs font-semibold flex items-center justify-between gap-2 hover:bg-[#eee8d5] dark:hover:bg-slate-800 cursor-pointer transition-colors"
                      >
                        <div>
                          <div className="font-bold text-slate-900 dark:text-slate-100 font-mono">
                            {e.label}
                          </div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400">
                            {e.full}
                          </div>
                        </div>

                        <div
                          className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                            isChecked
                              ? 'bg-blue-600 border-blue-600 text-white'
                              : 'border-stone-400 dark:border-slate-600 bg-transparent'
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* View Mode Segment Switcher: List vs Calendar */}
          <div className="flex bg-[#eee8d5] dark:bg-slate-800 p-0.5 rounded-lg border border-stone-300/80 dark:border-slate-700 shrink-0">
            <button
              id="view-list-btn"
              onClick={() => setView('list')}
              title={t('view_list')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                view === 'list'
                  ? 'bg-[#fdf6e3] dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs'
                  : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-slate-100'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>{t('view_list')}</span>
            </button>

            <button
              id="view-calendar-btn"
              onClick={() => setView('calendar')}
              title={t('view_calendar')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                view === 'calendar' || view === 'week'
                  ? 'bg-[#fdf6e3] dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs'
                  : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-slate-100'
              }`}
            >
              <CalendarDays className="w-3.5 h-3.5" />
              <span>{t('view_calendar')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sub-bar: Compact Stats & Active Filters Indicator */}
      <div className="flex items-center justify-between px-1 text-xs">
        <div className="flex items-center gap-2 font-mono text-[11px] text-slate-700 dark:text-slate-300">
          <span className="font-bold text-slate-900 dark:text-slate-100">
            {totalFilteredCount} {t('filter_papers_count')}
          </span>
          <span>•</span>
          <span className="font-bold text-slate-900 dark:text-slate-100">
            {totalDaysCount} {t('days_count')}
          </span>

          {searchQuery && (
            <span className="hidden sm:inline font-sans text-blue-700 dark:text-blue-400 font-semibold">
              (&quot;{searchQuery}&quot;)
            </span>
          )}
        </div>

        {hasActiveFilters && (
          <button
            onClick={handleResetFilters}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>{t('clear_filters')}</span>
          </button>
        )}
      </div>
    </div>
  );
};
