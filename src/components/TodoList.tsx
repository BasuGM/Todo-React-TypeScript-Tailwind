// src/components/TodoList.tsx
import React from 'react';
import type { Todo } from '../types';
import TodoItem from './TodoItem';

type Props = {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
  onClearCompleted: () => void;
};

export default function TodoList({ todos, onToggle, onDelete, onEdit, onClearCompleted }: Props) {
  const remaining = todos.filter((t) => !t.completed).length;

  return (
    <div className="mt-6 bg-white shadow-sm rounded-md p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold">Tasks</h3>
        <div className="text-sm text-gray-500">{remaining} remaining</div>
      </div>

      {todos.length === 0 ? (
        <div className="text-gray-500 py-6 text-center">No tasks yet — add one above.</div>
      ) : (
        <ul className="space-y-2">
          {todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />
          ))}
        </ul>
      )}

      {todos.some((t) => t.completed) && (
        <div className="mt-4 border-t pt-3 flex justify-end">
          <button
            onClick={onClearCompleted}
            className="text-sm text-red-600 hover:underline"
          >
            Clear completed
          </button>
        </div>
      )}
    </div>
  );
}
