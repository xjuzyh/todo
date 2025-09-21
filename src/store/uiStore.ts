import { create } from 'zustand';

export type ViewType = 'today' | 'important' | 'tasks' | 'list' | string;

interface UIState {
  currentView: ViewType;
  setView: (view: ViewType) => void;
  lists: string[];
  addList: (name: string) => void;
  removeList: (name: string) => void;
}

export const useUIStore = create<UIState>((set, get) => ({
  currentView: 'today',
  lists: ['我的一天', '重要', '任务'],
  setView: (view) => set({ currentView: view }),
  addList: (name) => set(state => ({ lists: [...state.lists, name] })),
  removeList: (name) => set(state => ({ lists: state.lists.filter(l => l !== name) })),
}));
