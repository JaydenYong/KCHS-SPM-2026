import React, { useState, useEffect } from 'react';
import { Clock, Calendar, Sparkles } from 'lucide-react';
import { Language, ExamSession } from '../types';
import { UI_DICTIONARY } from '../data/timetableData';

interface CountdownBannerProps {
  lang: Language;
  firstSession: ExamSession | undefined;
}

export const CountdownBanner: React.FC<CountdownBannerProps> = ({
  lang,
  firstSession,
}) => {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    isPast: boolean;
  }>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPast: false,
  });

  const t = (key: keyof typeof UI_DICTIONARY) => UI_DICTIONARY[key]?.[lang] || key;

  useEffect(() => {
    // Target first SPM 2026 examination date (26 Oct 2026 08:00)
    const targetDate = new Date('2026-10-26T08:00:00+08:00').getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, isPast: false });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  const getFirstPaperText = () => {
    switch (lang) {
      case 'zh':
        return '2026年10月26日（星期一）– 1103/3 马来文口试';
      case 'ms':
        return '26 Okt 2026 (Isnin) – 1103/3 Ujian Bertutur BM';
      default:
        return '26 Oct 2026 (Monday) – 1103/3 BM Oral Speaking';
    }
  };

  return (
    <section className="mb-5 rounded-xl bg-slate-900 text-white p-3 sm:p-4 border border-slate-800 relative overflow-hidden print:hidden shadow-xs">
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Left: Info Text */}
        <div className="space-y-0.5 min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="text-sm sm:text-base font-bold text-white flex items-center gap-1.5 leading-tight">
              <Clock className="w-4 h-4 text-blue-400 shrink-0" />
              <span>{t('countdown_title')}</span>
            </h2>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-950/80 border border-blue-800/80 text-blue-300 text-[10px] font-mono font-semibold uppercase">
              <Sparkles className="w-2.5 h-2.5 text-blue-400" />
              26 OCT 2026
            </span>
          </div>
          <p className="text-xs text-slate-400 truncate">
            {t('countdown_first')} &bull;{' '}
            <span className="font-semibold text-slate-200">{getFirstPaperText()}</span>
          </p>
        </div>

        {/* Right: Compact Countdown Counter */}
        <div className="flex items-center gap-1.5 shrink-0 self-start sm:self-auto">
          {[
            { label: t('days'), value: timeLeft.days },
            { label: t('hours'), value: timeLeft.hours },
            { label: t('minutes'), value: timeLeft.minutes },
            { label: t('seconds'), value: timeLeft.seconds },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center px-2 py-1 rounded-lg bg-slate-950 border border-slate-800 min-w-[50px] sm:min-w-[56px]"
            >
              <span className="text-base sm:text-lg font-black font-mono tracking-tight text-blue-400 leading-none">
                {String(item.value).padStart(2, '0')}
              </span>
              <span className="text-[9px] font-bold text-slate-500 uppercase mt-0.5">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
