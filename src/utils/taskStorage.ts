import { StudyTask, StudySubtask } from '../types';

const STORAGE_PREFIX = 'spm2026_study_tasks_';

export function getTasksForSubject(subjectCode: string): StudyTask[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${subjectCode}`);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Failed to load study tasks from localStorage', err);
  }
  return [];
}

export function saveTasksForSubject(subjectCode: string, tasks: StudyTask[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${subjectCode}`, JSON.stringify(tasks));
  } catch (err) {
    console.error('Failed to save study tasks to localStorage', err);
  }
}

export function createNewTask(title: string): StudyTask {
  return {
    id: `task_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    title: title.trim(),
    completed: false,
    subtasks: [],
    createdAt: Date.now(),
  };
}

export function createNewSubtask(title: string): StudySubtask {
  return {
    id: `sub_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    title: title.trim(),
    completed: false,
  };
}
