import { useState, useRef, type FormEvent } from 'react';
import type { Priority } from '../types';

interface Props {
  onAdd: (text: string, priority: Priority, dueDate: string | null) => void;
}

const priorityConfig: { value: Priority; label: string; color: string }[] = [
  { value: 'low', label: '低', color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 border-emerald-200 dark:border-emerald-800' },
  { value: 'medium', label: '中', color: 'text-amber-500 bg-amber-50 dark:bg-amber-900/30 border-amber-200 dark:border-amber-800' },
  { value: 'high', label: '高', color: 'text-rose-500 bg-rose-50 dark:bg-rose-900/30 border-rose-200 dark:border-rose-800' },
];

export function AddTodo({ onAdd }: Props) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [dueDate, setDueDate] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text.trim(), priority, dueDate || null);
    setText('');
    setDueDate('');
    inputRef.current?.focus();
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-4 space-y-3">
      <div className="flex gap-2">
        <input
          ref={inputRef}
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="新しいタスクを追加..."
          className="flex-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-600 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 outline-none focus:ring-2 focus:ring-indigo-400 dark:focus:ring-indigo-500 transition"
          autoFocus
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="bg-indigo-500 hover:bg-indigo-600 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl px-5 py-2.5 text-sm font-medium transition-colors flex items-center gap-1.5"
        >
          <span className="text-lg leading-none">+</span>
          追加
        </button>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">優先度</span>
        <div className="flex gap-1.5">
          {priorityConfig.map(p => (
            <button
              key={p.value}
              type="button"
              onClick={() => setPriority(p.value)}
              className={`text-xs px-3 py-1 rounded-full border font-medium transition-all ${p.color} ${
                priority === p.value ? 'ring-2 ring-offset-1 ring-indigo-400 dark:ring-offset-slate-800' : 'opacity-60 hover:opacity-100'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">期日</span>
          <input
            type="date"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
            min={new Date().toISOString().slice(0, 10)}
            className="text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-600 rounded-lg px-2 py-1 text-slate-700 dark:text-slate-300 outline-none focus:ring-2 focus:ring-indigo-400 transition"
          />
        </div>
      </div>
    </form>
  );
}
