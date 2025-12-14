// src/components/TodoItem.tsx
import React, { useState } from 'react';
import type { Todo } from '../types';

type Props = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: Props) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  function saveEdit() {
    const trimmed = text.trim();
    if (!trimmed) {
      // if empty after edit, delete
      onDelete(todo.id);
    } else {
      onEdit(todo.id, trimmed);
    }
    setEditing(false);
  }

  return (
    <li className="flex items-center gap-3 py-2">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="w-4 h-4 rounded focus:ring-2 focus:ring-blue-400"
      />

      <div className="flex-1">
        {!editing ? (
          <div
            className={`flex items-center justify-between gap-3 ${
              todo.completed ? 'opacity-60 line-through' : ''
            }`}
          >
            <span>{todo.text}</span>
            <small className="text-xs text-gray-400">
              {new Date(todo.createdAt).toLocaleString()}
            </small>
          </div>
        ) : (
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={saveEdit}
            onKeyDown={(e) => {
              if (e.key === 'Enter') saveEdit();
              if (e.key === 'Escape') {
                setText(todo.text);
                setEditing(false);
              }
            }}
            autoFocus
            className="w-full px-2 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        )}
      </div>

      <div className="flex items-center gap-2">
        {!editing && (
          <button
            onClick={() => setEditing(true)}
            className="text-sm px-2 py-1 rounded hover:bg-gray-100"
            aria-label={`Edit ${todo.text}`}
          >
            Edit
          </button>
        )}
        <button
          onClick={() => onDelete(todo.id)}
          className="text-sm px-2 py-1 rounded text-red-600 hover:bg-red-50"
          aria-label={`Delete ${todo.text}`}
        >
          Delete
        </button>
      </div>
    </li>
  );
}
