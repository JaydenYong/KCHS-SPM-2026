import React, { useState, useMemo } from 'react';
import {
  Clock,
  ChevronRight,
  Calendar as CalendarIcon,
  CheckCircle2,
} from 'lucide-react';
import { ExamSession, Language } from '../types';
import {
  SUBJECT_DICTIONARY,
  UI_DICTIONARY,
  getLocalizedPaperType,
} from '../data/timetableData';
import {
  isMultiDaySession,
  isSessionPassed,
} from '../utils/weekUtils';

interface CalendarViewProps {
  allSessions?: ExamSession[];
  filteredSessions?: ExamSession[];
  groupedByDate?: Record<string, ExamSession[]>;
  lang: Language;
  onSelectSession: (session: ExamSession) => void;
  onOpenWeekView: (mondayDate: string) => void;
}

const WEEKDAY_NAMES: Record<Language, string[]> = {
  en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  ms: ['Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab', 'Ahd'],
  zh: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
};

const MONTH_OPTIONS = [
  { year: 2026, month: 9, nameKey: { en: 'October 2026', ms: 'Oktober 2026', zh: '2026年 10月' } },
  { year: 2026, month: 10, nameKey: { en: 'November 2026', ms: 'November 2026', zh: '2026年 11月' } },
  { year: 2026, month: 11, nameKey: { en: 'December 2026', ms: 'Disember 2026', zh: '2026年 12月' } },
  { year: 2027, month: 0, nameKey: { en: 'January 2027', ms: 'Januari 2027', zh: '2027年 1月' } },
];

export const CalendarView: React.FC<CalendarViewProps> = ({
  allSessions,
  filteredSessions,
  groupedByDate: propGroupedByDate,
  lang,
  onSelectSession,
  onOpenWeekView,
}) => {
  const [selectedMonthIndex, setSelectedMonthIndex] = useState<number | 'all'>('all');
  const t = (key: keyof typeof UI_DICTIONARY) => UI_DICTIONARY[key]?.[lang] || key;

  // Resilient fallback: support both filteredSessions and allSessions props
  const sessions: ExamSession[] = useMemo(() => {
    if (filteredSessions && Array.isArray(filteredSessions)) return filteredSessions;
    if (allSessions && Array.isArray(allSessions)) return allSessions;
    return [];
  }, [filteredSessions, allSessions]);

  // Group sessions by date
  const groupedByDate: Record<string, ExamSession[]> = useMemo(() => {
    if (propGroupedByDate) return propGroupedByDate;
    return sessions.reduce(
      (acc: Record<string, ExamSession[]>, session) => {
        if (!acc[session.date]) {
          acc[session.date] = [];
        }
        acc[session.date].push(session);
        return acc;
      },
      {} as Record<string, ExamSession[]>
    );
  }, [propGroupedByDate, sessions]);

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'Oral':
        return {
          chip: 'bg-amber-100 hover:bg-amber-200 dark:bg-amber-950/90 dark:hover:bg-amber-900 text-amber-950 dark:text-amber-100 border-amber-300 dark:border-amber-800',
          dot: 'bg-amber-500',
        };
      case 'Practical':
        return {
          chip: 'bg-purple-100 hover:bg-purple-200 dark:bg-purple-950/90 dark:hover:bg-purple-900 text-purple-950 dark:text-purple-100 border-purple-300 dark:border-purple-800',
          dot: 'bg-purple-500',
        };
      case 'Listening':
        return {
          chip: 'bg-blue-100 hover:bg-blue-200 dark:bg-blue-950/90 dark:hover:bg-blue-900 text-blue-950 dark:text-blue-100 border-blue-300 dark:border-blue-800',
          dot: 'bg-blue-500',
        };
      default:
        return {
          chip: 'bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-950/90 dark:hover:bg-emerald-900 text-emerald-950 dark:text-emerald-100 border-emerald-300 dark:border-emerald-800',
          dot: 'bg-emerald-500',
        };
    }
  };

  const activeMonths =
    selectedMonthIndex === 'all'
      ? MONTH_OPTIONS
      : [MONTH_OPTIONS[selectedMonthIndex]];

  return (
    <div className="space-y-6">
      {/* Month Selector Pills & Legend */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#fdf6e3] dark:bg-slate-900 p-2.5 rounded-xl border border-stone-300/80 dark:border-slate-800 shadow-xs print:hidden">
        {/* Month Selector Buttons */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            id="month-btn-all"
            onClick={() => setSelectedMonthIndex('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              selectedMonthIndex === 'all'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-[#eee8d5] dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-stone-300 dark:border-slate-700 hover:bg-[#e4dcbf] dark:hover:bg-slate-700'
            }`}
          >
            {lang === 'zh' ? '全部月份' : lang === 'ms' ? 'Semua Bulan' : 'All Months'}
          </button>

          {MONTH_OPTIONS.map((m, idx) => (
            <button
              key={`${m.year}-${m.month}`}
              id={`month-btn-${idx}`}
              onClick={() => setSelectedMonthIndex(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                selectedMonthIndex === idx
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-[#eee8d5] dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-stone-300 dark:border-slate-700 hover:bg-[#e4dcbf] dark:hover:bg-slate-700'
              }`}
            >
              {m.nameKey[lang]}
            </button>
          ))}
        </div>

        {/* Paper Type Color Legend */}
        <div className="flex items-center gap-3 text-[11px] flex-wrap">
          <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span>{t('type_oral')}</span>
          </span>
          <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
            <span>{t('type_practical')}</span>
          </span>
          <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
            <span>{t('type_listening')}</span>
          </span>
          <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span>{t('type_written')}</span>
          </span>
        </div>
      </div>

      {/* Month Grids */}
      {activeMonths.map((monthConfig) => {
        const { year, month } = monthConfig;
        const firstDayOfMonth = new Date(year, month, 1);
        const lastDayOfMonth = new Date(year, month + 1, 0);

        // Monday-based indexing: Mon=0, Tue=1, ..., Sun=6
        let startDay = firstDayOfMonth.getDay() - 1;
        if (startDay === -1) startDay = 6;

        const totalDays = lastDayOfMonth.getDate();

        // Build array of days with padding
        const calendarCells: Array<{
          dayNumber?: number;
          dateStr?: string;
          isPadding?: boolean;
        }> = [];

        // Previous month padding
        const prevMonthLastDay = new Date(year, month, 0).getDate();
        for (let i = startDay - 1; i >= 0; i--) {
          const dayNum = prevMonthLastDay - i;
          const prevMonth = month === 0 ? 11 : month - 1;
          const prevYear = month === 0 ? year - 1 : year;
          const dateStr = `${prevYear}-${String(prevMonth + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
          calendarCells.push({
            dayNumber: dayNum,
            dateStr,
            isPadding: true,
          });
        }

        // Current month days (active dates)
        for (let d = 1; d <= totalDays; d++) {
          const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
          calendarCells.push({
            dayNumber: d,
            dateStr,
            isPadding: false,
          });
        }

        // Next month padding to complete row
        let nextDay = 1;
        while (calendarCells.length % 7 !== 0) {
          const nextMonth = month === 11 ? 0 : month + 1;
          const nextYear = month === 11 ? year + 1 : year;
          const dateStr = `${nextYear}-${String(nextMonth + 1).padStart(2, '0')}-${String(nextDay).padStart(2, '0')}`;
          calendarCells.push({
            dayNumber: nextDay,
            dateStr,
            isPadding: true,
          });
          nextDay++;
        }

        // Chunk into 7-day weeks
        const weeks: Array<typeof calendarCells> = [];
        for (let i = 0; i < calendarCells.length; i += 7) {
          weeks.push(calendarCells.slice(i, i + 7));
        }

        return (
          <div
            key={`${year}-${month}`}
            className="rounded-xl border border-stone-300/80 dark:border-slate-800 bg-[#fdf6e3] dark:bg-slate-900 shadow-sm overflow-hidden"
          >
            {/* Month Header Banner */}
            <div className="bg-[#eee8d5] dark:bg-slate-800 px-4 py-3 border-b border-stone-300/80 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 tracking-tight">
                {monthConfig.nameKey[lang]}
              </h3>
              <span className="text-xs font-mono font-semibold text-slate-600 dark:text-slate-400">
                Kuen Cheng SPM 2026
              </span>
            </div>

            {/* Calendar Table Header (Mon-Sun + Week Action Column) */}
            <div className="grid grid-cols-[repeat(7,1fr)_48px] sm:grid-cols-[repeat(7,1fr)_88px] border-b border-stone-300/80 dark:border-slate-800 bg-[#eee8d5]/80 dark:bg-slate-800/80 text-center font-bold text-xs text-slate-700 dark:text-slate-300">
              {WEEKDAY_NAMES[lang].map((dayName, idx) => (
                <div
                  key={idx}
                  className={`py-2 border-r border-stone-300/80 dark:border-slate-800 ${
                    idx >= 5 ? 'text-slate-500 bg-stone-200/30 dark:bg-slate-900/40' : ''
                  }`}
                >
                  {dayName}
                </div>
              ))}
              <div className="py-2 text-[11px] font-bold text-slate-600 dark:text-slate-400 flex items-center justify-center">
                <span className="hidden sm:inline">{t('view_week')}</span>
                <span className="sm:hidden">周</span>
              </div>
            </div>

            {/* Calendar Weeks */}
            <div className="divide-y divide-stone-200 dark:divide-slate-800">
              {weeks.map((weekDays, weekIdx) => {
                const weekMonday = weekDays[0].dateStr || '';

                // Identify active (non-padding) dates belonging strictly to THIS month
                const activeWeekDates = weekDays
                  .filter((c) => !c.isPadding && c.dateStr)
                  .map((c) => c.dateStr!);
                const monthWeekStartDate = activeWeekDates[0];
                const monthWeekEndDate = activeWeekDates[activeWeekDates.length - 1];

                // Identify multi-day sessions belonging strictly to this month's active dates
                const multiDaySessionsInWeek =
                  !monthWeekStartDate || !monthWeekEndDate
                    ? []
                    : sessions.filter((s) => {
                        if (!isMultiDaySession(s) || !s.date_end) return false;
                        // Avoid overlap with other months: only include if session intersects active dates of this month
                        return s.date <= monthWeekEndDate && s.date_end >= monthWeekStartDate;
                      });

                // Check if any day in this week has examinations
                const weekHasExams =
                  activeWeekDates.some((d) => (groupedByDate[d] || []).length > 0) ||
                  multiDaySessionsInWeek.length > 0;

                return (
                  <div
                    key={`week-${weekIdx}`}
                    className="grid grid-cols-[repeat(7,1fr)_48px] sm:grid-cols-[repeat(7,1fr)_88px] relative bg-[#fdf6e3] dark:bg-slate-900"
                  >
                    {/* 7 Days Area (Header Row + Multi-Day Span Row + Single-Day Cells) */}
                    <div className="col-span-7 flex flex-col">
                      
                      {/* Row 1: The 7 Column Header with Date Numbers */}
                      <div className="grid grid-cols-7 border-b border-stone-200/60 dark:border-slate-800/60">
                        {weekDays.map((cell, dayIdx) => {
                          const { dayNumber, dateStr, isPadding } = cell;
                          const singleDaySessions =
                            dateStr && !isPadding
                              ? (groupedByDate[dateStr] || []).filter((s) => !isMultiDaySession(s))
                              : [];
                          const hasSingleSessions = singleDaySessions.length > 0;
                          const isWeekend = dayIdx >= 5;

                          return (
                            <div
                              key={`head-${dayIdx}`}
                              className={`p-1 sm:p-1.5 border-r border-stone-200 dark:border-slate-800 flex items-center justify-between select-none ${
                                isPadding
                                  ? 'bg-stone-200/25 dark:bg-slate-950/60 opacity-40'
                                  : isWeekend
                                  ? 'bg-stone-100/30 dark:bg-slate-900/60'
                                  : ''
                              }`}
                            >
                              <span
                                className={`text-xs font-mono font-bold w-5 h-5 flex items-center justify-center rounded-full ${
                                  hasSingleSessions
                                    ? 'bg-blue-600 text-white shadow-2xs'
                                    : 'text-slate-700 dark:text-slate-300'
                                }`}
                              >
                                {dayNumber}
                              </span>

                              {hasSingleSessions && (
                                <span className="text-[10px] font-bold text-blue-700 dark:text-blue-400">
                                  {singleDaySessions.length}
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {/* Row 2: Multi-Day Spanning Banner Row (Extended across the days, same chip height) */}
                      {multiDaySessionsInWeek.map((multiSession) => {
                        // Calculate which active column index (0-6) it starts and ends on within this week
                        let startCol = -1;
                        let endCol = -1;

                        for (let col = 0; col < 7; col++) {
                          const c = weekDays[col];
                          if (!c.isPadding && c.dateStr) {
                            if (c.dateStr >= multiSession.date && c.dateStr <= multiSession.date_end!) {
                              if (startCol === -1) startCol = col;
                              endCol = col;
                            }
                          }
                        }

                        if (startCol === -1 || endCol === -1) return null;
                        const spanCols = endCol - startCol + 1;
                        const info = SUBJECT_DICTIONARY[multiSession.subject_code];
                        const localizedType = getLocalizedPaperType(multiSession.type, lang);
                        const isPassed = isSessionPassed(multiSession);

                        return (
                          <div
                            key={`multi-track-${multiSession.code}-${weekIdx}`}
                            className="grid grid-cols-7 px-1 py-1 border-b border-stone-200/60 dark:border-slate-800/60"
                          >
                            <div
                              onClick={() => onSelectSession(multiSession)}
                              style={{
                                gridColumnStart: startCol + 1,
                                gridColumnEnd: `span ${spanCols}`,
                              }}
                              className={`h-6 sm:h-6.5 px-2 rounded-md bg-amber-100 hover:bg-amber-200 dark:bg-amber-950/90 dark:hover:bg-amber-900 border border-amber-400 dark:border-amber-700 text-amber-950 dark:text-amber-100 shadow-2xs cursor-pointer transition-all flex items-center justify-between gap-1.5 overflow-hidden ${
                                isPassed ? 'opacity-40 grayscale line-through' : ''
                              }`}
                              title={`${multiSession.code} - ${info?.[lang] || multiSession.paper} (${multiSession.time_start} - ${multiSession.time_end})`}
                            >
                              <div className="flex items-center gap-1.5 min-w-0">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                                <span className="font-mono text-[10px] font-bold px-1 rounded bg-amber-200/80 dark:bg-amber-900/80 shrink-0">
                                  {multiSession.code}
                                </span>
                                <span className="font-bold text-[10px] sm:text-[11px] truncate">
                                  {info?.[lang] || multiSession.paper}
                                </span>
                                <span className="hidden md:inline text-[9px] opacity-80 shrink-0">
                                  ({localizedType})
                                </span>
                              </div>

                              <div className="flex items-center gap-1 shrink-0 text-[9px] sm:text-[10px] font-mono font-bold bg-amber-200/60 dark:bg-amber-900/60 px-1 py-0.5 rounded">
                                <Clock className="w-2.5 h-2.5 text-amber-700 dark:text-amber-300" />
                                <span>{multiSession.time_start}–{multiSession.time_end}</span>
                              </div>
                            </div>
                          </div>
                        );
                      })}

                      {/* Row 3: Single-Day Subject Chips in 7 Columns */}
                      <div className="grid grid-cols-7 min-h-[70px] sm:min-h-[85px] flex-1">
                        {weekDays.map((cell, dayIdx) => {
                          const { dateStr, isPadding } = cell;
                          // Avoid rendering subjects for previous/next month's padding cells
                          const singleDaySessions =
                            dateStr && !isPadding
                              ? (groupedByDate[dateStr] || []).filter((s) => !isMultiDaySession(s))
                              : [];
                          const isWeekend = dayIdx >= 5;

                          return (
                            <div
                              key={`body-${dayIdx}`}
                              className={`p-1 sm:p-1.5 border-r border-stone-200 dark:border-slate-800 space-y-1 transition-colors ${
                                isPadding
                                  ? 'bg-stone-200/25 dark:bg-slate-950/60 opacity-40'
                                  : isWeekend
                                  ? 'bg-stone-100/30 dark:bg-slate-900/60'
                                  : ''
                              }`}
                            >
                              {singleDaySessions.map((session) => {
                                const style = getTypeBadge(session.type);
                                const info = SUBJECT_DICTIONARY[session.subject_code];
                                const isPassed = isSessionPassed(session);

                                return (
                                  <div
                                    key={session.code}
                                    onClick={() => onSelectSession(session)}
                                    className={`p-1 rounded text-[10px] border ${style.chip} transition-all cursor-pointer truncate shadow-2xs group flex items-center gap-1 ${
                                      isPassed ? 'opacity-40 grayscale line-through' : ''
                                    }`}
                                    title={`${session.code} - ${info?.[lang] || session.paper} (${session.time_start} - ${session.time_end})`}
                                  >
                                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${style.dot}`} />
                                    <span className="font-mono font-bold shrink-0">{session.code}</span>
                                    <span className="truncate">{info?.[lang] || session.paper}</span>
                                  </div>
                                );
                              })}
                            </div>
                          );
                        })}
                      </div>

                    </div>

                    {/* Side Button to Open Weekly View for this Row */}
                    <div className="border-l border-stone-300/80 dark:border-slate-800 bg-[#eee8d5]/50 dark:bg-slate-800/50 flex flex-col items-center justify-center p-1">
                      <button
                        id={`open-week-btn-${weekIdx}`}
                        onClick={() => onOpenWeekView(weekMonday)}
                        title={t('open_week_view')}
                        className={`w-full h-full min-h-[60px] rounded-lg flex flex-col items-center justify-center gap-1 p-1 text-center transition-all cursor-pointer ${
                          weekHasExams
                            ? 'bg-blue-600/10 dark:bg-blue-900/30 hover:bg-blue-600 hover:text-white text-blue-700 dark:text-blue-400 border border-blue-300/80 dark:border-blue-800'
                            : 'bg-stone-200/50 dark:bg-slate-800 hover:bg-stone-300 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 border border-stone-300/60 dark:border-slate-700'
                        }`}
                      >
                        <CalendarIcon className="w-3.5 h-3.5 shrink-0" />
                        <span className="text-[10px] font-bold leading-tight hidden sm:inline">
                          {lang === 'zh' ? '周视图' : lang === 'ms' ? 'Mingguan' : 'Week'}
                        </span>
                        <ChevronRight className="w-3 h-3 shrink-0" />
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
