// @ts-ignore;
import React, { useState, useEffect } from 'react';
// @ts-ignore;
import { ArrowLeft, Phone, Calendar, Car } from 'lucide-react';

export function CustomerCard({
  customer,
  onClick
}) {
  const [followUpStatus, setFollowUpStatus] = useState('待跟进');

  // 组件挂载时从 localStorage 读取最新的跟进状态
  useEffect(() => {
    try {
      const followUps = JSON.parse(localStorage.getItem('followUps') || '[]');
      const customerFollowUps = followUps.filter(f => f.customerId === customer.id);
      if (customerFollowUps.length > 0) {
        // 获取最新的跟进记录
        const latestFollowUp = customerFollowUps.sort((a, b) => new Date(b.followUpTime) - new Date(a.followUpTime))[0];

        // 根据跟进结果确定状态
        if (latestFollowUp.followUpResult === '战败') {
          setFollowUpStatus('战败');
        } else if (latestFollowUp.followUpResult === '次日') {
          setFollowUpStatus('跟进中');
        } else {
          // 继续跟进
          setFollowUpStatus('跟进中');
        }
      } else {
        setFollowUpStatus('待跟进');
      }
    } catch (error) {
      console.error('读取跟进状态失败:', error);
      setFollowUpStatus('待跟进');
    }
  }, [customer.id]);
  const getLevelColor = level => {
    const colors = {
      'A': 'bg-red-500',
      'B': 'bg-orange-500',
      'C': 'bg-yellow-500',
      'D': 'bg-gray-400'
    };
    return colors[level] || 'bg-gray-400';
  };
  const getLevelTextColor = level => {
    const colors = {
      'A': 'text-red-500',
      'B': 'text-orange-500',
      'C': 'text-yellow-500',
      'D': 'text-gray-400'
    };
    return colors[level] || 'text-gray-400';
  };

  // 根据状态获取背景颜色
  const getStatusColor = status => {
    if (status === '跟进中') return 'bg-yellow-500';
    if (status === '战败') return 'bg-gray-500';
    return 'bg-gray-400'; // 待跟进
  };
  return <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 mb-3 active:bg-gray-50" onClick={onClick}>
      {/* 客户名称和等级 */}
      <div className="flex items-center mb-3">
        <div className="flex items-center flex-1">
          {/* 客户等级矩形 - 与详情页保持一致 */}
          <div className="flex rounded overflow-hidden mr-2">
            <div className={`${getLevelColor(customer.level)} text-white px-2 py-1 text-xs font-medium`}>
              客户
            </div>
            <div className={`bg-white ${getLevelTextColor(customer.level)} px-2 py-1 text-xs font-bold border ${getLevelTextColor(customer.level)} border-l-0`}>
              {customer.level || 'C'}
            </div>
          </div>
          {/* 跟进状态 - 与详情页保持一致 */}
          <div className={`${getStatusColor(followUpStatus)} text-white px-2 py-1 rounded text-xs`}>
            {followUpStatus}
          </div>
        </div>
      </div>

      {/* 客户信息 */}
      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex items-center">
          <Phone className="w-4 h-4 mr-2 text-gray-400" />
          <span>{customer.phone || '暂无电话'}</span>
        </div>
        <div className="flex items-center">
          <Calendar className="w-4 h-4 mr-2 text-gray-400" />
          <span>创建时间: {customer.createTime || '2024-01-01'}</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <span className="text-gray-500 mr-2">销售顾问:</span>
            <span>{customer.salesConsultant || '张三'}</span>
          </div>
          <div className="flex items-center">
            <Calendar className="w-4 h-4 mr-1 text-gray-400" />
            <span>{customer.nextFollowUp || '暂无跟进'}</span>
          </div>
        </div>
        <div className="flex items-center">
          <Car className="w-4 h-4 mr-2 text-gray-400" />
          <span>意向车型: {customer.intentionCar || '暂无'}</span>
        </div>
      </div>
    </div>;
}