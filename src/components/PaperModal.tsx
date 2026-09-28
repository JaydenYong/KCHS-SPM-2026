import React, { useEffect } from 'react';
import {
  X,
  Clock,
  Calendar,
  CalendarPlus,
  Tag,
  CheckCircle2,
} from 'lucide-react';
import { ExamSession, Language } from '../types';
import {
  SUBJECT_DICTIONARY,
  UI_DICTIONARY,
  calculateDuration,
  formatDateRange,
  getLocalizedPaperType,
} from '../data/timetableData';
import { downloadICS } from '../utils/calendarExport';
import { isSessionPassed } from '../utils/weekUtils';
import { StudyTodoList } from './StudyTodoList';

interface PaperModalProps {
  session: ExamSession | null;
  lang: Language;
  onClose: () => void;
}

export const PaperModal: React.FC<PaperModalProps> = ({
  session,
  lang,
  onClose,
}) => {
  const t = (key: keyof typeof UI_DICTIONARY) => UI_DICTIONARY[key]?.[lang] || key;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (session) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [session, onClose]);

  if (!session) return null;

  const subjectInfo = SUBJECT_DICTIONARY[session.subject_code];
  const duration = calculateDuration(session.time_start, session.time_end, lang);
  const paperTypeLocalized = getLocalizedPaperType(session.type, lang);
  const formattedDateRange = formatDateRange(session.date, session.date_end, lang);
  const isPassed = isSessionPassed(session);

  const handleExportSingle = () => {
    downloadICS([session], lang);
  };

  const getStreamLabel = (st: string) => {
    switch (st) {
      case 'common':
        return lang === 'zh' ? '核心必修' : lang === 'ms' ? 'Teras' : 'Core';
      case 'science':
        return lang === 'zh' ? '理科' : lang === 'ms' ? 'Sains Tulen' : 'Pure Science';
      case 'commerce':
        return lang === 'zh' ? '商科' : lang === 'ms' ? 'Perdagangan' : 'Commerce';
      case 'art_commerce':
        return lang === 'zh' ? '文商' : lang === 'ms' ? 'Sastera Perdagangan' : 'Arts & Comm';
      default:
        return lang === 'zh' ? '选修' : lang === 'ms' ? 'Elektif' : 'Elective';
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-xl bg-[#fdf6e3] dark:bg-slate-900 border border-stone-300/80 dark:border-slate-800 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="bg-slate-900 text-white p-3.5 sm:p-4 border-b border-slate-800 flex items-start justify-between gap-3 shrink-0">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-blue-900 text-blue-200 border border-blue-700">
                {session.code}
              </span>
              <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                {paperTypeLocalized}
              </span>
              {isPassed && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{lang === 'zh' ? '已结束' : lang === 'ms' ? 'Selesai' : 'Completed'}</span>
                </span>
              )}
            </div>

            <h3
              className={`text-base sm:text-lg font-bold text-white leading-snug tracking-tight ${
                isPassed ? 'line-through text-slate-300' : ''
              }`}
            >
              {subjectInfo?.[lang] || session.paper}
            </h3>

            <p className="text-xs text-slate-400 italic mt-0.5 line-clamp-1">
              {session.paper}
            </p>
          </div>

          <button
            id="close-modal-btn"
            onClick={onClose}
            aria-label={t('close')}
            className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-3.5 sm:p-4 space-y-3.5 overflow-y-auto text-xs flex-1">
          {/* Time & Date Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {/* Date Card */}
            <div className="p-2.5 sm:p-3 rounded-lg border border-stone-300/80 dark:border-slate-800 bg-[#eee8d5] dark:bg-slate-800/80 flex flex-col justify-between">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase mb-1">
                <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>{t('exam_date')}</span>
              </div>
              <div className="font-sans font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm">
                {formattedDateRange}
              </div>
            </div>

            {/* Time Card */}
            <div className="p-2.5 sm:p-3 rounded-lg border border-stone-300/80 dark:border-slate-800 bg-[#eee8d5] dark:bg-slate-800/80 flex flex-col justify-between">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase mb-1">
                <Clock className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>{t('exam_time')}</span>
              </div>
              <div className="font-mono font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm">
                {session.time_start} – {session.time_end}
              </div>
              <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                {t('duration')}: <span className="font-bold text-slate-900 dark:text-slate-200">{duration}</span>
              </div>
            </div>
          </div>

          {/* Streams Info */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase text-slate-600 dark:text-slate-400 flex items-center gap-1">
              <Tag className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>{t('stream_label')}:</span>
            </span>
            <div className="flex flex-wrap gap-1.5">
              {session.streams.map((st) => (
                <span
                  key={st}
                  className="px-2 py-0.5 rounded text-[11px] font-bold bg-[#eee8d5] dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-stone-300 dark:border-slate-700"
                >
                  {getStreamLabel(st)}
                </span>
              ))}
            </div>
          </div>

          {/* Study & Revision To-Do List with Tasks & Subtasks */}
          <StudyTodoList sessionCode={session.code} lang={lang} />
        </div>

        {/* Footer Actions */}
        <div className="p-3 bg-[#eee8d5] dark:bg-slate-800 border-t border-stone-300/80 dark:border-slate-700/80 flex items-center justify-between gap-2 shrink-0">
          <button
            id="export-single-session-btn"
            onClick={handleExportSingle}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#fdf6e3] dark:bg-slate-700 text-slate-800 dark:text-slate-200 border border-stone-300 dark:border-slate-600 hover:bg-white dark:hover:bg-slate-600 transition-colors cursor-pointer shadow-xs"
          >
            <CalendarPlus className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>{t('export_calendar')}</span>
          </button>

          <button
            id="modal-close-action-btn"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white transition-colors shadow-xs cursor-pointer"
          >
            {t('close')}
          </button>
        </div>
      </div>
    </div>
  );
};
