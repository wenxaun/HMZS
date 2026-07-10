// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Users, FileText, Car } from 'lucide-react';

const quickActions = [{
  id: 1,
  title: '客户管理',
  icon: Users
}, {
  id: 2,
  title: '订单管理',
  icon: FileText
}, {
  id: 3,
  title: '试驾管理',
  icon: Car
}];
export function QuickAction({
  action,
  onClick
}) {
  const Icon = action.icon;
  return <div onClick={() => onClick?.(action)} className="flex flex-col items-center justify-center space-y-2 cursor-pointer hover:opacity-70 transition-opacity px-2">
      <Icon className="w-7 h-7 text-gray-700" />
      <span className="text-xs font-medium text-gray-700 whitespace-nowrap">{action.title}</span>
    </div>;
}
export function QuickActionGrid({
  actions,
  onActionClick
}) {
  const displayActions = actions || quickActions;
  return <div className="flex justify-around items-center py-3">
      {displayActions.map(action => <QuickAction key={action.id} action={action} onClick={onActionClick} />)}
    </div>;
}