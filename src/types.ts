// src/types.ts
export type Todo = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
};

export type State = Todo[];

export type Action =
  | { type: 'add'; payload: { text: string } }
  | { type: 'toggle'; payload: { id: string } }
  | { type: 'delete'; payload: { id: string } }
  | { type: 'edit'; payload: { id: string; text: string } }
  | { type: 'clearCompleted' }
  | { type: 'set'; payload: { todos: Todo[] } };
