import React, { useState } from 'react';
import {
  Mic,
  FlaskConical,
  Headphones,
  FileText,
} from 'lucide-react';
import { ExamSession, Language, PaperType } from '../types';
import { SUBJECT_DICTIONARY } from '../data/timetableData';

interface CalendarViewProps {
  groupedByDate: Record<string, ExamSession[]>;
  lang: Language;
  onSelectSession: (session: ExamSession) => void;
}

interface MonthConfig {
  year: number;
  month: number; // 0-indexed (9 = Oct, 10 = Nov, 11 = Dec)
  nameKey: {
    ms: string;
    en: string;
    zh: string;
  };
}

const MONTHS: MonthConfig[] = [
  { year: 2026, month: 9, nameKey: { ms: 'Oktober 2026', en: 'October 2026', zh: '2026年 10月' } },
  { year: 2026, month: 10, nameKey: { ms: 'November 2026', en: 'November 2026', zh: '2026年 11月' } },
  { year: 2026, month: 11, nameKey: { ms: 'Disember 2026', en: 'December 2026', zh: '2026年 12月' } },
];

const WEEKDAY_NAMES: Record<Language, string[]> = {
  ms: ['Isn (Mon)', 'Sel (Tue)', 'Rab (Wed)', 'Kha (Thu)', 'Jum (Fri)', 'Sab (Sat)', 'Ahd (Sun)'],
  en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  zh: ['周一 (Mon)', '周二 (Tue)', '周三 (Wed)', '周四 (Thu)', '周五 (Fri)', '周六 (Sat)', '周日 (Sun)'],
};

export const CalendarView: React.FC<CalendarViewProps> = ({
  groupedByDate,
  lang,
  onSelectSession,
}) => {
  const [selectedMonthIndex, setSelectedMonthIndex] = useState<number | 'all'>('all');

  const getSessionBadgeStyle = (type: PaperType) => {
    switch (type) {
      case 'Oral':
        return {
          chip: 'bg-amber-100 hover:bg-amber-200 dark:bg-amber-950/90 dark:hover:bg-amber-900 text-amber-950 dark:text-amber-100 border-amber-300 dark:border-amber-700 font-medium',
          dot: 'bg-amber-500',
          icon: <Mic className="w-2.5 h-2.5 shrink-0 text-amber-800 dark:text-amber-300" />
        };
      case 'Practical':
        return {
          chip: 'bg-purple-100 hover:bg-purple-200 dark:bg-purple-950/90 dark:hover:bg-purple-900 text-purple-950 dark:text-purple-100 border-purple-300 dark:border-purple-700 font-medium',
          dot: 'bg-purple-500',
          icon: <FlaskConical className="w-2.5 h-2.5 shrink-0 text-purple-800 dark:text-purple-300" />
        };
      case 'Listening':
        return {
          chip: 'bg-blue-100 hover:bg-blue-200 dark:bg-blue-950/90 dark:hover:bg-blue-900 text-blue-950 dark:text-blue-100 border-blue-300 dark:border-blue-700 font-medium',
          dot: 'bg-blue-500',
          icon: <Headphones className="w-2.5 h-2.5 shrink-0 text-blue-800 dark:text-blue-300" />
        };
      default:
        return {
          chip: 'bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-950/90 dark:hover:bg-emerald-900 text-emerald-950 dark:text-emerald-100 border-emerald-300 dark:border-emerald-700 font-medium',
          dot: 'bg-emerald-500',
          icon: <FileText className="w-2.5 h-2.5 shrink-0 text-emerald-800 dark:text-emerald-300" />
        };
    }
  };

  const activeMonths = selectedMonthIndex === 'all'
    ? MONTHS
    : [MONTHS[selectedMonthIndex]];

  return (
    <div className="space-y-6">
      {/* Month Navigation Pills & Legend */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#fdf6e3] dark:bg-slate-900 p-2.5 rounded-lg border border-slate-300 dark:border-slate-800 print:hidden shadow-xs">
        {/* Month Selector Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            id="cal-month-all-btn"
            onClick={() => setSelectedMonthIndex('all')}
            className={`px-3 py-1 text-xs font-bold rounded transition-colors ${
              selectedMonthIndex === 'all'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-[#eee8d5] dark:bg-slate-800 text-slate-900 dark:text-slate-200 hover:bg-[#e4dcbf] dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700'
            }`}
          >
            {lang === 'zh' ? '全部月份' : lang === 'ms' ? 'Semua Bulan' : 'All Months'}
          </button>
          {MONTHS.map((m, idx) => {
            const isCurrent = selectedMonthIndex === idx;
            return (
              <button
                key={idx}
                id={`cal-month-${idx}-btn`}
                onClick={() => setSelectedMonthIndex(idx)}
                className={`px-3 py-1 text-xs font-bold rounded transition-colors ${
                  isCurrent
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-[#eee8d5] dark:bg-slate-800 text-slate-900 dark:text-slate-200 hover:bg-[#e4dcbf] dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700'
                }`}
              >
                {m.nameKey[lang]}
              </button>
            );
          })}
        </div>

        {/* Paper Type Legend */}
        <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold text-slate-800 dark:text-slate-200">
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/80 text-emerald-950 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Written
          </span>
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950/80 text-amber-950 dark:text-amber-200 border border-amber-300 dark:border-amber-700">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            Oral
          </span>
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-purple-100 dark:bg-purple-950/80 text-purple-950 dark:text-purple-200 border border-purple-300 dark:border-purple-700">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
            Practical
          </span>
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-blue-100 dark:bg-blue-950/80 text-blue-950 dark:text-blue-200 border border-blue-300 dark:border-blue-700">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            Listening
          </span>
        </div>
      </div>

      {/* Render Each Month Grid */}
      {activeMonths.map((mConfig) => {
        const { year, month, nameKey } = mConfig;

        // Days in this month
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        // 1st of month Day of week: (0=Sunday, 1=Monday... 6=Saturday)
        const firstDayOfWeek = new Date(year, month, 1).getDay();
        // Convert to Monday-start (Monday=0, Tuesday=1 ... Sunday=6)
        const mondayOffset = (firstDayOfWeek + 6) % 7;

        // Count sessions in this month
        let monthSessionCount = 0;
        for (let d = 1; d <= daysInMonth; d++) {
          const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
          if (groupedByDate[dateStr]) {
            monthSessionCount += groupedByDate[dateStr].length;
          }
        }

        // Build grid cells
        const totalCells = Math.ceil((mondayOffset + daysInMonth) / 7) * 7;
        const calendarCells = [];

        for (let i = 0; i < totalCells; i++) {
          const dayNum = i - mondayOffset + 1;
          const isCurrentMonth = dayNum >= 1 && dayNum <= daysInMonth;

          if (isCurrentMonth) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
            const sessions = groupedByDate[dateStr] || [];
            calendarCells.push({
              key: `cell-${year}-${month}-${dayNum}`,
              dateStr,
              dayNum,
              isCurrentMonth: true,
              sessions,
              isWeekend: (i % 7 === 5) || (i % 7 === 6),
            });
          } else {
            calendarCells.push({
              key: `empty-${year}-${month}-${i}`,
              dateStr: '',
              dayNum: null,
              isCurrentMonth: false,
              sessions: [],
              isWeekend: (i % 7 === 5) || (i % 7 === 6),
            });
          }
        }

        return (
          <section
            key={`${year}-${month}`}
            id={`calendar-month-${month + 1}`}
            className="rounded-lg bg-[#fdf6e3] dark:bg-slate-900 border border-slate-300 dark:border-slate-800 overflow-hidden shadow-xs"
          >
            {/* Month Header Banner */}
            <div className="px-4 py-3 bg-[#eee8d5] dark:bg-slate-800 border-b border-slate-300 dark:border-slate-700 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded bg-blue-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
                  {month + 1}
                </div>
                <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-slate-100 tracking-tight">
                  {nameKey[lang]}
                </h3>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="px-2 py-0.5 rounded bg-[#fdf6e3] dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-blue-700 dark:text-blue-400 font-bold">
                  {monthSessionCount} {lang === 'zh' ? '科考试' : lang === 'ms' ? 'kertas peperiksaan' : 'exam papers'}
                </span>
              </div>
            </div>

            {/* Calendar Table */}
            <div className="overflow-x-auto">
              <div className="min-w-[840px]">
                {/* Weekday Header Row */}
                <div className="grid grid-cols-7 border-b border-slate-300 dark:border-slate-700 bg-[#eee8d5]/80 dark:bg-slate-800 text-[11px] font-black text-slate-900 dark:text-slate-100 text-center">
                  {WEEKDAY_NAMES[lang].map((wName, idx) => {
                    const isWknd = idx >= 5;
                    return (
                      <div
                        key={idx}
                        className={`py-2 border-r last:border-r-0 border-slate-300 dark:border-slate-700 uppercase tracking-wider ${
                          isWknd ? 'text-slate-600 dark:text-slate-400 bg-[#eee8d5]/40 dark:bg-slate-850/40' : ''
                        }`}
                      >
                        {wName}
                      </div>
                    );
                  })}
                </div>

                {/* Days Grid */}
                <div className="grid grid-cols-7 divide-x divide-y divide-slate-300 dark:divide-slate-800">
                  {calendarCells.map((cell) => {
                    if (!cell.isCurrentMonth || !cell.dayNum) {
                      return (
                        <div
                          key={cell.key}
                          className="min-h-[105px] p-2 bg-[#eee8d5]/30 dark:bg-slate-950/40 opacity-40 select-none"
                        />
                      );
                    }

                    const hasExams = cell.sessions.length > 0;

                    return (
                      <div
                        key={cell.key}
                        id={`cal-cell-${cell.dateStr}`}
                        className={`min-h-[105px] p-1.5 sm:p-2 flex flex-col justify-between transition-colors ${
                          hasExams
                            ? 'bg-blue-50/40 dark:bg-blue-950/20'
                            : cell.isWeekend
                            ? 'bg-[#eee8d5]/20 dark:bg-slate-900/40'
                            : 'bg-[#fdf6e3] dark:bg-slate-900'
                        }`}
                      >
                        {/* Day Number Header */}
                        <div className="flex items-center justify-between mb-1">
                          <span
                            className={`font-mono text-xs font-black px-1.5 py-0.5 rounded leading-none ${
                              hasExams
                                ? 'bg-blue-600 text-white shadow-xs'
                                : cell.isWeekend
                                ? 'text-slate-600 dark:text-slate-400'
                                : 'text-slate-900 dark:text-slate-100'
                            }`}
                          >
                            {cell.dayNum}
                          </span>

                          {hasExams && (
                            <span className="text-[9px] font-mono font-bold text-blue-700 dark:text-blue-400">
                              {cell.sessions.length} {lang === 'zh' ? '科' : 'ppr'}
                            </span>
                          )}
                        </div>

                        {/* Exam Sessions inside Cell */}
                        <div className="space-y-1 flex-1">
                          {cell.sessions.map((session) => {
                            const badge = getSessionBadgeStyle(session.type);
                            const translatedSubject =
                              SUBJECT_DICTIONARY[session.subject_code]?.[lang] || session.paper;

                            return (
                              <button
                                key={`${session.code}-${session.date}`}
                                id={`cal-event-${session.code.replace('/', '_')}`}
                                onClick={() => onSelectSession(session)}
                                title={`${session.code} ${translatedSubject} (${session.time_start}-${session.time_end})`}
                                className={`w-full text-left p-1 rounded border transition-all cursor-pointer block ${badge.chip}`}
                              >
                                <div className="flex items-center justify-between gap-1 leading-none mb-0.5">
                                  <div className="flex items-center gap-1 min-w-0">
                                    {badge.icon}
                                    <span className="font-mono text-[9px] font-bold truncate">
                                      {session.code}
                                    </span>
                                  </div>
                                  <span className="font-mono text-[9px] opacity-90 shrink-0 font-semibold">
                                    {session.time_start}
                                  </span>
                                </div>
                                <div className="text-[10px] font-bold truncate leading-tight">
                                  {translatedSubject}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
};
