import { ExamSession, Language } from '../types';
import { SUBJECT_DICTIONARY } from '../data/timetableData';

function formatICSDate(dateStr: string, timeStr: string): string {
  // Format: YYYYMMDDTHHMMSS
  const cleanDate = dateStr.replace(/-/g, '');
  const cleanTime = timeStr.replace(/:/g, '') + '00';
  return `${cleanDate}T${cleanTime}`;
}

export function generateICS(sessions: ExamSession[], lang: Language = 'en'): string {
  const now = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  let icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Kuen Cheng High School//SPM 2026 Timetable//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:SPM 2026 Timetable (KCHS)',
    'X-WR-TIMEZONE:Asia/Kuala_Lumpur'
  ];

  sessions.forEach((session) => {
    const subjectName = SUBJECT_DICTIONARY[session.subject_code]?.[lang] || session.paper;
    const summary = `SPM: ${session.code} - ${subjectName}`;
    const dtStart = formatICSDate(session.date, session.time_start);
    const dtEnd = formatICSDate(session.date, session.time_end);
    const description = `SPM 2026 Paper: ${session.paper}\\nCode: ${session.code}\\nType: ${session.type}\\nSchool: Kuen Cheng High School`;
    const uid = `spm2026-${session.code.replace('/', '_')}-${session.date}@kuencheng.edu.my`;

    icsContent.push(
      'BEGIN:VEVENT',
      `UID:${uid}`,
      `DTSTAMP:${now}`,
      `DTSTART;TZID=Asia/Kuala_Lumpur:${dtStart}`,
      `DTEND;TZID=Asia/Kuala_Lumpur:${dtEnd}`,
      `SUMMARY:${summary}`,
      `DESCRIPTION:${description}`,
      'LOCATION:Kuen Cheng High School Exam Hall',
      'STATUS:CONFIRMED',
      'BEGIN:VALARM',
      'TRIGGER:-PT60M',
      'ACTION:DISPLAY',
      `DESCRIPTION:Reminder: ${summary} in 1 hour`,
      'END:VALARM',
      'END:VEVENT'
    );
  });

  icsContent.push('END:VCALENDAR');
  return icsContent.join('\r\n');
}

export function downloadICS(sessions: ExamSession[], lang: Language = 'en') {
  const content = generateICS(sessions, lang);
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `SPM_2026_Timetable_KuenCheng.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
