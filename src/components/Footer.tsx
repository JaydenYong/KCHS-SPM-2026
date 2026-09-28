import React from 'react';
import { Language } from '../types';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const getUnofficialText = () => {
    switch (lang) {
      case 'zh':
        return '非官方考程表';
      case 'ms':
        return 'Jadual Waktu Tidak Rasmi';
      default:
        return 'Unofficial Timetable';
    }
  };

  return (
    <footer className="mt-8 py-4 border-t border-stone-300/80 dark:border-slate-800 text-center px-4 shrink-0 print:hidden text-xs text-slate-500 dark:text-slate-400">
      <div className="flex items-center justify-center gap-1.5 font-medium">
        <span>{getUnofficialText()}</span>
        <span>•</span>
        <span>© EJ</span>
      </div>
    </footer>
  );
};
