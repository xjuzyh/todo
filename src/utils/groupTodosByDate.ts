import type { Todo } from '../types/todo';

export function groupTodosByDate(todos: Todo[]): Record<string, Todo[]> {
  return todos.reduce((acc, todo) => {
    if (!acc[todo.date]) acc[todo.date] = [];
    acc[todo.date].push(todo);
    return acc;
  }, {} as Record<string, Todo[]>);
}
