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

export type ViewMode = 'list' | 'kanban' | 'calendar';
