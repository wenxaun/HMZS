// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { MessageSquare, UserCheck, FileText, Calendar } from 'lucide-react';

const todoItems = [{
  id: 1,
  type: '沟通',
  title: '客户沟通',
  icon: MessageSquare,
  count: 5
}, {
  id: 2,
  type: '跟进',
  title: '客户跟进',
  icon: UserCheck,
  count: 3
}, {
  id: 3,
  type: '订单',
  title: '订单任务',
  icon: FileText,
  count: 2
}, {
  id: 4,
  type: '预约',
  title: '预约管理',
  icon: Calendar,
  count: 4
}];
export function TodoItem({
  item,
  onClick
}) {
  const Icon = item.icon;
  const count = item.count || 0;
  return <div onClick={() => onClick?.(item)} className="flex flex-col items-center justify-center space-y-2 px-3 py-4 cursor-pointer hover:bg-gray-50 rounded-lg transition-colors flex-1 border-r border-gray-100 last:border-r-0">
      <Icon className="w-6 h-6 text-gray-700" />
      <span className="text-sm font-bold text-gray-900">{item.title}</span>
      <span className="text-xs text-gray-500">今日{count}</span>
    </div>;
}
export function TodoList({
  items,
  onItemClick
}) {
  const displayItems = items || todoItems;
  return <div className="flex items-stretch -mx-3">
      {displayItems.map(item => <TodoItem key={item.id} item={item} onClick={onItemClick} />)}
    </div>;
}