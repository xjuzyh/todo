import { create } from 'zustand';
import type { Todo } from '../types/todo';


interface TodoState {
  todos: Todo[];
  addTodo: (text: string, date: string, important: boolean, list: string) => void;
  toggleTodo: (id: string) => void;
  removeTodo: (id: string) => void;
  updateTodo: (id: string, text: string, date: string, important: boolean, list: string) => void;
}

export const useTodoStore = create<TodoState>((set, get) => ({
  todos: [],
  addTodo: (text, date, important, list) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
      date,
      important,
      list,
    };
    set(state => ({ todos: [...state.todos, newTodo] }));
  },
  toggleTodo: (id) => {
    set(state => ({
      todos: state.todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      ),
    }));
  },
  removeTodo: (id) => {
    set(state => ({ todos: state.todos.filter(todo => todo.id !== id) }));
  },
  updateTodo: (id, text, date, important, list) => {
    set(state => ({
      todos: state.todos.map(todo =>
        todo.id === id ? { ...todo, text, date, important, list } : todo
      ),
    }));
  },
}));
