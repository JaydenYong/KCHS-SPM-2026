import React from 'react';
import { GraduationCap, ArrowUp } from 'lucide-react';
import { Language } from '../types';
import { UI_DICTIONARY } from '../data/timetableData';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = (key: keyof typeof UI_DICTIONARY) => UI_DICTIONARY[key]?.[lang] || key;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-8 py-4 border-t border-slate-300 dark:border-slate-800 bg-[#fdf6e3] dark:bg-slate-900 text-center px-4 transition-colors shrink-0 print:hidden">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs text-slate-700 dark:text-slate-400">
        {/* School Motto */}
        <div className="flex items-center gap-2">
          <span className="w-5 h-5 rounded bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400 flex items-center justify-center">
            <GraduationCap className="w-3 h-3" />
          </span>
          <span className="font-bold text-slate-800 dark:text-slate-200">{t('school_motto')}</span>
          <span className="hidden md:inline text-slate-400">&bull;</span>
          <span className="hidden md:inline font-semibold">Kuen Cheng High School (吉隆坡坤成中学)</span>
        </div>

        {/* Action & Copyright */}
        <div className="flex items-center gap-4">
          <span className="text-[11px] font-mono font-bold text-slate-800 dark:text-slate-300">SPM 2026 EXAMINATION PORTAL</span>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
          >
            <ArrowUp className="w-3 h-3" />
            <span>{lang === 'zh' ? '回顶部' : lang === 'ms' ? 'Ke atas' : 'Top'}</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
