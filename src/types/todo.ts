export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  date: string; // yyyy-MM-dd
  important: boolean;
  list: string; // 归属列表，如 '我的一天'、'重要'、'任务'、自定义
}
