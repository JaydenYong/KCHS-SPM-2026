import React from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Clock,
  Calendar,
  Mic,
  FlaskConical,
  Headphones,
  FileText
} from 'lucide-react';
import { ExamSession, Language, PaperType } from '../types';
import {
  SUBJECT_DICTIONARY,
  UI_DICTIONARY,
  calculateDuration,
  getLocalizedPaperType
} from '../data/timetableData';
import {
  EXAM_WEEKS,
  getDaysOfWeek,
  getWeekForDate,
  isMultiDaySession,
  isSessionPassed
} from '../utils/weekUtils';

interface WeeklyViewProps {
  currentMonday: string; // YYYY-MM-DD
  onNavigateWeek: (newMonday: string) => void;
  onBackToCalendar: () => void;
  sessions: ExamSession[];
  lang: Language;
  onSelectSession: (session: ExamSession) => void;
}

const START_HOUR = 7; // 07:00
const END_HOUR = 18;  // 18:00
const TOTAL_HOURS = END_HOUR - START_HOUR; // 11 hours
const HOUR_HEIGHT_PX = 68; // Height in pixels for each hour row

export const WeeklyView: React.FC<WeeklyViewProps> = ({
  currentMonday,
  onNavigateWeek,
  onBackToCalendar,
  sessions,
  lang,
  onSelectSession,
}) => {
  const t = (key: keyof typeof UI_DICTIONARY) => UI_DICTIONARY[key]?.[lang] || key;

  const days = getDaysOfWeek(currentMonday);
  const sunday = days[6].dateStr;
  const currentWeekInfo = getWeekForDate(currentMonday);

  // Previous & Next Monday
  const handlePrevWeek = () => {
    const cur = new Date(currentMonday + 'T00:00:00');
    cur.setDate(cur.getDate() - 7);
    onNavigateWeek(cur.toISOString().split('T')[0]);
  };

  const handleNextWeek = () => {
    const cur = new Date(currentMonday + 'T00:00:00');
    cur.setDate(cur.getDate() + 7);
    onNavigateWeek(cur.toISOString().split('T')[0]);
  };

  const hoursList = Array.from({ length: TOTAL_HOURS + 1 }, (_, i) => START_HOUR + i);

  // Helper to check if a session falls on a specific date
  const getSessionsForDate = (dateStr: string): ExamSession[] => {
    return sessions.filter((s) => {
      if (s.date === dateStr) return true;
      if (s.date_end && dateStr >= s.date && dateStr <= s.date_end) return true;
      return false;
    });
  };

  const getTypeStyle = (type: PaperType) => {
    switch (type) {
      case 'Oral':
        return {
          bg: 'bg-amber-100 hover:bg-amber-200 dark:bg-amber-950/90 dark:hover:bg-amber-900',
          text: 'text-amber-950 dark:text-amber-100',
          border: 'border-amber-400 dark:border-amber-700',
          accent: 'bg-amber-500',
          icon: <Mic className="w-3 h-3 text-amber-700 dark:text-amber-300" />
        };
      case 'Practical':
        return {
          bg: 'bg-purple-100 hover:bg-purple-200 dark:bg-purple-950/90 dark:hover:bg-purple-900',
          text: 'text-purple-950 dark:text-purple-100',
          border: 'border-purple-400 dark:border-purple-700',
          accent: 'bg-purple-500',
          icon: <FlaskConical className="w-3 h-3 text-purple-700 dark:text-purple-300" />
        };
      case 'Listening':
        return {
          bg: 'bg-blue-100 hover:bg-blue-200 dark:bg-blue-950/90 dark:hover:bg-blue-900',
          text: 'text-blue-950 dark:text-blue-100',
          border: 'border-blue-400 dark:border-blue-700',
          accent: 'bg-blue-500',
          icon: <Headphones className="w-3 h-3 text-blue-700 dark:text-blue-300" />
        };
      default:
        return {
          bg: 'bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-950/90 dark:hover:bg-emerald-900',
          text: 'text-emerald-950 dark:text-emerald-100',
          border: 'border-emerald-400 dark:border-emerald-700',
          accent: 'bg-emerald-500',
          icon: <FileText className="w-3 h-3 text-emerald-700 dark:text-emerald-300" />
        };
    }
  };

  // Locale weekday titles
  const getDayHeader = (dateStr: string, index: number) => {
    const d = new Date(dateStr + 'T00:00:00');
    const locale = lang === 'zh' ? 'zh-CN' : lang === 'ms' ? 'ms-MY' : 'en-US';
    const weekday = d.toLocaleDateString(locale, { weekday: 'short' });
    const dayNumber = d.getDate();
    const month = d.toLocaleDateString(locale, { month: 'short' });
    return { weekday, dayNumber, month };
  };

  return (
    <div className="space-y-4">
      {/* Top Controls Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-xl bg-[#fdf6e3] dark:bg-slate-900 border border-stone-300/80 dark:border-slate-800 shadow-xs">
        {/* Back button & Week Title */}
        <div className="flex items-center gap-3">
          <button
            id="back-to-calendar-btn"
            onClick={onBackToCalendar}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#eee8d5] dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-stone-300 dark:border-slate-700 hover:bg-[#e4dcbf] dark:hover:bg-slate-700 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t('back_to_calendar')}</span>
          </button>

          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 tracking-tight flex items-center gap-2">
              <span>{currentWeekInfo ? currentWeekInfo.label[lang] : `${t('week')}`}</span>
              <span className="text-xs font-normal text-slate-600 dark:text-slate-400 font-mono">
                ({currentWeekInfo ? currentWeekInfo.rangeText[lang] : `${currentMonday} – ${sunday}`})
              </span>
            </h3>
          </div>
        </div>

        {/* Week navigation buttons */}
        <div className="flex items-center gap-1.5 self-end sm:self-auto">
          {/* Direct Week Selector Quick Dropdown */}
          <select
            value={currentMonday}
            onChange={(e) => onNavigateWeek(e.target.value)}
            className="text-xs font-bold px-2.5 py-1.5 rounded-lg bg-[#eee8d5] dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-stone-300 dark:border-slate-700 cursor-pointer focus:outline-none"
          >
            {EXAM_WEEKS.map((w) => (
              <option key={w.mondayDate} value={w.mondayDate}>
                {w.label[lang]} ({w.rangeText[lang]})
              </option>
            ))}
          </select>

          <button
            id="prev-week-btn"
            onClick={handlePrevWeek}
            title={t('prev_week')}
            className="p-1.5 rounded-lg bg-[#eee8d5] dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-stone-300 dark:border-slate-700 hover:bg-[#e4dcbf] dark:hover:bg-slate-700 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            id="next-week-btn"
            onClick={handleNextWeek}
            title={t('next_week')}
            className="p-1.5 rounded-lg bg-[#eee8d5] dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-stone-300 dark:border-slate-700 hover:bg-[#e4dcbf] dark:hover:bg-slate-700 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Google Calendar-Style Weekly Schedule View */}
      <div className="rounded-xl border border-stone-300/80 dark:border-slate-800 bg-[#fdf6e3] dark:bg-slate-900 shadow-sm overflow-hidden">
        {/* Weekly View Scroll Container */}
        <div className="overflow-x-auto min-w-full">
          <div className="min-w-[760px] select-none">
            {/* 7-Column Day Header */}
            <div className="grid grid-cols-[56px_repeat(7,1fr)] border-b border-stone-300/80 dark:border-slate-800 bg-[#eee8d5] dark:bg-slate-800 sticky top-0 z-20">
              {/* Corner spacer for time labels */}
              <div className="p-2 text-center text-[10px] font-mono text-slate-500 border-r border-stone-300/80 dark:border-slate-800 flex items-center justify-center">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
              </div>

              {days.map((day, idx) => {
                const header = getDayHeader(day.dateStr, idx);
                const daySessions = getSessionsForDate(day.dateStr);
                const hasExams = daySessions.length > 0;
                const isWeekend = idx >= 5;

                return (
                  <div
                    key={day.dateStr}
                    className={`p-2.5 text-center border-r last:border-r-0 border-stone-300/80 dark:border-slate-800 ${
                      hasExams
                        ? 'bg-blue-50/70 dark:bg-blue-950/30'
                        : isWeekend
                        ? 'bg-stone-200/50 dark:bg-slate-900/60'
                        : ''
                    }`}
                  >
                    <div className="text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                      {header.weekday}
                    </div>
                    <div className="flex items-center justify-center gap-1 mt-0.5">
                      <span
                        className={`text-sm font-bold font-mono px-1.5 py-0.5 rounded-full ${
                          hasExams
                            ? 'bg-blue-600 text-white shadow-2xs'
                            : 'text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {header.dayNumber}
                      </span>
                      <span className="text-[10px] text-slate-500 font-medium">
                        {header.month}
                      </span>
                    </div>
                    {hasExams && (
                      <div className="mt-1 text-[10px] font-semibold text-blue-700 dark:text-blue-400">
                        {daySessions.length} {t('paper')}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Timetable Body with hourly rows & absolute subject blocks */}
            <div
              className="relative grid grid-cols-[56px_repeat(7,1fr)] bg-[#fdf6e3] dark:bg-slate-900"
              style={{ height: `${TOTAL_HOURS * HOUR_HEIGHT_PX}px` }}
            >
              {/* Left Gutter: Hourly labels */}
              <div className="relative border-r border-stone-300/80 dark:border-slate-800 bg-[#eee8d5]/50 dark:bg-slate-800/50">
                {hoursList.map((hour, idx) => (
                  <div
                    key={hour}
                    className="absolute w-full pr-1.5 text-right text-[10px] font-mono text-slate-600 dark:text-slate-400"
                    style={{
                      top: `${idx * HOUR_HEIGHT_PX - 8}px`,
                    }}
                  >
                    {String(hour).padStart(2, '0')}:00
                  </div>
                ))}
              </div>

              {/* 7 Day Columns */}
              {days.map((day, dayIndex) => {
                const daySessions = getSessionsForDate(day.dateStr);
                const isWeekend = dayIndex >= 5;

                return (
                  <div
                    key={day.dateStr}
                    className={`relative border-r last:border-r-0 border-stone-300/80 dark:border-slate-800 h-full ${
                      isWeekend ? 'bg-stone-100/30 dark:bg-slate-950/40' : ''
                    }`}
                  >
                    {/* Hourly Horizontal Gridlines */}
                    {hoursList.map((hour, idx) => (
                      <div
                        key={hour}
                        className="absolute inset-x-0 border-t border-stone-200/80 dark:border-slate-800/80 pointer-events-none"
                        style={{ top: `${idx * HOUR_HEIGHT_PX}px` }}
                      >
                        {/* Half-hour dashed line */}
                        {idx < TOTAL_HOURS && (
                          <div
                            className="w-full border-t border-dashed border-stone-200/40 dark:border-slate-800/40"
                            style={{ marginTop: `${HOUR_HEIGHT_PX / 2}px` }}
                          />
                        )}
                      </div>
                    ))}

                    {/* Examination Time Blocks */}
                    {daySessions.map((session) => {
                      const [startH, startM] = session.time_start.split(':').map(Number);
                      const [endH, endM] = session.time_end.split(':').map(Number);

                      const startTotalMinutes = (startH - START_HOUR) * 60 + startM;
                      const endTotalMinutes = (endH - START_HOUR) * 60 + endM;
                      const durationMinutes = endTotalMinutes - startTotalMinutes;

                      const topPx = (startTotalMinutes / 60) * HOUR_HEIGHT_PX;
                      const heightPx = Math.max((durationMinutes / 60) * HOUR_HEIGHT_PX, 36);

                      const info = SUBJECT_DICTIONARY[session.subject_code];
                      const style = getTypeStyle(session.type);
                      const isMulti = isMultiDaySession(session);
                      const localizedType = getLocalizedPaperType(session.type, lang);
                      const durationText = calculateDuration(session.time_start, session.time_end, lang);
                      const isPassed = isSessionPassed(session);

                      return (
                        <div
                          key={`${session.code}-${day.dateStr}`}
                          onClick={() => onSelectSession(session)}
                          title={`${session.code} - ${info?.[lang] || session.paper} (${session.time_start} - ${session.time_end})`}
                          className={`absolute inset-x-1 rounded-md p-1.5 border ${style.border} ${style.bg} shadow-xs hover:shadow-md cursor-pointer transition-all hover:scale-[1.01] hover:z-30 overflow-hidden flex flex-col justify-between ${
                            isPassed ? 'opacity-40 grayscale line-through' : ''
                          }`}
                          style={{
                            top: `${topPx}px`,
                            height: `${heightPx}px`,
                          }}
                        >
                          {/* Subject Header inside Block */}
                          <div className="min-w-0">
                            <div className="flex items-center justify-between gap-1 mb-0.5">
                              <span className="font-mono text-[10px] font-bold px-1 rounded bg-black/10 dark:bg-white/10 shrink-0">
                                {session.code}
                              </span>
                              <span className="text-[9px] font-bold px-1 rounded bg-black/5 dark:bg-white/5 truncate">
                                {localizedType}
                              </span>
                            </div>

                            <div className={`font-bold text-[11px] leading-tight line-clamp-2 ${style.text}`}>
                              {info?.[lang] || session.paper}
                            </div>
                          </div>

                          {/* Time & Duration Footer */}
                          <div className="flex items-center justify-between gap-1 pt-1 text-[10px] font-mono opacity-80 shrink-0 border-t border-black/10 dark:border-white/10 mt-1">
                            <span className="truncate">
                              {session.time_start}–{session.time_end}
                            </span>
                            <span className="font-semibold shrink-0">
                              {durationText}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
