

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useTodoStore } from '../store/todoStore';
import DatePicker from '../components/DatePicker';
import type { Todo } from '../types/todo';
import { groupTodosByDate } from '../utils/groupTodosByDate';
import { useUIStore } from '../store/uiStore';

interface TodoListPageProps {
  selectedDay?: string;
}

const TodoListPage: React.FC<TodoListPageProps> = ({ selectedDay }) => {
  // 选择日期功能已由 props 传递
  const currentView = useUIStore(state => state.currentView);
  const { t } = useTranslation();
  const todos = useTodoStore(state => state.todos);
  const addTodo = useTodoStore(state => state.addTodo);
  const toggleTodo = useTodoStore(state => state.toggleTodo);
  const removeTodo = useTodoStore(state => state.removeTodo);
  const updateTodo = useTodoStore(state => state.updateTodo);

  const [input, setInput] = useState('');
  const [date, setDate] = useState(() => {
    const d = new Date();
    return d.toISOString().slice(0, 10);
  });
  const [editId, setEditId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [editDate, setEditDate] = useState('');
  const [important, setImportant] = useState(false);
  const [list, setList] = useState('我的一天');
  const lists = useUIStore(state => state.lists);

  return (
  <div className="w-full max-w-2xl flex flex-col items-center justify-center min-h-[80vh] mx-auto">
      {/* 顶部卡片提示，仅在当前视图无任务时显示 */}
      {(() => {
        const filteredTodos = todos.filter((todo: Todo) => {
          if (currentView === 'today' || currentView === '我的一天') {
            return todo.date === new Date().toISOString().slice(0, 10);
          }
          if (currentView === 'important' || currentView === '重要') {
            return todo.important;
          }
          if (currentView === 'tasks' || currentView === '任务') {
            return todo.list === '任务';
          }
          return todo.list === currentView;
        });
        return filteredTodos.length === 0 ? (
          <div className="w-full flex justify-center mb-8">
            <div className="bg-white/80 rounded-xl shadow-lg p-8 flex flex-col items-center max-w-md">
              <img src="https://cdn-icons-png.flaticon.com/512/2922/2922510.png" alt="calendar" className="w-16 h-16 mb-4" />
              <div className="font-bold text-xl mb-2">{t('focusDay') || '专注于你的一天'}</div>
              <div className="text-gray-600 text-sm mb-4">{t('focusDesc') || '使用“我的一天”完成任务，这是一个每天都会刷新的列表。'}</div>
              <button className="bg-gray-200 rounded px-4 py-2 text-gray-700 font-semibold">{t('addFirstTask') || '添加你的第一个任务'}</button>
            </div>
          </div>
        ) : null;
      })()}
  {/* 仅在“我的一天”视图下展示任务输入区 */}
  {currentView === '我的一天' && (
        <form
          className="w-full flex flex-col gap-2 mb-6 items-center justify-center bg-white/80 rounded-xl p-4 shadow"
          onSubmit={e => {
            e.preventDefault();
            if (input.trim()) {
              const today = new Date().toISOString().slice(0, 10);
              addTodo(input.trim(), today, important, list);
              setInput('');
              setImportant(false);
              setList(lists[0] || '我的一天');
            }
          }}
        >
          <div className="w-full flex gap-2 items-center">
            <input
              className="border rounded px-4 py-3 w-full text-lg shadow focus:outline-blue-400"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={t('addTask')}
            />
            <button type="submit" className="bg-blue-500 text-white px-6 py-3 rounded text-lg font-semibold shadow">
              + {t('add')}
            </button>
          </div>
          <div className="w-full flex gap-4 items-center mt-2">
            <label className="flex items-center gap-1 text-sm">
              <input type="checkbox" checked={important} onChange={e => setImportant(e.target.checked)} />
              <span className="text-yellow-600 font-semibold">{t('important') || '重要'}</span>
            </label>
            <select
              className="border rounded px-2 py-1 text-sm"
              value={list}
              onChange={e => setList(e.target.value)}
            >
              {lists.map((l: string) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
        </form>
      )}
      {/* 日期选择器右上角，仅在“任务”和“重要”视图下显示 */}
      <div className="w-full relative">
        {Object.entries(groupTodosByDate(
          todos.filter((todo: Todo) => {
            // “任务”界面始终分组所有 list === '任务' 的任务
            if (currentView === 'tasks' || currentView === '任务') {
              return todo.list === '任务';
            }
            // “重要”界面支持选择某天任务
            if (currentView === 'important' || currentView === '重要') {
              if (selectedDay) {
                return todo.important && todo.date === selectedDay;
              }
              return todo.important;
            }
            if (currentView === 'today' || currentView === '我的一天') {
              return todo.date === new Date().toISOString().slice(0, 10);
            }
            // 其他列表或自定义
            if (selectedDay) {
              return todo.list === currentView && todo.date === selectedDay;
            }
            return todo.list === currentView;
          })
        )).map(([day, dayTodos]) => (
          <div key={day} className="mb-6">
            <div className="font-bold text-blue-600 mb-2 text-base">{day}</div>
            <ul className="space-y-2">
              {dayTodos.map((todo: any) => (
                <li key={todo.id} className="flex items-center gap-2 bg-white/80 rounded shadow px-4 py-2">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                  />
                  {editId === todo.id ? (
                    <>
                      <input
                        className="border rounded px-2 py-1"
                        value={editText}
                        onChange={e => setEditText(e.target.value)}
                      />
                      <DatePicker value={editDate} onChange={setEditDate} />
                      <button
                        className="text-green-600 px-2"
                        onClick={() => {
                          updateTodo(todo.id, editText, editDate, todo.important, todo.list);
                          setEditId(null);
                        }}
                      >{t('save')}</button>
                      <button className="text-gray-500 px-2" onClick={() => setEditId(null)}>{t('cancel')}</button>
                    </>
                  ) : (
                    <>
                      <span className={todo.completed ? 'line-through' : ''}>{todo.text}</span>
                      <span className="text-xs text-gray-400 ml-2">{todo.date}</span>
                      {/* 五角星图标，点击标记为重要 */}
                      <button
                        className="px-2"
                        title={todo.important ? (t('important') || '重要') : (t('markImportant') || '标记为重要')}
                        onClick={() => updateTodo(todo.id, todo.text, todo.date, !todo.important, todo.list)}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill={todo.important ? '#facc15' : 'none'}
                          stroke="#facc15"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="w-5 h-5"
                        >
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      </button>
                      <button className="text-yellow-600 px-2" onClick={() => { setEditId(todo.id); setEditText(todo.text); setEditDate(todo.date); }}>{t('edit')}</button>
                      <button className="text-red-600 px-2" onClick={() => removeTodo(todo.id)}>{t('delete')}</button>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodoListPage;
