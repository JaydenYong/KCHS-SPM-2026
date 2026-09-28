import React, { useState, useEffect, useMemo } from 'react';
import {
  CalendarX,
  RotateCcw
} from 'lucide-react';
import { Language, StreamId, ViewMode, ExamSession } from './types';
import {
  RAW_TIMETABLE_DATA,
  SUBJECT_DICTIONARY,
  UI_DICTIONARY
} from './data/timetableData';
import { Header } from './components/Header';
import { CountdownBanner } from './components/CountdownBanner';
import { FilterControls } from './components/FilterControls';
import { ListView } from './components/ListView';
import { CalendarView } from './components/CalendarView';
import { WeeklyView } from './components/WeeklyView';
import { PaperModal } from './components/PaperModal';
import { Footer } from './components/Footer';
import { downloadICS } from './utils/calendarExport';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('spm-lang');
    return (saved as Language) || 'zh';
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('spm-theme');
    if (saved) return saved === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [stream, setStream] = useState<StreamId>('science');
  const [electives, setElectives] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [view, setView] = useState<ViewMode>('list');
  const [selectedWeekMonday, setSelectedWeekMonday] = useState<string>('2026-10-26');
  const [selectedSession, setSelectedSession] = useState<ExamSession | null>(null);

  // Synchronized smooth day/night mode transition without individual element flickering
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('theme-transitioning');
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('spm-theme', isDark ? 'dark' : 'light');

    const timer = setTimeout(() => {
      root.classList.remove('theme-transitioning');
    }, 260);
    return () => clearTimeout(timer);
  }, [isDark]);

  // Sync language to storage
  useEffect(() => {
    localStorage.setItem('spm-lang', lang);
  }, [lang]);

  const t = (key: keyof typeof UI_DICTIONARY) => UI_DICTIONARY[key]?.[lang] || key;

  const toggleElective = (code: string) => {
    setElectives((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const clearElectives = () => {
    setElectives([]);
  };

  // Filter sessions
  const filteredSessions = useMemo(() => {
    return RAW_TIMETABLE_DATA.filter((session) => {
      // 1. Stream filter
      let matchesStream = false;
      if (stream === 'all') {
        matchesStream = true;
      } else {
        const isCommon = session.streams.includes('common');
        const isSelectedStream = session.streams.includes(stream);
        const isSelectedElective = electives.includes(session.subject_code);
        matchesStream = isCommon || isSelectedStream || isSelectedElective;
      }

      if (!matchesStream) return false;

      // 2. Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const subjectInfo = SUBJECT_DICTIONARY[session.subject_code];
        const matchCode = session.code.toLowerCase().includes(q);
        const matchSubjCode = session.subject_code.toLowerCase().includes(q);
        const matchPaper = session.paper.toLowerCase().includes(q);
        const matchBM = subjectInfo?.ms.toLowerCase().includes(q) || false;
        const matchEN = subjectInfo?.en.toLowerCase().includes(q) || false;
        const matchZH = subjectInfo?.zh.toLowerCase().includes(q) || false;

        return matchCode || matchSubjCode || matchPaper || matchBM || matchEN || matchZH;
      }

      return true;
    }).sort(
      (a, b) =>
        new Date(a.date).getTime() - new Date(b.date).getTime() ||
        a.time_start.localeCompare(b.time_start)
    );
  }, [stream, electives, searchQuery]);

  // Group by date
  const groupedByDate = useMemo(() => {
    return filteredSessions.reduce<Record<string, ExamSession[]>>((acc, session) => {
      if (!acc[session.date]) {
        acc[session.date] = [];
      }
      acc[session.date].push(session);
      return acc;
    }, {});
  }, [filteredSessions]);

  const uniqueDaysCount = Object.keys(groupedByDate).length;

  const handleExportAll = () => {
    downloadICS(filteredSessions, lang);
  };

  const handlePrint = () => {
    if (view !== 'list') {
      setView('list');
      setTimeout(() => {
        window.print();
      }, 150);
    } else {
      window.print();
    }
  };

  const handleResetFilters = () => {
    setStream('science');
    setElectives([]);
    setSearchQuery('');
  };

  const handleOpenWeekView = (mondayDate: string) => {
    setSelectedWeekMonday(mondayDate);
    setView('week');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fdf6e3] dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Aesthetic Printable Header (Visible only during printing) */}
      <div id="print-header" className="border-b-2 border-slate-900 pb-3 mb-5">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-black tracking-tight text-slate-950">
              SPM 2026 Examination Timetable
            </h1>
            <p className="text-xs font-bold text-slate-700 mt-0.5">
              Kuen Cheng High School (吉隆坡坤成中学)
            </p>
          </div>
          <div className="text-right text-[11px] text-slate-600 font-mono space-y-0.5">
            <div className="font-bold text-slate-900">{t(`stream_${stream}` as keyof typeof UI_DICTIONARY)}</div>
            <div>{filteredSessions.length} {t('filter_papers_count')} • {uniqueDaysCount} {t('days_count')}</div>
            <div className="text-[10px] text-slate-500">Unofficial Schedule • © EJ</div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <Header
        lang={lang}
        setLang={setLang}
        isDark={isDark}
        setIsDark={setIsDark}
        onExportCalendar={handleExportAll}
        onPrint={handlePrint}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 pt-4 pb-8">
        {/* Countdown Banner */}
        <CountdownBanner lang={lang} firstSession={filteredSessions[0]} />

        {/* Reworked Filter Controls & Aesthetic Search */}
        <FilterControls
          lang={lang}
          stream={stream}
          setStream={setStream}
          electives={electives}
          toggleElective={toggleElective}
          clearElectives={clearElectives}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          view={view}
          setView={setView}
          totalFilteredCount={filteredSessions.length}
          totalDaysCount={uniqueDaysCount}
        />

        {/* Dynamic Views: List / Calendar / Weekly */}
        {filteredSessions.length > 0 ? (
          view === 'list' ? (
            <ListView
              groupedByDate={groupedByDate}
              lang={lang}
              onSelectSession={setSelectedSession}
            />
          ) : view === 'calendar' ? (
            <CalendarView
              groupedByDate={groupedByDate}
              filteredSessions={filteredSessions}
              allSessions={filteredSessions}
              lang={lang}
              onSelectSession={setSelectedSession}
              onOpenWeekView={handleOpenWeekView}
            />
          ) : (
            <WeeklyView
              currentMonday={selectedWeekMonday}
              onNavigateWeek={setSelectedWeekMonday}
              onBackToCalendar={() => setView('calendar')}
              sessions={filteredSessions}
              lang={lang}
              onSelectSession={setSelectedSession}
            />
          )
        ) : (
          /* Empty State */
          <div className="my-8 p-6 sm:p-10 text-center bg-[#fdf6e3] dark:bg-slate-900 rounded-xl border border-dashed border-stone-300/80 dark:border-slate-800 max-w-md mx-auto space-y-3 shadow-xs">
            <div className="w-12 h-12 mx-auto rounded-xl bg-[#eee8d5] dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400">
              <CalendarX className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
                {t('no_results')}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                {lang === 'zh'
                  ? '请尝试更改所选科目类别或清除搜索关键词。'
                  : lang === 'ms'
                  ? 'Sila cuba tukar aliran dipilih atau padam kata kunci carian.'
                  : 'Try selecting a different stream or clear your search keyword.'}
              </p>
            </div>
            <button
              id="reset-filters-btn"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors cursor-pointer shadow-xs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t('clear_filters')}</span>
            </button>
          </div>
        )}
      </main>

      {/* Paper Details Modal */}
      <PaperModal
        session={selectedSession}
        lang={lang}
        onClose={() => setSelectedSession(null)}
      />

      {/* Footer */}
      <Footer lang={lang} />
    </div>
  );
}
