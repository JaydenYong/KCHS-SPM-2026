import React, { useEffect } from 'react';
import {
  X,
  Clock,
  Calendar,
  AlertCircle,
  CalendarPlus,
  Tag
} from 'lucide-react';
import { ExamSession, Language } from '../types';
import { SUBJECT_DICTIONARY, UI_DICTIONARY, calculateDuration } from '../data/timetableData';
import { downloadICS } from '../utils/calendarExport';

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
  const duration = calculateDuration(session.time_start, session.time_end);
  const note = session.notes?.[lang] || session.notes?.en || session.notes?.ms;

  const handleExportSingle = () => {
    downloadICS([session], lang);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
      <div
        className="relative w-full max-w-md rounded-lg bg-[#fdf6e3] dark:bg-slate-900 border border-slate-300 dark:border-slate-800 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="bg-slate-900 text-white p-3.5 border-b border-slate-800 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-blue-900 text-blue-300 font-mono">
                {session.code}
              </span>
              <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                {session.type}
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-bold text-white leading-snug truncate">
              {subjectInfo?.[lang] || session.paper}
            </h3>
            <p className="text-[11px] text-slate-400 italic truncate mt-0.5">
              {session.paper}
            </p>
          </div>

          <button
            id="close-modal-btn"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-3.5 space-y-3 max-h-[75vh] overflow-y-auto text-xs">
          {/* Trilingual Translations Table */}
          <div className="rounded border border-slate-300 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800 bg-[#eee8d5] dark:bg-slate-800/80">
            <div className="flex items-center justify-between px-2.5 py-1.5">
              <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase">Bahasa Melayu</span>
              <span className="font-bold text-slate-900 dark:text-slate-100">{subjectInfo?.ms || '-'}</span>
            </div>
            <div className="flex items-center justify-between px-2.5 py-1.5">
              <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase">English</span>
              <span className="font-bold text-slate-900 dark:text-slate-100">{subjectInfo?.en || '-'}</span>
            </div>
            <div className="flex items-center justify-between px-2.5 py-1.5">
              <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase">华文</span>
              <span className="font-bold text-slate-900 dark:text-slate-100">{subjectInfo?.zh || '-'}</span>
            </div>
          </div>

          {/* Time & Date Grid */}
          <div className="grid grid-cols-2 gap-2">
            <div className="p-2.5 rounded border border-slate-300 dark:border-slate-800 bg-[#eee8d5] dark:bg-slate-800">
              <div className="flex items-center gap-1 text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase mb-1">
                <Calendar className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                <span>{lang === 'zh' ? '考试日期' : lang === 'ms' ? 'Tarikh' : 'Date'}</span>
              </div>
              <div className="font-mono font-bold text-slate-900 dark:text-slate-100 text-xs">
                {session.date}
              </div>
              <div className="text-[10px] font-semibold text-slate-700 dark:text-slate-300">
                {session.day} {session.date_end ? `hingga ${session.date_end}` : ''}
              </div>
            </div>

            <div className="p-2.5 rounded border border-slate-300 dark:border-slate-800 bg-[#eee8d5] dark:bg-slate-800">
              <div className="flex items-center gap-1 text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase mb-1">
                <Clock className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                <span>{lang === 'zh' ? '考试时间' : lang === 'ms' ? 'Masa' : 'Time'}</span>
              </div>
              <div className="font-mono font-bold text-slate-900 dark:text-slate-100 text-xs">
                {session.time_start} - {session.time_end}
              </div>
              <div className="text-[10px] text-slate-700 dark:text-slate-300 font-medium">
                {t('duration')}: <span className="font-bold text-slate-900 dark:text-slate-100 font-mono">{duration}</span>
              </div>
            </div>
          </div>

          {/* Notes / Special Instructions */}
          {note && (
            <div className="p-2.5 rounded border border-amber-300 dark:border-amber-700/80 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100 space-y-1">
              <div className="flex items-center gap-1 font-bold text-[11px] text-amber-900 dark:text-amber-300">
                <AlertCircle className="w-3 h-3" />
                <span>{t('instructions')}</span>
              </div>
              <p className="text-[11px] leading-relaxed text-amber-950 dark:text-amber-100 font-medium">
                {note}
              </p>
            </div>
          )}

          {/* Stream Badges */}
          <div className="flex items-center gap-2 pt-1 text-[11px]">
            <span className="text-[10px] font-bold uppercase text-slate-600 dark:text-slate-400 flex items-center gap-1">
              <Tag className="w-3 h-3 text-blue-600 dark:text-blue-400" />
              Stream:
            </span>
            <div className="flex flex-wrap gap-1">
              {session.streams.map((st) => (
                <span
                  key={st}
                  className="px-1.5 py-0.5 rounded bg-[#eee8d5] dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-mono text-[10px] font-bold border border-slate-300 dark:border-slate-700"
                >
                  {st === 'common'
                    ? 'TERAS'
                    : st === 'science'
                    ? 'SCIENCE'
                    : st === 'commerce'
                    ? 'COMMERCE'
                    : st === 'art_commerce'
                    ? 'ARTS_COMM'
                    : 'ELECTIVE'}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-2.5 bg-[#eee8d5] dark:bg-slate-800 border-t border-slate-300 dark:border-slate-700 flex items-center justify-between gap-2">
          <button
            id="export-single-session-btn"
            onClick={handleExportSingle}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-bold bg-[#fdf6e3] dark:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-600 hover:bg-white dark:hover:bg-slate-600 transition-colors"
          >
            <CalendarPlus className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span className="font-mono text-[11px]">.ICS</span>
          </button>

          <button
            id="modal-close-action-btn"
            onClick={onClose}
            className="px-3 py-1 rounded text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white transition-colors shadow-xs"
          >
            {t('close')}
          </button>
        </div>
      </div>
    </div>
  );
};
