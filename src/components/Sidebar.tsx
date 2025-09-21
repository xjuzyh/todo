
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useUIStore } from '../store/uiStore';

const Sidebar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lists = useUIStore(state => state.lists);
  const currentView = useUIStore(state => state.currentView);
  const setView = useUIStore(state => state.setView);
  const addList = useUIStore(state => state.addList);
  const removeList = useUIStore(state => state.removeList);
  const [showInput, setShowInput] = useState(false);
  const [newList, setNewList] = useState('');

  return (
    <aside className="w-64 bg-white h-screen shadow flex flex-col p-4 border-r fixed left-0 top-0 bottom-0">
      <div className="flex items-center gap-3 mb-6">
        <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="avatar" className="w-12 h-12 rounded-full" />
        <div>
          <div className="font-bold">zhaoyaohui</div>
          <div className="text-xs text-gray-500">435095614@qq.com</div>
        </div>
      </div>
      <input className="border rounded px-2 py-1 mb-4" placeholder={i18n.language === 'zh' ? '搜索' : 'Search'} />
      <nav className="flex-1">
        <ul className="space-y-2">
          {lists.map(list => (
            <li
              key={list}
              className={
                'px-3 py-2 rounded cursor-pointer flex items-center justify-between group ' +
                (currentView === list ? 'font-semibold text-blue-600 bg-blue-50' : 'text-gray-700 hover:bg-gray-100')
              }
            >
              <span onClick={() => setView(list)} className="flex-1 select-none">
                {list}
              </span>
              {/* 仅允许删除自定义列表，系统默认项不允许删除 */}
              {['我的一天', '重要', '任务'].includes(list) ? null : (
                <button
                  className="ml-2 text-gray-400 hover:text-red-500 px-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                  title={i18n.language === 'zh' ? '删除列表' : 'Delete list'}
                  onClick={e => {
                    e.stopPropagation();
                    removeList(list);
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                    <path fillRule="evenodd" d="M6.5 6a.5.5 0 01.5.5V14a.5.5 0 001 0V6.5a.5.5 0 011 0V14a.5.5 0 001 0V6.5a.5.5 0 011 0V14a.5.5 0 001 0V6.5a.5.5 0 01.5-.5h-7a.5.5 0 01.5-.5zm2.5-3a2 2 0 00-2 2v1h6V5a2 2 0 00-2-2H9zM4 5v1h12V5a2 2 0 00-2-2H6a2 2 0 00-2 2zm1 2v9a2 2 0 002 2h6a2 2 0 002-2V7H5z" clipRule="evenodd" />
                  </svg>
                </button>
              )}
            </li>
          ))}
        </ul>
      </nav>
      {showInput ? (
        <div className="mt-4 flex gap-2">
          <input
            className="border rounded px-2 py-1 flex-1"
            value={newList}
            onChange={e => setNewList(e.target.value)}
            placeholder={i18n.language === 'zh' ? '新列表名称' : 'New list name'}
          />
          <button
            className="bg-blue-500 text-white px-3 py-1 rounded"
            onClick={() => {
              if (newList.trim()) {
                addList(newList.trim());
                setNewList('');
                setShowInput(false);
              }
            }}
          >{i18n.language === 'zh' ? '添加' : 'Add'}</button>
          <button className="text-gray-500 px-2" onClick={() => setShowInput(false)}>{i18n.language === 'zh' ? '取消' : 'Cancel'}</button>
        </div>
      ) : (
        <button className="mt-4 border rounded px-3 py-2 text-gray-600 hover:bg-gray-100" onClick={() => setShowInput(true)}>
          {i18n.language === 'zh' ? '新建列表' : 'New List'}
        </button>
      )}
    </aside>
  );
};

export default Sidebar;
