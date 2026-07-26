import { useTodos } from './hooks/useTodos';
import { useDarkMode } from './hooks/useDarkMode';
import { AddTodo } from './components/AddTodo';
import { FilterBar } from './components/FilterBar';
import { TodoItem } from './components/TodoItem';
import { EmptyState } from './components/EmptyState';

export default function App() {
  const { dark, toggle: toggleDark } = useDarkMode();
  const {
    todos,
    filter,
    setFilter,
    search,
    setSearch,
    counts,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
  } = useTodos();

  const completionRate = counts.all > 0
    ? Math.round((counts.completed / counts.all) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
      <div className="max-w-xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
              マイ TODO
            </h1>
            {counts.all > 0 && (
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                {counts.active > 0
                  ? `残り ${counts.active} 件`
                  : 'すべて完了！'}
              </p>
            )}
          </div>
          <button
            onClick={toggleDark}
            className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 transition shadow-sm"
            aria-label="ダークモード切替"
          >
            {dark ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
        </div>

        {/* Progress bar */}
        {counts.all > 0 && (
          <div className="mb-6">
            <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mb-1.5">
              <span>進捗</span>
              <span>{completionRate}%</span>
            </div>
            <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-400 to-indigo-500 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${completionRate}%` }}
              />
            </div>
          </div>
        )}

        {/* Add form */}
        <div className="mb-5">
          <AddTodo onAdd={addTodo} />
        </div>

        {/* Filters */}
        <div className="mb-4">
          <FilterBar
            filter={filter}
            onFilterChange={setFilter}
            counts={counts}
            search={search}
            onSearchChange={setSearch}
            onClearCompleted={clearCompleted}
          />
        </div>

        {/* Todo list */}
        {todos.length === 0 ? (
          <EmptyState filter={filter} hasSearch={!!search} />
        ) : (
          <div className="space-y-2">
            {todos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))}
          </div>
        )}

        <p className="text-center text-xs text-slate-400 dark:text-slate-600 mt-12">
          クリックで完了 · ホバーで編集・削除
        </p>
      </div>
    </div>
  );
}
