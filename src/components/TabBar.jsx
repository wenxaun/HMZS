// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Home, UserPlus, User } from 'lucide-react';

export function TabBar({
  currentPage,
  onNavigate
}) {
  const tabs = [{
    id: 'home',
    label: '首页',
    icon: Home
  }, {
    id: 'add-customer',
    label: '新增',
    icon: UserPlus
  }, {
    id: 'profile',
    label: '我的',
    icon: User
  }];
  return <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="flex justify-around items-center h-16 max-w-screen-sm mx-auto">
        {tabs.map(tab => {
        const Icon = tab.icon;
        const isActive = currentPage === tab.id;
        return <button key={tab.id} onClick={() => onNavigate(tab.id)} className={`flex flex-col items-center justify-center flex-1 h-full space-y-1 transition-colors ${isActive ? 'text-[#1E3A5F]' : 'text-gray-400'}`}>
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[#1E3A5F]' : 'stroke-gray-400'}`} />
              <span className={`text-xs font-medium ${isActive ? 'font-semibold' : ''}`}>
                {tab.label}
              </span>
            </button>;
      })}
      </div>
    </div>;
}