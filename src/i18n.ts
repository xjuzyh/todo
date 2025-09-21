import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      taskList: 'Task List',
      demoTask: 'Demo Task',
  addTask: 'Add a new task...',
  add: 'Add',
  edit: 'Edit',
  save: 'Save',
  cancel: 'Cancel',
  delete: 'Delete',
  focusDay: 'Focus on your day',
  focusDesc: 'Use "My Day" to complete tasks. This is a list that refreshes every day.',
  addFirstTask: 'Add your first task',
    },
  },
  zh: {
    translation: {
      taskList: '任务列表',
      demoTask: '示例任务',
  addTask: '添加新任务...',
  add: '添加',
  edit: '编辑',
  save: '保存',
  cancel: '取消',
  delete: '删除',
  focusDay: '专注于你的一天',
  focusDesc: '使用“我的一天”完成任务，这是一个每天都会刷新的列表。',
  addFirstTask: '添加你的第一个任务',
    },
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'zh',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
