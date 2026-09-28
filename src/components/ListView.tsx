import React from 'react';
import {
  Clock,
  Mic,
  FlaskConical,
  Headphones,
  FileText,
  ChevronRight,
  Calendar,
  CheckCircle2
} from 'lucide-react';
import { ExamSession, Language, PaperType } from '../types';
import {
  SUBJECT_DICTIONARY,
  UI_DICTIONARY,
  calculateDuration,
  formatDateRange,
  getLocalizedPaperType
} from '../data/timetableData';
import {
  EXAM_WEEKS,
  WEEK_PALETTES,
  getWeekForDate,
  isMultiDaySession,
  isSessionPassed
} from '../utils/weekUtils';

interface ListViewProps {
  groupedByDate: Record<string, ExamSession[]>;
  lang: Language;
  onSelectSession: (session: ExamSession) => void;
}

export const ListView: React.FC<ListViewProps> = ({
  groupedByDate,
  lang,
  onSelectSession,
}) => {
  const t = (key: keyof typeof UI_DICTIONARY) => UI_DICTIONARY[key]?.[lang] || key;

  const getTypeBadge = (type: PaperType) => {
    switch (type) {
      case 'Oral':
        return {
          icon: <Mic className="w-3.5 h-3.5" />,
          classes: 'bg-amber-100 text-amber-900 dark:bg-amber-950/80 dark:text-amber-200 border-amber-300 dark:border-amber-700',
        };
      case 'Practical':
        return {
          icon: <FlaskConical className="w-3.5 h-3.5" />,
          classes: 'bg-purple-100 text-purple-900 dark:bg-purple-950/80 dark:text-purple-200 border-purple-300 dark:border-purple-700',
        };
      case 'Listening':
        return {
          icon: <Headphones className="w-3.5 h-3.5" />,
          classes: 'bg-blue-100 text-blue-900 dark:bg-blue-950/80 dark:text-blue-200 border-blue-300 dark:border-blue-700',
        };
      default:
        return {
          icon: <FileText className="w-3.5 h-3.5" />,
          classes: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/80 dark:text-emerald-200 border-emerald-300 dark:border-emerald-700',
        };
    }
  };

  const dates = Object.keys(groupedByDate).sort();

  if (dates.length === 0) {
    return null;
  }

  // Group dates by exam week
  const weekGroups: {
    weekIndex: number;
    weekTitle: string;
    rangeText: string;
    dates: string[];
    paletteIndex: number;
  }[] = [];

  dates.forEach((dateStr) => {
    const weekInfo = getWeekForDate(dateStr);
    const weekIndex = weekInfo ? weekInfo.weekIndex : 1;
    const weekTitle = weekInfo ? weekInfo.label[lang] : `${t('week')} ${weekIndex}`;
    const rangeText = weekInfo ? weekInfo.rangeText[lang] : dateStr;

    let group = weekGroups.find((g) => g.weekIndex === weekIndex);
    if (!group) {
      group = {
        weekIndex,
        weekTitle,
        rangeText,
        dates: [],
        paletteIndex: (weekIndex - 1) % WEEK_PALETTES.length,
      };
      weekGroups.push(group);
    }
    group.dates.push(dateStr);
  });

  // Sort groups by week index
  weekGroups.sort((a, b) => a.weekIndex - b.weekIndex);

  return (
    <div className="space-y-6">
      {weekGroups.map((week) => {
        const palette = WEEK_PALETTES[week.paletteIndex];
        const totalPapersInWeek = week.dates.reduce(
          (acc, d) => acc + (groupedByDate[d]?.length || 0),
          0
        );

        return (
          <section
            key={`week-block-${week.weekIndex}`}
            className={`rounded-xl border ${palette.border} ${palette.bgLight} ${palette.bgDark} overflow-hidden shadow-xs transition-all break-inside-avoid print:break-inside-avoid print:shadow-none print:border-stone-400 print:mb-4`}
          >
            {/* Distinct Week Header */}
            <div
              className={`p-3.5 sm:p-4 border-b border-stone-300/80 dark:border-slate-800 ${palette.headerBgLight} ${palette.headerBgDark} flex flex-col sm:flex-row sm:items-center justify-between gap-2.5`}
            >
              <div className="flex items-center gap-3">
                {/* Week Accent Marker */}
                <div className={`w-2 h-7 rounded-full ${palette.accentBar}`} />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 tracking-tight">
                      {week.weekTitle}
                    </h3>
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${palette.badge}`}
                    >
                      {totalPapersInWeek} {t('filter_papers_count')}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-0.5">
                    {week.rangeText}
                  </p>
                </div>
              </div>

              <div className="text-right self-start sm:self-auto">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 font-mono">
                  <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  {week.dates.length} {t('days_count')}
                </span>
              </div>
            </div>

            {/* Days inside this Week */}
            <div className="p-3 sm:p-4 space-y-4">
              {week.dates.map((dateStr) => {
                const sessions = groupedByDate[dateStr];
                const dObj = new Date(dateStr + 'T00:00:00');
                const locale = lang === 'zh' ? 'zh-CN' : lang === 'ms' ? 'ms-MY' : 'en-US';
                const weekdayName = dObj.toLocaleDateString(locale, { weekday: 'long' });
                const formattedDate = dObj.toLocaleDateString(locale, {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                });

                return (
                  <div
                    key={dateStr}
                    className="rounded-lg border border-stone-300/80 dark:border-slate-800/90 bg-[#fdf6e3] dark:bg-slate-900/90 overflow-hidden shadow-2xs"
                  >
                    {/* Day Sub-Header */}
                    <div className="px-3 py-2 bg-[#eee8d5] dark:bg-slate-800/90 border-b border-stone-300/80 dark:border-slate-800 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-blue-700 dark:text-blue-400 bg-blue-100/80 dark:bg-blue-950/70 px-2 py-0.5 rounded border border-blue-200 dark:border-blue-800">
                          {dateStr}
                        </span>
                        <span className="font-bold text-slate-900 dark:text-slate-100 text-xs">
                          {weekdayName}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">
                        {formattedDate}
                      </span>
                    </div>

                    {/* Subject Cards */}
                    <div className="divide-y divide-stone-200 dark:divide-slate-800/60">
                      {sessions.map((session) => {
                        const info = SUBJECT_DICTIONARY[session.subject_code];
                        const badge = getTypeBadge(session.type);
                        const duration = calculateDuration(session.time_start, session.time_end, lang);
                        const paperTypeLoc = getLocalizedPaperType(session.type, lang);
                        const isMultiDay = isMultiDaySession(session);

                        const isPassed = isSessionPassed(session);

                        return (
                          <div
                            key={session.code}
                            onClick={() => onSelectSession(session)}
                            className={`p-3 sm:p-3.5 hover:bg-[#f7eed4] dark:hover:bg-slate-800/70 transition-colors cursor-pointer group flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                              isPassed ? 'opacity-55 saturate-50' : ''
                            }`}
                          >
                            {/* Left: Code, Type, Subject Title */}
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#eee8d5] dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-stone-300 dark:border-slate-700">
                                  {session.code}
                                </span>
                                <span
                                  className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded border ${badge.classes}`}
                                >
                                  {badge.icon}
                                  <span>{paperTypeLoc}</span>
                                </span>
                                {isMultiDay && session.date_end && (
                                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-700">
                                    {formatDateRange(session.date, session.date_end, lang)}
                                  </span>
                                )}
                                {isPassed && (
                                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                                    {lang === 'zh' ? '已考完' : lang === 'ms' ? 'Selesai' : 'Completed'}
                                  </span>
                                )}
                              </div>

                              <h4
                                className={`text-xs sm:text-sm font-bold leading-snug transition-colors ${
                                  isPassed
                                    ? 'line-through text-slate-500 dark:text-slate-400'
                                    : 'text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400'
                                }`}
                              >
                                {info?.[lang] || session.paper}
                              </h4>
                              <p className="text-[11px] text-slate-600 dark:text-slate-400 italic mt-0.5 line-clamp-1">
                                {session.paper}
                              </p>
                            </div>

                            {/* Right: Time, Duration, Action Arrow */}
                            <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-stone-200 dark:border-slate-800">
                              <div className="text-left sm:text-right">
                                <div className="flex items-center sm:justify-end gap-1 text-xs font-mono font-bold text-slate-900 dark:text-slate-100">
                                  <Clock className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                                  <span>
                                    {session.time_start} – {session.time_end}
                                  </span>
                                </div>
                                <div className="text-[11px] text-slate-600 dark:text-slate-400 font-medium mt-0.5">
                                  {t('duration')}: <span className="font-semibold text-slate-800 dark:text-slate-200">{duration}</span>
                                </div>
                              </div>

                              <div className="w-7 h-7 rounded-full bg-[#eee8d5] dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                <ChevronRight className="w-4 h-4" />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* End of Week Divider */}
            <div className="px-4 py-2 border-t border-stone-300/80 dark:border-slate-800 bg-[#eee8d5]/60 dark:bg-slate-800/60 flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-400 font-semibold">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>
                  {lang === 'zh'
                    ? `完成 ${week.weekTitle} 考试 (${totalPapersInWeek} 门试卷)`
                    : lang === 'ms'
                    ? `Selesai peperiksaan ${week.weekTitle} (${totalPapersInWeek} kertas)`
                    : `Completed ${week.weekTitle} examinations (${totalPapersInWeek} papers)`}
                </span>
              </span>
              <span className="text-[10px] font-mono uppercase text-slate-500">
                {week.rangeText}
              </span>
            </div>
          </section>
        );
      })}
    </div>
  );
};
