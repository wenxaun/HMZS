// @ts-ignore;
import React, { useState, useEffect } from 'react';
// @ts-ignore;
import { ArrowLeft, Search, SlidersHorizontal, UserCheck, Car, FileCheck } from 'lucide-react';
// @ts-ignore;
import { Button, Input, Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui';
// @ts-ignore;
import { safeGetItem } from '@/lib/utils';

import { CustomerCard } from '@/components/CustomerCard';
export default function CustomerManagement(props) {
  const {
    $w
  } = props;
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('全部客户');
  const [activeFilter, setActiveFilter] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  // 读取客户数据
  const loadCustomers = () => {
    try {
      const savedCustomers = JSON.parse(safeGetItem('customers') || '[]');
      return savedCustomers;
    } catch (error) {
      console.error('读取客户数据失败:', error);
      return [];
    }
  };
  const [customers, setCustomers] = useState(loadCustomers);

  // 页面可见性变化时刷新数据
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        // 页面重新可见时，刷新客户数据
        setCustomers(loadCustomers());
        setRefreshKey(prev => prev + 1); // 强制刷新 CustomerCard 组件
      }
    };
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', handleVisibilityChange);
    }

    // 初始加载时也刷新一次
    setCustomers(loadCustomers());
    return () => {
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', handleVisibilityChange);
      }
    };
  }, []);
  const customerLevels = ['全部客户', '客户A', '客户B', '客户C', '客户D'];

  // 计算快捷筛选数量
  const quickFilters = [{
    key: 'appointed',
    label: '已预约',
    count: customers.filter(c => c.nextFollowUp).length
  }, {
    key: 'testDrive',
    label: '已试驾',
    count: 8
  }, {
    key: 'deposit',
    label: '已大定',
    count: 5
  }];
  const handleBack = () => {
    $w.utils.navigateBack();
  };
  const handleTransfer = () => {
    // 保留位置，暂不跳转
    console.log('转移功能待实现');
  };
  const handleAddCustomer = () => {
    $w.utils.navigateTo({
      pageId: 'add-customer',
      params: {}
    });
  };
  const handleFilter = () => {
    $w.utils.navigateTo({
      pageId: 'customer-filter',
      params: {}
    });
  };
  const handleCustomerClick = customer => {
    $w.utils.navigateTo({
      pageId: 'customer-detail',
      params: {
        customerId: customer.id
      }
    });
  };
  const toggleFilter = key => {
    setActiveFilter(activeFilter === key ? null : key);
  };

  // 过滤客户数据
  const filteredCustomers = customers.filter(customer => {
    // 搜索过滤（名称或电话后4位）
    if (searchKeyword) {
      const keyword = searchKeyword.toLowerCase();
      const nameMatch = customer.name?.toLowerCase().includes(keyword);
      const phoneMatch = customer.phone && customer.phone.slice(-4).includes(keyword);
      if (!nameMatch && !phoneMatch) return false;
    }

    // 客户等级过滤
    if (selectedLevel !== '全部客户') {
      const levelMap = {
        '客户A': 'A',
        '客户B': 'B',
        '客户C': 'C',
        '客户D': 'D'
      };
      const targetLevel = levelMap[selectedLevel];
      if (customer.level !== targetLevel) return false;
    }

    // 快捷筛选过滤
    if (activeFilter === 'appointed' && !customer.nextFollowUp) return false;
    if (activeFilter === 'testDrive') {
      // 这里需要根据实际数据判断是否已试驾
      // 暂时返回 true，后续可以根据实际字段判断
    }
    if (activeFilter === 'deposit') {
      // 这里需要根据实际数据判断是否已大定
      // 暂时返回 true，后续可以根据实际字段判断
    }
    return true;
  });
  return <div className="min-h-screen bg-gray-50">
      {/* 顶部导航 */}
      <div className="bg-white px-4 py-3 flex items-center justify-between border-b border-gray-100 sticky top-0 z-10">
        <div className="flex items-center">
          <ArrowLeft className="w-5 h-5 mr-3 cursor-pointer text-gray-700" onClick={handleBack} />
          <h1 className="text-base font-semibold text-gray-900">客户管理</h1>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={handleTransfer} className="text-sm">
            转移
          </Button>
          <Button size="sm" onClick={handleAddCustomer} className="bg-red-500 hover:bg-red-600 text-white text-sm">
            新增
          </Button>
        </div>
      </div>

      {/* 搜索和筛选 */}
      <div className="bg-white px-4 py-3 flex items-center space-x-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input placeholder="搜索客户名称/电话后4位" value={searchKeyword} onChange={e => setSearchKeyword(e.target.value)} className="pl-10 bg-gray-50 border-gray-200" />
        </div>
        <Button variant="outline" size="icon" onClick={handleFilter} className="w-10 h-10">
          <SlidersHorizontal className="w-4 h-4" />
        </Button>
      </div>

      {/* 快捷筛选 */}
      <div className="bg-white px-4 py-3 flex items-center justify-around border-b border-gray-100">
        {quickFilters.map(filter => <div key={filter.key} className="flex flex-col items-center cursor-pointer" onClick={() => toggleFilter(filter.key)}>
            <span className={`text-lg font-bold ${activeFilter === filter.key ? 'text-red-600' : 'text-gray-900'}`}>
              {filter.count}
            </span>
            <span className={`text-xs px-3 py-1 rounded-full mt-1 ${activeFilter === filter.key ? 'bg-pink-100 text-red-600' : 'bg-gray-100 text-gray-700'}`}>
              {filter.label}
            </span>
          </div>)}
      </div>

      {/* 客户列表 */}
      <div className="px-4 py-3">
        {filteredCustomers.length > 0 ? filteredCustomers.map(customer => <CustomerCard key={`${customer.id}-${refreshKey}`} customer={customer} onClick={() => handleCustomerClick(customer)} />) : <div className="text-center py-10 text-gray-500">
            暂无客户数据
          </div>}
      </div>
    </div>;
}