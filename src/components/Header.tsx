import React from 'react';
import {
  Sun,
  Moon,
  Printer,
  CalendarPlus,
} from 'lucide-react';
import { Language } from '../types';
import { UI_DICTIONARY } from '../data/timetableData';

interface HeaderProps {
  lang: Language;
  setLang: (l: Language) => void;
  isDark: boolean;
  setIsDark: (dark: boolean) => void;
  onExportCalendar: () => void;
  onPrint: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  setLang,
  isDark,
  setIsDark,
  onExportCalendar,
  onPrint,
}) => {
  const t = (key: keyof typeof UI_DICTIONARY) => UI_DICTIONARY[key]?.[lang] || key;

  return (
    <header className="sticky top-0 z-40 bg-[#fdf6e3] dark:bg-slate-900 border-b border-stone-300/80 dark:border-slate-800 shrink-0 print:hidden shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
        {/* Left: Simplified Title (No Logo, No KSSM badge) */}
        <div className="flex flex-col justify-center min-w-0">
          <h1 className="text-lg sm:text-xl font-black leading-tight text-slate-900 dark:text-slate-100 tracking-tight">
            SPM 2026
          </h1>
          <p className="text-[11px] sm:text-xs font-semibold text-slate-600 dark:text-slate-400 tracking-normal truncate">
            Kuen Cheng High School
          </p>
        </div>

        {/* Right: Actions (Print / PDF, ICS, Language, Theme) - Share Removed */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Print / PDF Button (Always active and accessible) */}
          <button
            id="print-schedule-btn"
            onClick={onPrint}
            title={t('print_schedule')}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-bold rounded-lg border border-stone-300/80 dark:border-slate-700 bg-[#eee8d5] dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-[#e4dcbf] dark:hover:bg-slate-700 cursor-pointer shadow-2xs transition-colors"
          >
            <Printer className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>{lang === 'zh' ? '打印 PDF' : lang === 'ms' ? 'Cetak PDF' : 'Print PDF'}</span>
          </button>

          {/* Export .ICS Calendar */}
          <button
            id="export-calendar-btn"
            onClick={onExportCalendar}
            title={t('export_calendar')}
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold rounded-lg border border-stone-300/80 dark:border-slate-700 bg-[#eee8d5] dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-[#e4dcbf] dark:hover:bg-slate-700 cursor-pointer shadow-2xs transition-colors"
          >
            <CalendarPlus className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span className="font-mono text-[11px]">.ICS</span>
          </button>

          {/* Language Selector */}
          <div className="flex bg-[#eee8d5] dark:bg-slate-800 p-0.5 rounded-lg border border-stone-300/80 dark:border-slate-700">
            {(['zh', 'en', 'ms'] as Language[]).map((l) => (
              <button
                key={l}
                id={`lang-btn-${l}`}
                onClick={() => setLang(l)}
                className={`px-2 sm:px-2.5 py-1 text-xs font-bold rounded-md uppercase cursor-pointer transition-colors ${
                  lang === l
                    ? 'bg-[#fdf6e3] dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs'
                    : 'text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-slate-100'
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          {/* Day / Night Mode Toggle */}
          <button
            id="theme-toggle-btn"
            onClick={() => setIsDark(!isDark)}
            aria-label="Toggle dark/light mode"
            className="p-2 rounded-lg border border-stone-300/80 dark:border-slate-700 bg-[#eee8d5] dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-[#e4dcbf] dark:hover:bg-slate-700 cursor-pointer shadow-2xs transition-colors"
          >
            <div className="transition-transform duration-200 transform active:scale-90">
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700 dark:text-slate-300" />
              )}
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};
