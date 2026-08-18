import React, { useState } from 'react';
import {
  GraduationCap,
  Sun,
  Moon,
  Printer,
  CalendarPlus,
  Share2,
  Check,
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
  const [copied, setCopied] = useState(false);
  const t = (key: keyof typeof UI_DICTIONARY) => UI_DICTIONARY[key]?.[lang] || key;

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'SPM 2026 Timetable - Kuen Cheng High School',
          text: 'Check the official SPM 2026 examination schedule for Kuen Cheng High School',
          url: window.location.href,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#fdf6e3] dark:bg-slate-900 border-b border-slate-300 dark:border-slate-800 transition-colors duration-200 shrink-0 print:hidden shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4">
        {/* Left: School Emblem & App Title */}
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <div className="w-9 h-9 sm:w-10 sm:h-10 bg-blue-600 rounded flex items-center justify-center text-white font-black text-lg sm:text-xl shrink-0 shadow-xs">
            <span>KC</span>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-sm sm:text-base font-bold leading-none text-slate-900 dark:text-slate-100 truncate">
                {t('title')}
              </h1>
              <span className="hidden md:inline-flex items-center gap-1 text-[9px] font-bold px-1.5 py-0.5 rounded bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300 border border-blue-200 dark:border-blue-900 uppercase tracking-wide">
                <GraduationCap className="w-2.5 h-2.5" />
                2026 KSSM
              </span>
            </div>
            <p className="text-[10px] uppercase tracking-widest text-slate-600 dark:text-slate-400 font-semibold mt-1 truncate">
              {t('subtitle')}
            </p>
          </div>
        </div>

        {/* Right: Actions (Language, Export, Print, Share, Theme) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Quick Actions */}
          <div className="hidden lg:flex items-center gap-1.5 mr-1">
            <button
              id="export-calendar-btn"
              onClick={onExportCalendar}
              title={t('export_calendar')}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold rounded border border-slate-300 dark:border-slate-700 bg-[#eee8d5] dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-[#e4dcbf] dark:hover:bg-slate-700 transition-colors"
            >
              <CalendarPlus className="w-3 h-3 text-blue-600 dark:text-blue-400" />
              <span className="font-mono text-[11px]">.ICS</span>
            </button>

            <button
              id="print-schedule-btn"
              onClick={onPrint}
              title={t('print_schedule')}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold rounded border border-slate-300 dark:border-slate-700 bg-[#eee8d5] dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-[#e4dcbf] dark:hover:bg-slate-700 transition-colors"
            >
              <Printer className="w-3 h-3 text-slate-600 dark:text-slate-400" />
              <span>{lang === 'zh' ? '打印' : lang === 'ms' ? 'Cetak' : 'Print'}</span>
            </button>

            <button
              id="share-schedule-btn"
              onClick={handleShare}
              title={t('share')}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold rounded border border-slate-300 dark:border-slate-700 bg-[#eee8d5] dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-[#e4dcbf] dark:hover:bg-slate-700 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-emerald-700 dark:text-emerald-400 text-[11px] font-bold">
                    {lang === 'zh' ? '已复制' : lang === 'ms' ? 'Disalin' : 'Copied'}
                  </span>
                </>
              ) : (
                <>
                  <Share2 className="w-3 h-3 text-slate-600 dark:text-slate-400" />
                  <span>{lang === 'zh' ? '分享' : lang === 'ms' ? 'Kongsi' : 'Share'}</span>
                </>
              )}
            </button>
          </div>

          {/* Language Selector */}
          <div className="flex bg-[#eee8d5] dark:bg-slate-800 p-0.5 rounded border border-slate-300 dark:border-slate-700">
            {(['zh', 'en', 'ms'] as Language[]).map((l) => (
              <button
                key={l}
                id={`lang-btn-${l}`}
                onClick={() => setLang(l)}
                className={`px-2 sm:px-2.5 py-0.5 text-xs font-bold rounded transition-all uppercase ${
                  lang === l
                    ? 'bg-[#fdf6e3] dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs'
                    : 'text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-slate-100'
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          {/* Dark / Light Toggle */}
          <button
            id="theme-toggle-btn"
            onClick={() => setIsDark(!isDark)}
            aria-label="Toggle theme"
            className="p-1.5 sm:p-2 rounded border border-slate-300 dark:border-slate-700 bg-[#eee8d5] dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-[#e4dcbf] dark:hover:bg-slate-700 transition-colors"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
