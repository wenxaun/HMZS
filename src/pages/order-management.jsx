// @ts-ignore;
import React, { useState, useEffect } from 'react';
// @ts-ignore;
import { ArrowLeft, Search, X } from 'lucide-react';
// @ts-ignore;
import { Button, Input, useToast } from '@/components/ui';
// @ts-ignore;
import { safeGetItem } from '@/lib/utils';

import { OrderCard } from '@/components/OrderCard';
export default function OrderManagement(props) {
  const {
    $w
  } = props;
  const {
    toast
  } = useToast();
  const [searchKeyword, setSearchKeyword] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [refreshKey, setRefreshKey] = useState(0);
  const [showReminder, setShowReminder] = useState(false);
  const [pendingOrder, setPendingOrder] = useState(null);

  // Tab 配置
  const tabs = [{
    key: 'all',
    label: '全部',
    count: 0
  }, {
    key: 'smallDeposit',
    label: '小订待支付',
    count: 0
  }, {
    key: 'bigDeposit',
    label: '大定待支付',
    count: 0
  }, {
    key: 'pendingDelivery',
    label: '车辆待交付',
    count: 0
  }, {
    key: 'completed',
    label: '已完成',
    count: 0
  }];

  // 从客户卡片中读取有大定/小订进度的客户作为订单数据
  const loadOrdersFromCustomers = () => {
    try {
      // 读取客户数据
      const customers = JSON.parse(safeGetItem('customers') || '[]');
      // 读取跟进活动数据
      const followUps = JSON.parse(safeGetItem('followUps') || '[]');

      // 筛选出有大定或小订进度的客户
      const orderCustomers = customers.filter(customer => {
        const customerFollowUps = followUps.filter(f => f.customerId === customer.id);
        if (customerFollowUps.length === 0) return false;

        // 获取最新的跟进记录
        const latestFollowUp = customerFollowUps.sort((a, b) => new Date(b.followUpTime) - new Date(a.followUpTime))[0];

        // 判断是否为大定或小订阶段
        return latestFollowUp.followUpStage === '小订' || latestFollowUp.followUpStage === '大定';
      });

      // 将客户数据转换为订单格式
      const orders = orderCustomers.map(customer => {
        const customerFollowUps = followUps.filter(f => f.customerId === customer.id);
        const latestFollowUp = customerFollowUps.sort((a, b) => new Date(b.followUpTime) - new Date(a.followUpTime))[0];

        // 根据跟进阶段确定订单状态
        let orderStatus = 'smallDeposit';
        if (latestFollowUp.followUpStage === '大定') {
          orderStatus = 'bigDeposit';
        }
        return {
          id: `order_${customer.id}`,
          customerId: customer.id,
          customerName: customer.name,
          customerPhone: customer.phone,
          vehicle: customer.intentionCar || '未选择',
          vehicleConfig: customer.vehicleConfig || '',
          orderStatus: orderStatus,
          orderTime: latestFollowUp.followUpTime,
          depositAmount: orderStatus === 'bigDeposit' ? '¥10,000' : '¥1,000',
          consultant: customer.salesConsultant || '未知',
          storeName: customer.storeName || '特斯拉门店'
        };
      });
      return orders;
    } catch (error) {
      console.error('读取订单数据失败:', error);
      return [];
    }
  };
  const [orders, setOrders] = useState(loadOrdersFromCustomers);

  // 页面可见性变化时刷新数据
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        setOrders(loadOrdersFromCustomers());
        setRefreshKey(prev => prev + 1);
      }
    };
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', handleVisibilityChange);
    }

    // 初始加载时也刷新一次
    setOrders(loadOrdersFromCustomers());

    // 检查是否有待完善的订单
    const checkPendingOrders = () => {
      const currentOrders = loadOrdersFromCustomers();
      const pending = currentOrders.find(o => !o.vehicle || o.vehicle === '未选择');
      if (pending) {
        setPendingOrder(pending);
        setShowReminder(true);
      }
    };

    // 延迟检查，确保数据已加载
    const timer = setTimeout(checkPendingOrders, 500);
    return () => {
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', handleVisibilityChange);
      }
      clearTimeout(timer);
    };
  }, []);

  // 计算各状态订单数量
  const getTabCounts = () => {
    const counts = {
      all: orders.length,
      smallDeposit: orders.filter(o => o.orderStatus === 'smallDeposit').length,
      bigDeposit: orders.filter(o => o.orderStatus === 'bigDeposit').length,
      pendingDelivery: orders.filter(o => o.orderStatus === 'pendingDelivery').length,
      completed: orders.filter(o => o.orderStatus === 'completed').length
    };
    return counts;
  };
  const tabCounts = getTabCounts();

  // 过滤订单数据
  const filteredOrders = orders.filter(order => {
    // Tab 过滤
    if (activeTab !== 'all' && order.orderStatus !== activeTab) {
      return false;
    }

    // 搜索过滤（客户名称或电话后4位）
    if (searchKeyword) {
      const keyword = searchKeyword.toLowerCase();
      const nameMatch = order.customerName?.toLowerCase().includes(keyword);
      const phoneMatch = order.customerPhone && order.customerPhone.slice(-4).includes(keyword);
      if (!nameMatch && !phoneMatch) return false;
    }
    return true;
  });
  const handleBack = () => {
    $w.utils.navigateBack();
  };
  const handleOrderClick = order => {
    $w.utils.navigateTo({
      pageId: 'order-detail',
      params: {
        orderId: order.id,
        customerId: order.customerId
      }
    });
  };
  const handleReminderClick = () => {
    if (pendingOrder) {
      $w.utils.navigateTo({
        pageId: 'order-detail',
        params: {
          orderId: pendingOrder.id,
          customerId: pendingOrder.customerId
        }
      });
    }
    setShowReminder(false);
  };
  const handleReminderClose = () => {
    setShowReminder(false);
    toast({
      title: '提示',
      description: '您可以通过首页-常用功能-订单管理进入'
    });
  };
  return <div className="min-h-screen bg-gray-50 pb-20">
      {/* 顶部导航 */}
      <div className="bg-white px-4 py-3 flex items-center border-b border-gray-100 sticky top-0 z-10">
        <ArrowLeft className="w-5 h-5 mr-3 cursor-pointer text-gray-700" onClick={handleBack} />
        <h1 className="text-base font-semibold text-gray-900">订单管理</h1>
      </div>

      {/* 搜索区域 */}
      <div className="bg-white px-4 py-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input placeholder="搜索客户名称/电话后4位" value={searchKeyword} onChange={e => setSearchKeyword(e.target.value)} className="pl-10 bg-gray-50 border-gray-200" />
        </div>
      </div>

      {/* Tab 标签 */}
      <div className="bg-white px-4 py-2 flex items-center space-x-1 overflow-x-auto border-b border-gray-100">
        {tabs.map(tab => <button key={tab.key} onClick={() => setActiveTab(tab.key)} className={`flex items-center px-3 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${activeTab === tab.key ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
            {tab.label}
            <span className={`ml-1 px-1.5 py-0.5 rounded-full text-xs ${activeTab === tab.key ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'}`}>
              {tabCounts[tab.key]}
            </span>
          </button>)}
      </div>

      {/* 订单列表 */}
      <div className="px-4 py-3 space-y-3">
        {filteredOrders.length > 0 ? filteredOrders.map(order => <OrderCard key={`${order.id}-${refreshKey}`} order={order} onClick={handleOrderClick} />) : <div className="text-center py-10">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <p className="text-gray-500 text-sm">暂无订单数据</p>
            <p className="text-gray-400 text-xs mt-2">订单由客户卡片生成，请在客户管理中创建订单</p>
          </div>}
      </div>

      {/* 完善订单信息提醒 */}
      {showReminder && pendingOrder && <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center">
          <div className="bg-white rounded-t-2xl w-full max-w-md p-4 animate-slide-up">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">完善订单信息</h4>
                <p className="text-sm text-gray-500 mt-1">
                  订单「{pendingOrder.customerName}」的下定车型未填写，请完善订单信息
                </p>
              </div>
              <button onClick={handleReminderClose} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex space-x-3 mt-4">
              <Button variant="outline" className="flex-1" onClick={handleReminderClose}>
                稍后处理
              </Button>
              <Button className="flex-1 bg-red-500 hover:bg-red-600 text-white" onClick={handleReminderClick}>
                立即完善
              </Button>
            </div>
          </div>
        </div>}
    </div>;
}