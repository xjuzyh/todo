import React from 'react';
import { useTranslation } from 'react-i18next';
import TodoListPage from './pages/TodoListPage';


import Sidebar from './components/Sidebar';

function App() {
  const { i18n, t } = useTranslation();
  const [selectedDay, setSelectedDay] = React.useState('');
  const [showDatePicker, setShowDatePicker] = React.useState(false);
  const today = new Date();
  const dayStr = today.toLocaleDateString(i18n.language === 'zh' ? 'zh-CN' : 'en-US', {
    year: 'numeric', month: 'long', day: 'numeric', weekday: 'long'
  });
  return (
    <div className="min-h-screen flex bg-gradient-to-br from-blue-200 via-blue-100 to-pink-100 text-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-64">
        <header className="flex justify-between items-center p-6 pb-2 relative">
          <div>
            <h1 className="text-3xl font-bold mb-1">{i18n.language === 'zh' ? '我的一天' : 'My Day'}</h1>
            <div className="text-gray-500 text-base">{dayStr}</div>
          </div>
          <div className="flex items-center gap-4 absolute right-6 top-6">
            {/* 日期选择器，精简显示，仅展示月日，点击弹窗 */}
            <button
              className="border rounded px-2 py-1 text-sm bg-white hover:bg-gray-100"
              onClick={() => setShowDatePicker(true)}
              title={t('selectDay') || '选择日期'}
            >
              {selectedDay
                ? (() => { const d = new Date(selectedDay); return `${d.getMonth() + 1}/${d.getDate()}` })()
                : (t('pickDate') || '选择日期')}
            </button>
            {showDatePicker && (
              <>
                <div
                  className="fixed inset-0 bg-black bg-opacity-10 z-40"
                  onClick={() => setShowDatePicker(false)}
                />
                <div className="fixed top-16 right-8 z-50 bg-white shadow-lg rounded p-4 flex flex-col items-center">
                  <input
                    type="date"
                    className="border rounded px-2 py-1 text-sm"
                    value={selectedDay}
                    onChange={e => { setSelectedDay(e.target.value); setShowDatePicker(false); }}
                    autoFocus
                  />
                  <button className="mt-2 text-gray-500 text-xs" onClick={() => setShowDatePicker(false)}>{t('cancel') || '取消'}</button>
                </div>
              </>
            )}
            <select
              value={i18n.language}
              onChange={e => i18n.changeLanguage(e.target.value)}
              className="border rounded px-2 py-1"
            >
              <option value="zh">中文</option>
              <option value="en">English</option>
            </select>
          </div>
        </header>
        <main className="flex-1 flex flex-col items-center justify-center">
          <div className="w-full flex justify-center">
            <TodoListPage selectedDay={selectedDay} />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
