import { useState, useCallback } from 'react';
import type { Todo, Priority, Filter } from '../types';

const STORAGE_KEY = 'claude-todos';

function loadTodos(): Todo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveTodos(todos: Todo[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos);
  const [filter, setFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');

  const update = useCallback((updater: (prev: Todo[]) => Todo[]) => {
    setTodos(prev => {
      const next = updater(prev);
      saveTodos(next);
      return next;
    });
  }, []);

  const addTodo = useCallback((text: string, priority: Priority, dueDate: string | null) => {
    const todo: Todo = {
      id: generateId(),
      text: text.trim(),
      completed: false,
      priority,
      dueDate,
      createdAt: new Date().toISOString(),
    };
    update(prev => [todo, ...prev]);
  }, [update]);

  const toggleTodo = useCallback((id: string) => {
    update(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }, [update]);

  const deleteTodo = useCallback((id: string) => {
    update(prev => prev.filter(t => t.id !== id));
  }, [update]);

  const editTodo = useCallback((id: string, text: string, priority: Priority, dueDate: string | null) => {
    update(prev => prev.map(t => t.id === id ? { ...t, text, priority, dueDate } : t));
  }, [update]);

  const clearCompleted = useCallback(() => {
    update(prev => prev.filter(t => !t.completed));
  }, [update]);

  const filtered = todos.filter(t => {
    if (filter === 'active' && t.completed) return false;
    if (filter === 'completed' && !t.completed) return false;
    if (search && !t.text.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const counts = {
    all: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length,
  };

  return {
    todos: filtered,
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
  };
}
