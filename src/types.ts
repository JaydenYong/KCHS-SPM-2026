export type Language = 'zh' | 'en' | 'ms';

export type StreamId = 'science' | 'commerce' | 'art_commerce' | 'all';

export type PaperType = 'Oral' | 'Practical' | 'Listening' | 'Written';

export interface ExamSession {
  code: string;
  subject_code: string;
  paper: string;
  type: PaperType;
  date: string;
  date_end?: string;
  day: string;
  time_start: string;
  time_end: string;
  streams: string[];
  notes?: {
    ms?: string;
    en?: string;
    zh?: string;
  };
}

export interface SubjectInfo {
  ms: string;
  en: string;
  zh: string;
  category?: 'core' | 'science' | 'commerce' | 'language' | 'arts';
}

export type ViewMode = 'list' | 'calendar' | 'week';

export interface WeekRange {
  weekNumber: number;
  startDate: string; // YYYY-MM-DD
  endDate: string;   // YYYY-MM-DD
  title: {
    en: string;
    ms: string;
    zh: string;
  };
}

export interface StudySubtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface StudyTask {
  id: string;
  title: string;
  completed: boolean;
  subtasks: StudySubtask[];
  createdAt: number;
}

