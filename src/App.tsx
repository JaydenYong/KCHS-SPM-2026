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
import { KanbanView } from './components/KanbanView';
import { CalendarView } from './components/CalendarView';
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
  const [selectedSession, setSelectedSession] = useState<ExamSession | null>(null);

  // Sync theme to document element
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('spm-theme', isDark ? 'dark' : 'light');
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
    window.print();
  };

  const handleResetFilters = () => {
    setStream('science');
    setElectives([]);
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fdf6e3] dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Printable Header (Visible only during printing) */}
      <div id="print-header" className="p-4 border-b border-slate-300">
        <h1 className="text-xl font-bold text-black">Kuen Cheng High School • SPM 2026 Examination Timetable</h1>
        <p className="text-sm text-slate-700">
          Stream: {t(`stream_${stream}` as keyof typeof UI_DICTIONARY)} | Total Papers: {filteredSessions.length} | Generated on {new Date().toLocaleDateString()}
        </p>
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

        {/* Filter Controls & Search */}
        <FilterControls
          lang={lang}
          stream={stream}
          setStream={setStream}
          electives={electives}
          toggleElective={toggleElective}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          view={view}
          setView={setView}
          totalFilteredCount={filteredSessions.length}
          totalDaysCount={uniqueDaysCount}
        />

        {/* Dynamic Views: List / Kanban / Calendar */}
        {filteredSessions.length > 0 ? (
          view === 'list' ? (
            <ListView
              groupedByDate={groupedByDate}
              lang={lang}
              onSelectSession={setSelectedSession}
            />
          ) : view === 'kanban' ? (
            <KanbanView
              groupedByDate={groupedByDate}
              lang={lang}
              onSelectSession={setSelectedSession}
            />
          ) : (
            <CalendarView
              groupedByDate={groupedByDate}
              lang={lang}
              onSelectSession={setSelectedSession}
            />
          )
        ) : (
          /* Empty State */
          <div className="my-8 p-6 sm:p-10 text-center bg-[#fdf6e3] dark:bg-slate-900 rounded-lg border border-dashed border-slate-300 dark:border-slate-800 max-w-md mx-auto space-y-3 shadow-xs">
            <div className="w-12 h-12 mx-auto rounded-lg bg-[#eee8d5] dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400">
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
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded bg-blue-600 hover:bg-blue-700 text-white transition-colors cursor-pointer"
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
