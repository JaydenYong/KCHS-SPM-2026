import React from 'react';
import { Clock, Mic, FlaskConical, Headphones, FileText } from 'lucide-react';
import { ExamSession, Language, PaperType } from '../types';
import { SUBJECT_DICTIONARY, UI_DICTIONARY, calculateDuration } from '../data/timetableData';

interface KanbanViewProps {
  groupedByDate: Record<string, ExamSession[]>;
  lang: Language;
  onSelectSession: (session: ExamSession) => void;
}

export const KanbanView: React.FC<KanbanViewProps> = ({
  groupedByDate,
  lang,
  onSelectSession,
}) => {
  const t = (key: keyof typeof UI_DICTIONARY) => UI_DICTIONARY[key]?.[lang] || key;

  const getTypeStyle = (type: PaperType) => {
    switch (type) {
      case 'Oral':
        return {
          border: 'border-l-4 border-l-amber-500',
          badge: 'bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-700/80',
          icon: <Mic className="w-2.5 h-2.5" />
        };
      case 'Practical':
        return {
          border: 'border-l-4 border-l-purple-500',
          badge: 'bg-purple-100 dark:bg-purple-950/80 text-purple-900 dark:text-purple-200 border border-purple-300 dark:border-purple-700/80',
          icon: <FlaskConical className="w-2.5 h-2.5" />
        };
      case 'Listening':
        return {
          border: 'border-l-4 border-l-blue-500',
          badge: 'bg-blue-100 dark:bg-blue-950/80 text-blue-900 dark:text-blue-200 border border-blue-300 dark:border-blue-700/80',
          icon: <Headphones className="w-2.5 h-2.5" />
        };
      default:
        return {
          border: 'border-l-4 border-l-emerald-500',
          badge: 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-900 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700/80',
          icon: <FileText className="w-2.5 h-2.5" />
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
    <div className="overflow-x-auto pb-4 -mx-3 px-3 sm:mx-0 sm:px-0">
      <div className="flex gap-3 min-w-[920px]">
        {dates.map((dateStr) => {
          const sessions = groupedByDate[dateStr];
          const dateObj = new Date(dateStr + 'T00:00:00');
          const locale = getLocale(lang);

          const dayFull = dateObj.toLocaleDateString(locale, { weekday: 'long' });
          const dayShort = dateObj.toLocaleDateString(locale, { weekday: 'short' });
          const dayNum = dateObj.getDate();
          const monthShort = dateObj.toLocaleDateString(locale, { month: 'short' });

          return (
            <div
              key={dateStr}
              id={`kanban-col-${dateStr}`}
              className="flex-1 min-w-[250px] max-w-[310px] flex flex-col"
            >
              {/* Column Header Card */}
              <div className="mb-2.5 text-center p-2.5 rounded-lg bg-[#fdf6e3] dark:bg-slate-900 border border-slate-300 dark:border-slate-800 shadow-xs">
                <div className="text-[11px] uppercase font-black text-slate-900 dark:text-slate-100 tracking-wider">
                  {dayFull || dayShort}
                </div>
                <div className="text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight leading-none my-1 font-mono">
                  {dayNum}
                </div>
                <div className="flex items-center justify-center gap-1.5 text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase">
                  <span>{monthShort} 2026</span>
                  <span>&bull;</span>
                  <span className="text-blue-700 dark:text-blue-400 font-mono font-bold">
                    {sessions.length} {lang === 'zh' ? '科' : 'papers'}
                  </span>
                </div>
              </div>

              {/* Sessions List */}
              <div className="space-y-2 flex-1">
                {sessions.map((session) => {
                  const typeStyle = getTypeStyle(session.type);
                  const translatedSubject =
                    SUBJECT_DICTIONARY[session.subject_code]?.[lang] || session.paper;
                  const isAfternoon = parseInt(session.time_start.split(':')[0], 10) >= 12;
                  const duration = calculateDuration(session.time_start, session.time_end);

                  return (
                    <div
                      key={`${session.code}-${session.date}`}
                      id={`kanban-card-${session.code.replace('/', '_')}`}
                      onClick={() => onSelectSession(session)}
                      className={`p-3 rounded-lg bg-[#fdf6e3] dark:bg-slate-900 border border-slate-300 dark:border-slate-800 shadow-xs hover:border-slate-400 dark:hover:border-slate-600 hover:shadow-sm transition-all cursor-pointer group ${typeStyle.border}`}
                    >
                      {/* Top Meta: Period + Code + Type */}
                      <div className="flex items-center justify-between gap-1 mb-1.5">
                        <div className="flex items-center gap-1">
                          <span className={`inline-flex items-center gap-1 text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${typeStyle.badge}`}>
                            {typeStyle.icon}
                            <span>{session.type}</span>
                          </span>
                          <span className="text-[9px] font-bold text-slate-600 dark:text-slate-400 uppercase">
                            {isAfternoon ? t('afternoon') : t('morning')}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono font-bold text-slate-900 dark:text-slate-100 px-1 py-0.2 rounded bg-[#eee8d5] dark:bg-slate-800 border border-slate-300 dark:border-slate-700">
                          {session.code}
                        </span>
                      </div>

                      {/* Subject Name */}
                      <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1 leading-snug">
                        {translatedSubject}
                      </h4>

                      {/* Paper Subtitle */}
                      <p className="text-[10px] text-slate-600 dark:text-slate-400 italic line-clamp-1 mt-0.5 mb-2">
                        {session.paper}
                      </p>

                      {/* Bottom: Time & Duration */}
                      <div className="flex items-center justify-between text-[11px] font-mono font-semibold text-slate-900 dark:text-slate-100 pt-2 border-t border-slate-200 dark:border-slate-800">
                        <div className="flex items-center gap-1 text-[10px] text-slate-800 dark:text-slate-200">
                          <Clock className="w-3 h-3 text-blue-600 dark:text-blue-400 shrink-0" />
                          <span>
                            {session.time_start} - {session.time_end}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-600 dark:text-slate-400 font-sans font-medium">
                          {duration}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
