import { ExamSession, Language } from '../types';

export interface ExamWeekInfo {
  weekIndex: number; // 1-indexed (1 to 7)
  mondayDate: string; // YYYY-MM-DD
  sundayDate: string; // YYYY-MM-DD
  label: {
    en: string;
    ms: string;
    zh: string;
  };
  rangeText: {
    en: string;
    ms: string;
    zh: string;
  };
}

// Official examination weeks for SPM 2026
export const EXAM_WEEKS: ExamWeekInfo[] = [
  {
    weekIndex: 1,
    mondayDate: '2026-10-26',
    sundayDate: '2026-11-01',
    label: { en: 'Week 1', ms: 'Minggu 1', zh: '第1周' },
    rangeText: { en: '26 Oct – 01 Nov 2026', ms: '26 Okt – 01 Nov 2026', zh: '2026年10月26日 – 11月01日' }
  },
  {
    weekIndex: 2,
    mondayDate: '2026-11-02',
    sundayDate: '2026-11-08',
    label: { en: 'Week 2', ms: 'Minggu 2', zh: '第2周' },
    rangeText: { en: '02 Nov – 08 Nov 2026', ms: '02 Nov – 08 Nov 2026', zh: '2026年11月02日 – 11月08日' }
  },
  {
    weekIndex: 3,
    mondayDate: '2026-11-16',
    sundayDate: '2026-11-22',
    label: { en: 'Week 3', ms: 'Minggu 3', zh: '第3周' },
    rangeText: { en: '16 Nov – 22 Nov 2026', ms: '16 Nov – 22 Nov 2026', zh: '2026年11月16日 – 11月22日' }
  },
  {
    weekIndex: 4,
    mondayDate: '2026-11-23',
    sundayDate: '2026-11-29',
    label: { en: 'Week 4', ms: 'Minggu 4', zh: '第4周' },
    rangeText: { en: '23 Nov – 29 Nov 2026', ms: '23 Nov – 29 Nov 2026', zh: '2026年11月23日 – 11月29日' }
  },
  {
    weekIndex: 5,
    mondayDate: '2026-11-30',
    sundayDate: '2026-12-06',
    label: { en: 'Week 5', ms: 'Minggu 5', zh: '第5周' },
    rangeText: { en: '30 Nov – 06 Dec 2026', ms: '30 Nov – 06 Dis 2026', zh: '2026年11月30日 – 12月06日' }
  },
  {
    weekIndex: 6,
    mondayDate: '2026-12-07',
    sundayDate: '2026-12-13',
    label: { en: 'Week 6', ms: 'Minggu 6', zh: '第6周' },
    rangeText: { en: '07 Dec – 13 Dec 2026', ms: '07 Dis – 13 Dis 2026', zh: '2026年12月07日 – 12月13日' }
  },
  {
    weekIndex: 7,
    mondayDate: '2026-12-14',
    sundayDate: '2026-12-20',
    label: { en: 'Week 7', ms: 'Minggu 7', zh: '第7周' },
    rangeText: { en: '14 Dec – 20 Dec 2026', ms: '14 Dis – 20 Dis 2026', zh: '2026年12月14日 – 12月20日' }
  }
];

/**
 * Given a date string (YYYY-MM-DD), find the matching ExamWeekInfo if any.
 */
export function getWeekForDate(dateStr: string): ExamWeekInfo | undefined {
  return EXAM_WEEKS.find(w => dateStr >= w.mondayDate && dateStr <= w.sundayDate);
}

/**
 * Get the Monday of any date string.
 */
export function getMondayOfDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00');
  const day = d.getDay(); // 0 is Sunday, 1 is Monday ...
  const diffToMonday = (day + 6) % 7;
  const monday = new Date(d);
  monday.setDate(d.getDate() - diffToMonday);
  return monday.toISOString().split('T')[0];
}

/**
 * Get all 7 days of a week starting from a Monday (YYYY-MM-DD).
 */
export function getDaysOfWeek(mondayStr: string): { dateStr: string; dayName: string; dayNumber: number }[] {
  const result = [];
  const monday = new Date(mondayStr + 'T00:00:00');

  for (let i = 0; i < 7; i++) {
    const current = new Date(monday);
    current.setDate(monday.getDate() + i);
    const dateStr = current.toISOString().split('T')[0];
    result.push({
      dateStr,
      dayName: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
      dayNumber: current.getDate()
    });
  }

  return result;
}

/**
 * Multi-day sessions checker:
 * Returns true if a session spans multiple days (e.g. 1103/3 or 1119/3)
 */
export function isMultiDaySession(session: ExamSession): boolean {
  return Boolean(session.date_end && session.date_end !== session.date);
}

/**
 * Color palette themes for the distinct weekly blocks in List View:
 * Clean, subtle, muted background tints that give distinct visual identity to each week.
 */
export const WEEK_PALETTES = [
  {
    // Week 1 (Amber / Gold tint - Oral BM)
    border: 'border-amber-400 dark:border-amber-700/60',
    bgLight: 'bg-[#fcf7e8]',
    bgDark: 'dark:bg-slate-900',
    headerBgLight: 'bg-[#f6ebd0]',
    headerBgDark: 'dark:bg-slate-800',
    badge: 'bg-amber-100 text-amber-900 dark:bg-amber-950/80 dark:text-amber-200 border-amber-300 dark:border-amber-700',
    accentBar: 'bg-amber-500'
  },
  {
    // Week 2 (Blue / Sky tint - Oral BI)
    border: 'border-blue-400 dark:border-blue-700/60',
    bgLight: 'bg-[#f4f7fc]',
    bgDark: 'dark:bg-slate-900',
    headerBgLight: 'bg-[#e7eef9]',
    headerBgDark: 'dark:bg-slate-800',
    badge: 'bg-blue-100 text-blue-900 dark:bg-blue-950/80 dark:text-blue-200 border-blue-300 dark:border-blue-700',
    accentBar: 'bg-blue-500'
  },
  {
    // Week 3 (Purple tint - Practical)
    border: 'border-purple-400 dark:border-purple-700/60',
    bgLight: 'bg-[#f8f5fc]',
    bgDark: 'dark:bg-slate-900',
    headerBgLight: 'bg-[#eee6f9]',
    headerBgDark: 'dark:bg-slate-800',
    badge: 'bg-purple-100 text-purple-900 dark:bg-purple-950/80 dark:text-purple-200 border-purple-300 dark:border-purple-700',
    accentBar: 'bg-purple-500'
  },
  {
    // Week 4 (Emerald tint - Written Core)
    border: 'border-emerald-400 dark:border-emerald-700/60',
    bgLight: 'bg-[#f4f9f6]',
    bgDark: 'dark:bg-slate-900',
    headerBgLight: 'bg-[#e4f3e9]',
    headerBgDark: 'dark:bg-slate-800',
    badge: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/80 dark:text-emerald-200 border-emerald-300 dark:border-emerald-700',
    accentBar: 'bg-emerald-500'
  },
  {
    // Week 5 (Teal tint - Written Core 2)
    border: 'border-teal-400 dark:border-teal-700/60',
    bgLight: 'bg-[#f3f9f9]',
    bgDark: 'dark:bg-slate-900',
    headerBgLight: 'bg-[#e2f2f2]',
    headerBgDark: 'dark:bg-slate-800',
    badge: 'bg-teal-100 text-teal-900 dark:bg-teal-950/80 dark:text-teal-200 border-teal-300 dark:border-teal-700',
    accentBar: 'bg-teal-500'
  },
  {
    // Week 6 (Indigo tint - Science / Math)
    border: 'border-indigo-400 dark:border-indigo-700/60',
    bgLight: 'bg-[#f5f5fd]',
    bgDark: 'dark:bg-slate-900',
    headerBgLight: 'bg-[#e8e9fb]',
    headerBgDark: 'dark:bg-slate-800',
    badge: 'bg-indigo-100 text-indigo-900 dark:bg-indigo-950/80 dark:text-indigo-200 border-indigo-300 dark:border-indigo-700',
    accentBar: 'bg-indigo-500'
  },
  {
    // Week 7 (Rose / Crimson tint - Final Week)
    border: 'border-rose-400 dark:border-rose-700/60',
    bgLight: 'bg-[#fcf4f5]',
    bgDark: 'dark:bg-slate-900',
    headerBgLight: 'bg-[#fae6e8]',
    headerBgDark: 'dark:bg-slate-800',
    badge: 'bg-rose-100 text-rose-900 dark:bg-rose-950/80 dark:text-rose-200 border-rose-300 dark:border-rose-700',
    accentBar: 'bg-rose-500'
  }
];

/**
 * Checks if a specific exam session has already concluded based on current time.
 * If passed, it will be greyed out and crossed out.
 */
export function isSessionPassed(session: ExamSession, referenceDate: Date = new Date()): boolean {
  try {
    const endDateStr = session.date_end || session.date;
    const [h, m] = session.time_end.split(':').map(Number);
    const sessionEnd = new Date(`${endDateStr}T00:00:00`);
    sessionEnd.setHours(h, m, 0, 0);
    return referenceDate.getTime() > sessionEnd.getTime();
  } catch {
    return false;
  }
}

