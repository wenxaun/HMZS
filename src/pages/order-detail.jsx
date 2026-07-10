// @ts-ignore;
import React, { useState, useEffect } from 'react';
// @ts-ignore;
import { ArrowLeft, ChevronRight, Phone, ChevronDown, Copy, FileText, ClipboardList, Package } from 'lucide-react';
// @ts-ignore;
import { useToast } from '@/components/ui';
// @ts-ignore;
import { safeGetItem } from '@/lib/utils';

export default function OrderDetail(props) {
  const {
    $w
  } = props;
  const {
    toast
  } = useToast();
  const [activeTab, setActiveTab] = useState('orderInfo');
  const [expandedSection, setExpandedSection] = useState(null);
  const [order, setOrder] = useState(null);

  // 订单状态配置
  const orderStatusConfig = {
    smallDeposit: {
      label: '小订待支付',
      bgColor: '#FEF3C7',
      textColor: '#92400E'
    },
    bigDeposit: {
      label: '大定待支付',
      bgColor: '#FEF3C7',
      textColor: '#92400E'
    },
    pendingDelivery: {
      label: '车辆待交付',
      bgColor: '#FEF3C7',
      textColor: '#92400E'
    },
    completed: {
      label: '已完成',
      bgColor: '#D1FAE5',
      textColor: '#065F46'
    }
  };

  // Tab 配置
  const tabs = [{
    key: 'orderInfo',
    label: '订单信息'
  }, {
    key: 'orderProgress',
    label: '订单进度'
  }, {
    key: 'batchProgress',
    label: '批售进度'
  }];

  // 折叠菜单配置
  const collapseSections = [{
    key: 'basicInfo',
    label: '基本信息',
    icon: FileText
  }, {
    key: 'productInfo',
    label: '商品信息',
    icon: Package
  }, {
    key: 'buyerInfo',
    label: '购车人信息',
    icon: FileText
  }, {
    key: 'registerInfo',
    label: '上牌人信息',
    icon: FileText
  }, {
    key: 'storeInfo',
    label: '门店信息',
    icon: FileText
  }, {
    key: 'otherInfo',
    label: '其他信息',
    icon: FileText
  }];

  // 加载订单数据
  useEffect(() => {
    const loadOrder = () => {
      try {
        // 从页面参数获取订单ID和客户ID
        const orderId = $w.page.dataset.params?.orderId;
        const customerId = $w.page.dataset.params?.customerId;

        // 读取客户数据
        const customers = JSON.parse(safeGetItem('customers') || '[]');
        const followUps = JSON.parse(safeGetItem('followUps') || '[]');

        // 查找对应客户
        const customer = customers.find(c => c.id === parseInt(customerId?.replace('order_', '')));
        if (customer) {
          // 获取该客户的最新跟进记录
          const customerFollowUps = followUps.filter(f => f.customerId === customer.id);
          const latestFollowUp = customerFollowUps.sort((a, b) => new Date(b.followUpTime) - new Date(a.followUpTime))[0];

          // 根据跟进阶段确定订单状态
          let orderStatus = 'smallDeposit';
          if (latestFollowUp?.followUpStage === '大定') {
            orderStatus = 'bigDeposit';
          }
          setOrder({
            id: orderId || `order_${customer.id}`,
            customerId: customer.id,
            customerName: customer.name,
            customerPhone: customer.phone,
            vehicle: customer.intentionCar || '未选择',
            vehicleConfig: customer.vehicleConfig || '',
            orderStatus: orderStatus,
            orderTime: latestFollowUp?.followUpTime || customer.createTime,
            depositAmount: orderStatus === 'bigDeposit' ? '¥10,000' : '¥1,000',
            consultant: customer.salesConsultant || '未知',
            storeName: customer.storeName || '特斯拉门店'
          });
        } else {
          // 如果没有找到客户，使用默认数据
          setOrder({
            id: orderId || 'ORD001',
            customerName: '未知客户',
            customerPhone: '暂无电话',
            vehicle: '未选择',
            vehicleConfig: '',
            orderStatus: 'smallDeposit',
            orderTime: '2024-01-15 10:30',
            depositAmount: '¥1,000',
            consultant: '未知',
            storeName: '特斯拉门店'
          });
        }
      } catch (error) {
        console.error('加载订单数据失败:', error);
      }
    };
    loadOrder();
  }, []);

  // 返回上一页
  const handleBack = () => {
    $w.utils.navigateBack();
  };

  // 复制车型配置
  const handleCopyConfig = () => {
    if (order?.vehicleConfig) {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        navigator.clipboard.writeText(order.vehicleConfig).then(() => {
          toast({
            title: '复制成功',
            description: '车型配置已复制到剪贴板'
          });
        }).catch(() => {
          toast({
            title: '复制失败',
            description: '请手动复制车型配置'
          });
        });
      } else {
        toast({
          title: '复制失败',
          description: '当前环境不支持复制功能'
        });
      }
    }
  };

  // 拨打电话
  const handleCall = () => {
    if (order?.customerPhone && typeof window !== 'undefined') {
      window.location.href = `tel:${order.customerPhone}`;
    }
  };

  // 切换折叠
  const toggleSection = key => {
    setExpandedSection(expandedSection === key ? null : key);
  };
  if (!order) {
    return <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-gray-500">加载中...</div>
      </div>;
  }
  const statusConfig = orderStatusConfig[order.orderStatus] || orderStatusConfig.smallDeposit;
  return <div className="min-h-screen bg-white">
      {/* 顶部导航栏 */}
      <div className="sticky top-0 bg-white z-50 border-b border-gray-100">
        <div className="flex items-center justify-between px-4 h-14">
          <button onClick={handleBack} className="p-2 -ml-2">
            <ArrowLeft className="w-6 h-6 text-gray-900" />
          </button>
          <h1 className="text-lg font-bold text-gray-900 absolute left-1/2 transform -translate-x-1/2">
            订单详情
          </h1>
          <button className="text-gray-900 font-medium text-sm">
            操作日志
          </button>
        </div>
      </div>

      {/* 客户&订单状态头部区 */}
      <div className="px-4 py-4 border-b border-gray-100">
        {/* 第一行：客户姓名 + 箭头 + 状态标签 */}
        <div className="flex items-center space-x-2 mb-3">
          <span className="text-xl font-bold text-gray-900">{order.customerName}</span>
          <div className="w-6 h-6 rounded-full bg-red-500 flex items-center justify-center">
            <ChevronRight className="w-4 h-4 text-white" />
          </div>
          <span className="px-3 py-1 rounded-full text-sm font-medium" style={{
          backgroundColor: statusConfig.bgColor,
          color: statusConfig.textColor
        }}>
            {statusConfig.label}
          </span>
        </div>
        {/* 第二行：电话 + 图标 + 订单创建时间 */}
        <div className="flex items-center space-x-4 text-sm text-gray-600">
          <span>{order.customerPhone}</span>
          <button onClick={handleCall} className="flex items-center space-x-1 text-red-500">
            <Phone className="w-4 h-4" />
          </button>
          <span className="text-gray-400">|</span>
          <span className="text-gray-500">{order.orderTime}</span>
        </div>
      </div>

      {/* 车型配置卡片区 */}
      <div className="px-4 py-4 border-b border-gray-100">
        <div className="bg-gray-50 rounded-xl p-4">
          <div className="pr-16">
            <p className="text-base font-medium text-gray-900 mb-1">{order.vehicle}</p>
            <p className="text-sm text-gray-500 leading-relaxed">{order.vehicleConfig}</p>
          </div>
          <button onClick={handleCopyConfig} className="absolute top-4 right-4 text-red-500 text-sm font-medium flex items-center space-x-1">
            <Copy className="w-4 h-4" />
            <span>复制</span>
          </button>
        </div>
      </div>

      {/* 多Tab标签栏 */}
      <div className="px-4 border-b border-gray-200">
        <div className="flex">
          {tabs.map(tab => <button key={tab.key} onClick={() => setActiveTab(tab.key)} className={`flex-1 py-3 text-sm font-medium text-center relative transition-colors ${activeTab === tab.key ? 'text-gray-900 font-bold' : 'text-gray-500'}`}>
              {tab.label}
              {activeTab === tab.key && <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-12 h-0.5 bg-orange-500 rounded-full" />}
            </button>)}
        </div>
      </div>

      {/* 折叠菜单内容区 */}
      <div className="px-4 py-2">
        {collapseSections.map((section, index) => {
        const Icon = section.icon;
        const isExpanded = expandedSection === section.key;
        return <div key={section.key}>
              <button onClick={() => toggleSection(section.key)} className="w-full flex items-center justify-between py-4 border-b border-gray-100">
                <div className="flex items-center space-x-3">
                  <Icon className="w-5 h-5 text-gray-400" />
                  <span className="text-base text-gray-900 font-medium">{section.label}</span>
                </div>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
              </button>
              {/* 折叠内容 - 目前全部收起 */}
              {isExpanded && <div className="py-4 px-2 bg-gray-50">
                  <p className="text-sm text-gray-500">
                    {section.label}详细内容...
                  </p>
                </div>}
            </div>;
      })}
      </div>

      {/* 底部留白 */}
      <div className="h-20" />
    </div>;
}