import type { Filter } from '../types';

interface Props {
  filter: Filter;
  hasSearch: boolean;
}

export function EmptyState({ filter, hasSearch }: Props) {
  const config = hasSearch
    ? { emoji: '🔍', title: '見つかりません', desc: '検索条件を変えてみてください' }
    : filter === 'completed'
    ? { emoji: '🎯', title: '完了タスクなし', desc: 'タスクを完了するとここに表示されます' }
    : filter === 'active'
    ? { emoji: '🎉', title: 'すべて完了！', desc: '未完了のタスクはありません' }
    : { emoji: '✨', title: 'タスクを追加しよう', desc: '上のフォームから最初のタスクを追加してください' };

  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <span className="text-5xl mb-4">{config.emoji}</span>
      <h3 className="text-slate-700 dark:text-slate-300 font-semibold mb-1">{config.title}</h3>
      <p className="text-sm text-slate-400 dark:text-slate-500">{config.desc}</p>
    </div>
  );
}
