import { useState, useRef, type KeyboardEvent } from 'react';
import type { Todo, Priority } from '../types';

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string, priority: Priority, dueDate: string | null) => void;
}

const priorityDot: Record<Priority, string> = {
  low: 'bg-emerald-400',
  medium: 'bg-amber-400',
  high: 'bg-rose-400',
};

const priorityLabel: Record<Priority, string> = {
  low: '低',
  medium: '中',
  high: '高',
};

function formatDate(iso: string): { text: string; overdue: boolean } {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const date = new Date(iso + 'T00:00:00');
  const diff = Math.round((date.getTime() - today.getTime()) / 86400000);

  if (diff < 0) return { text: `${Math.abs(diff)}日超過`, overdue: true };
  if (diff === 0) return { text: '今日', overdue: false };
  if (diff === 1) return { text: '明日', overdue: false };
  return { text: `${diff}日後`, overdue: false };
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: Props) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editPriority, setEditPriority] = useState<Priority>(todo.priority);
  const [editDue, setEditDue] = useState(todo.dueDate ?? '');
  const inputRef = useRef<HTMLInputElement>(null);

  const startEdit = () => {
    setEditText(todo.text);
    setEditPriority(todo.priority);
    setEditDue(todo.dueDate ?? '');
    setEditing(true);
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const commitEdit = () => {
    if (!editText.trim()) return cancelEdit();
    onEdit(todo.id, editText.trim(), editPriority, editDue || null);
    setEditing(false);
  };

  const cancelEdit = () => {
    setEditing(false);
    setEditText(todo.text);
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter') commitEdit();
    if (e.key === 'Escape') cancelEdit();
  };

  const due = todo.dueDate ? formatDate(todo.dueDate) : null;

  if (editing) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-xl border-2 border-indigo-400 dark:border-indigo-500 p-3 space-y-2 shadow-md">
        <input
          ref={inputRef}
          value={editText}
          onChange={e => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-indigo-400 transition"
        />
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex gap-1">
            {(['low', 'medium', 'high'] as Priority[]).map(p => (
              <button
                key={p}
                type="button"
                onClick={() => setEditPriority(p)}
                className={`text-xs px-2.5 py-0.5 rounded-full border font-medium transition-all ${
                  p === 'low' ? 'text-emerald-600 border-emerald-300 bg-emerald-50 dark:bg-emerald-900/30 dark:border-emerald-700 dark:text-emerald-400' :
                  p === 'medium' ? 'text-amber-600 border-amber-300 bg-amber-50 dark:bg-amber-900/30 dark:border-amber-700 dark:text-amber-400' :
                  'text-rose-600 border-rose-300 bg-rose-50 dark:bg-rose-900/30 dark:border-rose-700 dark:text-rose-400'
                } ${editPriority === p ? 'ring-2 ring-offset-1 ring-indigo-400 dark:ring-offset-slate-800' : 'opacity-50 hover:opacity-100'}`}
              >
                {priorityLabel[p]}
              </button>
            ))}
          </div>
          <input
            type="date"
            value={editDue}
            onChange={e => setEditDue(e.target.value)}
            className="text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-600 rounded-lg px-2 py-0.5 text-slate-700 dark:text-slate-300 outline-none focus:ring-2 focus:ring-indigo-400 transition ml-auto"
          />
          <div className="flex gap-1.5 ml-auto">
            <button onClick={cancelEdit} className="text-xs px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition">キャンセル</button>
            <button onClick={commitEdit} className="text-xs px-3 py-1 rounded-lg bg-indigo-500 text-white hover:bg-indigo-600 transition font-medium">保存</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`group flex items-start gap-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-3 transition-all hover:shadow-sm ${
      todo.completed ? 'opacity-60' : ''
    }`}>
      <button
        onClick={() => onToggle(todo.id)}
        className={`mt-0.5 w-5 h-5 shrink-0 rounded-full border-2 flex items-center justify-center transition-all ${
          todo.completed
            ? 'bg-indigo-500 border-indigo-500 text-white'
            : 'border-slate-300 dark:border-slate-500 hover:border-indigo-400'
        }`}
        aria-label="完了を切り替え"
      >
        {todo.completed && (
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      <div className="flex-1 min-w-0">
        <p className={`text-sm text-slate-800 dark:text-slate-200 leading-relaxed break-words ${
          todo.completed ? 'line-through text-slate-400 dark:text-slate-500' : ''
        }`}>
          {todo.text}
        </p>
        <div className="flex items-center gap-2 mt-1 flex-wrap">
          <span className={`inline-flex items-center gap-1 text-xs font-medium`}>
            <span className={`w-1.5 h-1.5 rounded-full ${priorityDot[todo.priority]}`} />
            <span className="text-slate-400 dark:text-slate-500">{priorityLabel[todo.priority]}</span>
          </span>
          {due && (
            <span className={`text-xs font-medium ${
              due.overdue
                ? 'text-rose-500 dark:text-rose-400'
                : due.text === '今日'
                ? 'text-amber-500 dark:text-amber-400'
                : 'text-slate-400 dark:text-slate-500'
            }`}>
              📅 {due.text}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
        <button
          onClick={startEdit}
          className="p-1.5 text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition"
          aria-label="編集"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
        <button
          onClick={() => onDelete(todo.id)}
          className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-lg transition"
          aria-label="削除"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}
