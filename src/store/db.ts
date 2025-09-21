import { contextBridge, ipcRenderer } from 'electron';

// 渲染进程安全暴露 API
import type { Todo } from '../types/todo';
contextBridge.exposeInMainWorld('db', {
  getTodos: (): Promise<Todo[]> => ipcRenderer.invoke('getTodos'),
  addTodo: (todo: Todo): Promise<boolean> => ipcRenderer.invoke('addTodo', todo),
  updateTodo: (todo: Todo): Promise<boolean> => ipcRenderer.invoke('updateTodo', todo),
  removeTodo: (id: string): Promise<boolean> => ipcRenderer.invoke('removeTodo', id),
});
