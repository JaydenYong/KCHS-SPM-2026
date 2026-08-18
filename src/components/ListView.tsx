import React from 'react';
import {
  Clock,
  Mic,
  FlaskConical,
  Headphones,
  FileText,
  ChevronRight
} from 'lucide-react';
import { ExamSession, Language, PaperType } from '../types';
import { SUBJECT_DICTIONARY, UI_DICTIONARY, calculateDuration } from '../data/timetableData';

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
          icon: <Mic className="w-3 h-3" />,
          classes: 'bg-amber-100 text-amber-900 dark:bg-amber-950/80 dark:text-amber-200 border-amber-300 dark:border-amber-700/80',
          borderAccent: 'border-l-4 border-l-amber-500',
        };
      case 'Practical':
        return {
          icon: <FlaskConical className="w-3 h-3" />,
          classes: 'bg-purple-100 text-purple-900 dark:bg-purple-950/80 dark:text-purple-200 border-purple-300 dark:border-purple-700/80',
          borderAccent: 'border-l-4 border-l-purple-500',
        };
      case 'Listening':
        return {
          icon: <Headphones className="w-3 h-3" />,
          classes: 'bg-blue-100 text-blue-900 dark:bg-blue-950/80 dark:text-blue-200 border-blue-300 dark:border-blue-700/80',
          borderAccent: 'border-l-4 border-l-blue-500',
        };
      default:
        return {
          icon: <FileText className="w-3 h-3" />,
          classes: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/80 dark:text-emerald-200 border-emerald-300 dark:border-emerald-700/80',
          borderAccent: 'border-l-4 border-l-emerald-500',
        };
    }
  };

  const getLocale = (l: Language) => {
    switch (l) {
      case 'ms':
        return 'ms-MY';
      case 'zh':
        return 'zh-CN';
      default:
        return 'en-US';
    }
  };

  const dates = Object.keys(groupedByDate);

  if (dates.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      {dates.map((dateStr) => {
        const sessions = groupedByDate[dateStr];
        const dateObj = new Date(dateStr + 'T00:00:00');
        const locale = getLocale(lang);

        const weekday = dateObj.toLocaleDateString(locale, { weekday: 'long' });
        const formattedDate = dateObj.toLocaleDateString(locale, {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        });

        return (
          <section
            key={dateStr}
            id={`date-group-${dateStr}`}
            className="rounded-lg bg-[#fdf6e3] dark:bg-slate-900 border border-slate-300 dark:border-slate-800 overflow-hidden shadow-xs print:border-none print:shadow-none print:mb-4"
          >
            {/* Compact Date Header with Solarized & High-Contrast Dark Styling */}
            <div className="flex items-center justify-between px-3 sm:px-4 py-2 bg-[#eee8d5] dark:bg-slate-800 border-b border-slate-300 dark:border-slate-700">
              <div className="flex items-center gap-2">
                <span className="text-xs sm:text-sm font-black text-slate-900 dark:text-slate-100 uppercase tracking-wide">
                  {weekday}
                </span>
                <span className="text-slate-400 dark:text-slate-500">&bull;</span>
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {formattedDate}
                </span>
              </div>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-[#fdf6e3] dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 font-mono">
                {sessions.length} {lang === 'zh' ? '科' : lang === 'ms' ? 'kertas' : 'papers'}
              </span>
            </div>

            {/* Paper Cards List */}
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {sessions.map((session) => {
                const badgeInfo = getTypeBadge(session.type);
                const duration = calculateDuration(session.time_start, session.time_end);
                const translatedSubject =
                  SUBJECT_DICTIONARY[session.subject_code]?.[lang] || session.paper;
                const isAfternoon = parseInt(session.time_start.split(':')[0], 10) >= 12;

                return (
                  <div
                    key={`${session.code}-${session.date}`}
                    id={`paper-card-${session.code.replace('/', '_')}`}
                    onClick={() => onSelectSession(session)}
                    className={`flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:px-4 bg-[#fdf6e3] dark:bg-slate-900 hover:bg-[#eee8d5]/70 dark:hover:bg-slate-800/80 transition-colors cursor-pointer group ${badgeInfo.borderAccent}`}
                  >
                    {/* Left: Subject & Paper Details */}
                    <div className="flex-1 min-w-0 pr-0 sm:pr-4">
                      <div className="flex flex-wrap items-center gap-1.5 mb-1">
                        <span
                          className={`inline-flex items-center gap-1 text-[9px] font-bold px-1.5 py-0.5 rounded border uppercase tracking-wider ${badgeInfo.classes}`}
                        >
                          {badgeInfo.icon}
                          <span>{session.type}</span>
                        </span>

                        <span className="text-[11px] font-mono font-bold text-slate-900 dark:text-slate-100 px-1.5 py-0.5 rounded bg-[#eee8d5] dark:bg-slate-800 border border-slate-300 dark:border-slate-700">
                          {session.code}
                        </span>

                        <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase">
                          {isAfternoon ? t('afternoon') : t('morning')}
                        </span>
                      </div>

                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {translatedSubject}
                      </h4>

                      <p className="text-[11px] text-slate-600 dark:text-slate-400 italic mt-0.5 line-clamp-1">
                        {session.paper}
                      </p>
                    </div>

                    {/* Right: Time, Duration & Action */}
                    <div className="mt-2 sm:mt-0 flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-200 dark:border-slate-800 shrink-0">
                      <div className="text-left sm:text-right">
                        <div className="flex items-center sm:justify-end gap-1.5 text-xs font-mono font-bold text-slate-900 dark:text-slate-100">
                          <Clock className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                          <span>
                            {session.time_start} - {session.time_end}
                          </span>
                        </div>

                        <div className="flex items-center sm:justify-end gap-1.5 text-[10px] text-slate-600 dark:text-slate-400">
                          <span>
                            {t('duration')}: <span className="font-semibold text-slate-800 dark:text-slate-200 font-mono">{duration}</span>
                          </span>
                          {session.date_end && (
                            <span className="text-amber-800 dark:text-amber-300 font-bold">
                              ({session.day})
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="w-6 h-6 rounded bg-[#eee8d5] dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <ChevronRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
};
