import React, { useState, useEffect } from 'react';
import {
  CheckSquare,
  Square,
  Plus,
  Trash2,
  ListTodo,
  ChevronDown,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { StudyTask, Language } from '../types';
import {
  getTasksForSubject,
  saveTasksForSubject,
  createNewTask,
  createNewSubtask,
} from '../utils/taskStorage';

interface StudyTodoListProps {
  sessionCode: string;
  lang: Language;
}

export const StudyTodoList: React.FC<StudyTodoListProps> = ({ sessionCode, lang }) => {
  const [tasks, setTasks] = useState<StudyTask[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [activeSubtaskTaskId, setActiveSubtaskTaskId] = useState<string | null>(null);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');
  const [collapsedTasks, setCollapsedTasks] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const loaded = getTasksForSubject(sessionCode);
    setTasks(loaded);
  }, [sessionCode]);

  const updateTasks = (newTasks: StudyTask[]) => {
    setTasks(newTasks);
    saveTasksForSubject(sessionCode, newTasks);
  };

  const handleAddTask = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!newTaskTitle.trim()) return;
    const task = createNewTask(newTaskTitle);
    const updated = [...tasks, task];
    updateTasks(updated);
    setNewTaskTitle('');
  };

  const handleToggleTask = (taskId: string) => {
    const updated = tasks.map((t) => {
      if (t.id === taskId) {
        const nextCompleted = !t.completed;
        return {
          ...t,
          completed: nextCompleted,
          // When completing a parent task, mark all subtasks complete as well
          subtasks: t.subtasks.map((st) => ({
            ...st,
            completed: nextCompleted,
          })),
        };
      }
      return t;
    });
    updateTasks(updated);
  };

  const handleDeleteTask = (taskId: string) => {
    const updated = tasks.filter((t) => t.id !== taskId);
    updateTasks(updated);
  };

  const handleAddSubtask = (taskId: string) => {
    if (!newSubtaskTitle.trim()) return;
    const subtask = createNewSubtask(newSubtaskTitle);
    const updated = tasks.map((t) => {
      if (t.id === taskId) {
        return {
          ...t,
          subtasks: [...t.subtasks, subtask],
        };
      }
      return t;
    });
    updateTasks(updated);
    setNewSubtaskTitle('');
    setActiveSubtaskTaskId(null);
  };

  const handleToggleSubtask = (taskId: string, subtaskId: string) => {
    const updated = tasks.map((t) => {
      if (t.id === taskId) {
        const nextSubtasks = t.subtasks.map((st) =>
          st.id === subtaskId ? { ...st, completed: !st.completed } : st
        );
        const allCompleted = nextSubtasks.length > 0 && nextSubtasks.every((st) => st.completed);
        return {
          ...t,
          completed: allCompleted,
          subtasks: nextSubtasks,
        };
      }
      return t;
    });
    updateTasks(updated);
  };

  const handleDeleteSubtask = (taskId: string, subtaskId: string) => {
    const updated = tasks.map((t) => {
      if (t.id === taskId) {
        return {
          ...t,
          subtasks: t.subtasks.filter((st) => st.id !== subtaskId),
        };
      }
      return t;
    });
    updateTasks(updated);
  };

  const toggleCollapse = (taskId: string) => {
    setCollapsedTasks((prev) => ({
      ...prev,
      [taskId]: !prev[taskId],
    }));
  };

  const handleAddQuickGoal = (goalTitle: string, defaultSubtasks: string[] = []) => {
    const task = createNewTask(goalTitle);
    if (defaultSubtasks.length > 0) {
      task.subtasks = defaultSubtasks.map((st) => createNewSubtask(st));
    }
    const updated = [...tasks, task];
    updateTasks(updated);
  };

  // Progress metrics calculation
  const totalItems = tasks.reduce((acc, t) => acc + 1 + t.subtasks.length, 0);
  const completedItems = tasks.reduce(
    (acc, t) => acc + (t.completed ? 1 : 0) + t.subtasks.filter((st) => st.completed).length,
    0
  );
  const progressPercent = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

  // Localized texts
  const t = {
    title: lang === 'zh' ? '复习备考清单' : lang === 'ms' ? 'Perancangan Ulang Kaji' : 'Study & Revision To-Do',
    addTaskPlaceholder:
      lang === 'zh'
        ? '添加备考任务（如：刷历届考题、复习公式）...'
        : lang === 'ms'
        ? 'Tambah tugas ulang kaji (cth: Soalan Percubaan, Formula)...'
        : 'Add revision task (e.g., Past Year Papers, Review Formulas)...',
    addSubtaskPlaceholder:
      lang === 'zh' ? '添加子任务...' : lang === 'ms' ? 'Tambah subtugas...' : 'Add subtask...',
    addTask: lang === 'zh' ? '添加' : lang === 'ms' ? 'Tambah' : 'Add',
    addSubtask: lang === 'zh' ? '子任务' : lang === 'ms' ? 'Subtugas' : 'Subtask',
    emptyTitle: lang === 'zh' ? '暂无备考任务' : lang === 'ms' ? 'Tiada tugas ulang kaji' : 'No study tasks yet',
    emptyDesc:
      lang === 'zh'
        ? '规划备考任务与细分步骤，高效备战 SPM！'
        : lang === 'ms'
        ? 'Rancang jadual ulang kaji untuk persediaan SPM yang berkesan!'
        : 'Plan your study checkpoints and subtasks to master this paper!',
    completedCount:
      lang === 'zh'
        ? `已完成 ${completedItems} / ${totalItems} 项 (${progressPercent}%)`
        : lang === 'ms'
        ? `${completedItems} / ${totalItems} selesai (${progressPercent}%)`
        : `${completedItems} of ${totalItems} items completed (${progressPercent}%)`,
    quickSuggestions: lang === 'zh' ? '快速添加常见目标：' : lang === 'ms' ? 'Cadangan Pantas:' : 'Quick Goals:',
  };

  return (
    <div className="rounded-xl border border-stone-300/80 dark:border-slate-800 bg-[#eee8d5]/40 dark:bg-slate-800/40 p-3.5 space-y-3">
      {/* Header & Progress */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-300/60 dark:border-slate-800 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-blue-600 text-white flex items-center justify-center shadow-xs">
            <ListTodo className="w-3.5 h-3.5" />
          </div>
          <div>
            <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-slate-100">
              {t.title}
            </h4>
          </div>
        </div>

        {totalItems > 0 && (
          <div className="text-right sm:text-right">
            <span className="text-[11px] font-mono font-bold text-blue-700 dark:text-blue-400">
              {t.completedCount}
            </span>
          </div>
        )}
      </div>

      {/* Progress Bar (Visible if tasks exist) */}
      {totalItems > 0 && (
        <div className="w-full bg-stone-300/60 dark:bg-slate-700 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-blue-600 h-1.5 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      )}

      {/* Input to Add New Main Task */}
      <form onSubmit={handleAddTask} className="flex items-center gap-1.5">
        <input
          type="text"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          placeholder={t.addTaskPlaceholder}
          className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-stone-300/80 dark:border-slate-700 bg-[#fdf6e3] dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-stone-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <button
          type="submit"
          disabled={!newTaskTitle.trim()}
          className="px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white transition-colors flex items-center gap-1 cursor-pointer shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{t.addTask}</span>
        </button>
      </form>

      {/* Quick Revision Preset Buttons if list is empty or minimal */}
      {tasks.length === 0 && (
        <div className="pt-1">
          <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
            <Sparkles className="w-3 h-3 text-amber-500" />
            <span>{t.quickSuggestions}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() =>
                handleAddQuickGoal(
                  lang === 'zh' ? '历届 SPM 试卷模拟' : lang === 'ms' ? 'Kertas SPM Lepas' : 'SPM Past Year Papers',
                  lang === 'zh'
                    ? ['2023 试卷与批改', '2024 试卷与批改', '2025 试卷与批改']
                    : lang === 'ms'
                    ? ['Tahun 2023 & Skema', 'Tahun 2024 & Skema', 'Tahun 2025 & Skema']
                    : ['2023 Paper & Marking', '2024 Paper & Marking', '2025 Paper & Marking']
                )
              }
              className="text-[11px] font-semibold px-2 py-1 rounded-md bg-[#eee8d5] dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-stone-300 dark:border-slate-700 hover:bg-[#e4dcbf] dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              + {lang === 'zh' ? '历届试卷刷题' : lang === 'ms' ? 'Kertas SPM Lepas' : 'Past Year Papers'}
            </button>
            <button
              type="button"
              onClick={() =>
                handleAddQuickGoal(
                  lang === 'zh' ? '州属预考卷练习 (Trial Papers)' : lang === 'ms' ? 'Soalan Percubaan Negeri' : 'State Trial Papers',
                  lang === 'zh' ? ['Selangor 州卷', 'SBP 州卷', 'MRSM 州卷'] : ['Trial Selangor', 'Trial SBP', 'Trial MRSM']
                )
              }
              className="text-[11px] font-semibold px-2 py-1 rounded-md bg-[#eee8d5] dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-stone-300 dark:border-slate-700 hover:bg-[#e4dcbf] dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              + {lang === 'zh' ? '各州预考卷' : lang === 'ms' ? 'Percubaan Negeri' : 'Trial Papers'}
            </button>
            <button
              type="button"
              onClick={() =>
                handleAddQuickGoal(
                  lang === 'zh' ? '重要公式与概念记忆' : lang === 'ms' ? 'Ulang Kaji Formula / Konsep' : 'Formula & Core Concepts'
                )
              }
              className="text-[11px] font-semibold px-2 py-1 rounded-md bg-[#eee8d5] dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-stone-300 dark:border-slate-700 hover:bg-[#e4dcbf] dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              + {lang === 'zh' ? '核心公式与概念' : lang === 'ms' ? 'Formula & Konsep' : 'Key Formulas'}
            </button>
          </div>
        </div>
      )}

      {/* Task List */}
      <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
        {tasks.map((task) => {
          const isCollapsed = Boolean(collapsedTasks[task.id]);
          const hasSubtasks = task.subtasks.length > 0;
          const completedSubs = task.subtasks.filter((s) => s.completed).length;

          return (
            <div
              key={task.id}
              className="rounded-lg border border-stone-300/80 dark:border-slate-700/80 bg-[#fdf6e3] dark:bg-slate-900 overflow-hidden shadow-2xs transition-colors"
            >
              {/* Task Header Row */}
              <div className="p-2 sm:p-2.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  {/* Task Checkbox */}
                  <button
                    type="button"
                    onClick={() => handleToggleTask(task.id)}
                    className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 shrink-0 cursor-pointer"
                  >
                    {task.completed ? (
                      <CheckSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Square className="w-4 h-4" />
                    )}
                  </button>

                  {/* Task Title */}
                  <span
                    onClick={() => handleToggleTask(task.id)}
                    className={`font-semibold text-xs truncate cursor-pointer select-none ${
                      task.completed
                        ? 'line-through text-slate-400 dark:text-slate-500'
                        : 'text-slate-900 dark:text-slate-100'
                    }`}
                  >
                    {task.title}
                  </span>

                  {/* Subtask count badge */}
                  {hasSubtasks && (
                    <button
                      type="button"
                      onClick={() => toggleCollapse(task.id)}
                      className="inline-flex items-center gap-0.5 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-[#eee8d5] dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer"
                    >
                      {isCollapsed ? (
                        <ChevronRight className="w-2.5 h-2.5" />
                      ) : (
                        <ChevronDown className="w-2.5 h-2.5" />
                      )}
                      <span>
                        {completedSubs}/{task.subtasks.length}
                      </span>
                    </button>
                  )}
                </div>

                {/* Right controls: Add Subtask & Delete Task */}
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveSubtaskTaskId(
                        activeSubtaskTaskId === task.id ? null : task.id
                      );
                      if (isCollapsed) toggleCollapse(task.id);
                    }}
                    title={t.addSubtask}
                    className="p-1 rounded hover:bg-[#eee8d5] dark:hover:bg-slate-800 text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 text-[10px] font-bold inline-flex items-center gap-0.5 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span className="hidden sm:inline">{t.addSubtask}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeleteTask(task.id)}
                    className="p-1 rounded hover:bg-rose-100 dark:hover:bg-rose-950/60 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Subtasks Section */}
              {!isCollapsed && (
                <div className="px-3 pb-2.5 space-y-1.5">
                  {/* Existing Subtasks */}
                  {task.subtasks.map((subtask) => (
                    <div
                      key={subtask.id}
                      className="flex items-center justify-between gap-2 pl-4 py-0.5 text-xs text-slate-700 dark:text-slate-300"
                    >
                      <div className="flex items-center gap-1.5 min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={() => handleToggleSubtask(task.id, subtask.id)}
                          className="text-slate-400 hover:text-blue-600 dark:text-slate-500 dark:hover:text-blue-400 shrink-0 cursor-pointer"
                        >
                          {subtask.completed ? (
                            <CheckSquare className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Square className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <span
                          onClick={() => handleToggleSubtask(task.id, subtask.id)}
                          className={`text-[11px] truncate cursor-pointer select-none ${
                            subtask.completed
                              ? 'line-through text-slate-400 dark:text-slate-500'
                              : 'text-slate-800 dark:text-slate-200'
                          }`}
                        >
                          {subtask.title}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDeleteSubtask(task.id, subtask.id)}
                        className="p-0.5 text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 opacity-60 hover:opacity-100 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}

                  {/* Inline Form to Add a Subtask */}
                  {activeSubtaskTaskId === task.id && (
                    <div className="flex items-center gap-1.5 pl-4 pt-1">
                      <input
                        type="text"
                        autoFocus
                        value={newSubtaskTitle}
                        onChange={(e) => setNewSubtaskTitle(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddSubtask(task.id);
                          } else if (e.key === 'Escape') {
                            setActiveSubtaskTaskId(null);
                          }
                        }}
                        placeholder={t.addSubtaskPlaceholder}
                        className="flex-1 px-2 py-1 text-[11px] rounded border border-stone-300 dark:border-slate-700 bg-[#eee8d5]/60 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                      <button
                        type="button"
                        onClick={() => handleAddSubtask(task.id)}
                        disabled={!newSubtaskTitle.trim()}
                        className="px-2 py-1 rounded text-[10px] font-bold bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white cursor-pointer"
                      >
                        {t.addTask}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveSubtaskTaskId(null);
                          setNewSubtaskTitle('');
                        }}
                        className="px-1.5 py-1 rounded text-[10px] text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
