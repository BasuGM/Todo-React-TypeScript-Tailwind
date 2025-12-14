// src/App.tsx
import React, { useEffect, useReducer } from 'react';
import type { Todo, State, Action } from './types';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import { useLocalStorage } from './hooks/useLocalStorage';

const STORAGE_KEY = 'my-todo-app-v1';

function createTodo(text: string): Todo {
  const id = (typeof crypto !== 'undefined' && 'randomUUID' in crypto)
    ? (crypto as any).randomUUID()
    : String(Date.now()) + Math.random().toString(36).slice(2, 9);
  return {
    id,
    text,
    completed: false,
    createdAt: Date.now(),
  };
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'add':
      return [createTodo(action.payload.text), ...state];
    case 'toggle':
      return state.map((t) => (t.id === action.payload.id ? { ...t, completed: !t.completed } : t));
    case 'delete':
      return state.filter((t) => t.id !== action.payload.id);
    case 'edit':
      return state.map((t) => (t.id === action.payload.id ? { ...t, text: action.payload.text } : t));
    case 'clearCompleted':
      return state.filter((t) => !t.completed);
    case 'set':
      return action.payload.todos;
    default:
      return state;
  }
}

export default function App() {
  const [saved, setSaved] = useLocalStorage<Todo[]>(STORAGE_KEY, []);
  const [state, dispatch] = useReducer(reducer, saved);

  // keep localStorage in sync
  useEffect(() => {
    setSaved(state);
  }, [state, setSaved]);

  function handleAdd(text: string) {
    dispatch({ type: 'add', payload: { text } });
  }
  function handleToggle(id: string) {
    dispatch({ type: 'toggle', payload: { id } });
  }
  function handleDelete(id: string) {
    dispatch({ type: 'delete', payload: { id } });
  }
  function handleEdit(id: string, text: string) {
    dispatch({ type: 'edit', payload: { id, text } });
  }
  function handleClearCompleted() {
    dispatch({ type: 'clearCompleted' });
  }

  return (
    <div className="min-h-screen flex items-start justify-center p-6">
      <div className="w-full max-w-xl">
        <header className="mb-6">
          <h1 className="text-3xl font-bold">Todo — React + TypeScript + Tailwind</h1>
          {/* <p className="text-sm text-gray-500 mt-1">Lightweight, persisted to localStorage</p> */}
        </header>

        <section>
          <TodoInput onAdd={handleAdd} />
          <TodoList
            todos={state}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onEdit={handleEdit}
            onClearCompleted={handleClearCompleted}
          />
        </section>

        {/* <footer className="mt-6 text-xs text-gray-400 text-center">
          Built with ❤️ — editable & extendable
        </footer> */}
      </div>
    </div>
  );
}
