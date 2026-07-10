// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Phone, Car, Clock, ChevronRight, User, MapPin } from 'lucide-react';

// 订单状态配置
const orderStatusConfig = {
  smallDeposit: {
    label: '小订待支付',
    color: '#F59E0B',
    bgColor: '#FEF3C7'
  },
  bigDeposit: {
    label: '大定待支付',
    color: '#F97316',
    bgColor: '#FFEDD5'
  },
  pendingDelivery: {
    label: '待交付',
    color: '#3B82F6',
    bgColor: '#DBEAFE'
  },
  completed: {
    label: '已完成',
    color: '#10B981',
    bgColor: '#D1FAE5'
  }
};

// 订单进度步骤
const OrderProgressSteps = ({
  status
}) => {
  const steps = [{
    key: 'smallDeposit',
    label: '小订'
  }, {
    key: 'bigDeposit',
    label: '大定'
  }, {
    key: 'pendingDelivery',
    label: '待交付'
  }, {
    key: 'completed',
    label: '完成'
  }];
  const statusOrder = ['smallDeposit', 'bigDeposit', 'pendingDelivery', 'completed'];
  const currentIndex = statusOrder.indexOf(status);
  return <div className="flex items-center justify-between px-3 py-2 bg-gray-50 rounded-lg">
      {steps.map((step, index) => {
      const isActive = index <= currentIndex;
      const isCurrent = index === currentIndex;
      const config = orderStatusConfig[step.key];
      return <React.Fragment key={step.key}>
            <div className="flex flex-col items-center">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium transition-all ${isActive ? 'text-white' : 'bg-gray-300 text-gray-500'}`} style={isActive ? {
            backgroundColor: config.color
          } : {}}>
                {index + 1}
              </div>
              <span className={`text-xs mt-1 ${isCurrent ? 'font-medium' : 'text-gray-500'}`} style={isCurrent ? {
            color: config.color
          } : {}}>
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && <div className={`flex-1 h-0.5 mx-2 ${index < currentIndex ? 'bg-green-500' : 'bg-gray-300'}`} />}
          </React.Fragment>;
    })}
    </div>;
};
export function OrderCard({
  order,
  onClick
}) {
  const {
    id,
    customerName,
    customerPhone,
    vehicle,
    orderStatus,
    orderTime,
    depositAmount,
    consultant
  } = order;
  const statusConfig = orderStatusConfig[orderStatus] || orderStatusConfig.smallDeposit;
  return <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow" onClick={() => onClick?.(order)}>
      {/* 订单头部 */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">{customerName || '未知客户'}</h4>
            <p className="text-xs text-gray-500 flex items-center">
              <Phone className="w-3 h-3 mr-1" />
              {customerPhone || '无电话'}
            </p>
          </div>
        </div>
        <div className="px-3 py-1 rounded-full text-xs font-medium" style={{
        backgroundColor: statusConfig.bgColor,
        color: statusConfig.color
      }}>
          {statusConfig.label}
        </div>
      </div>

      {/* 订单进度 */}
      <OrderProgressSteps status={orderStatus} />

      {/* 订单信息 */}
      <div className="mt-3 space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">下定车型</span>
          <span className="font-medium text-gray-900 flex items-center">
            <Car className="w-4 h-4 mr-1 text-gray-400" />
            {vehicle || '未选择'}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">订单金额</span>
          <span className="font-medium text-red-600">
            ¥{depositAmount ? depositAmount.toLocaleString() : '0'}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">下单时间</span>
          <span className="text-gray-700 flex items-center">
            <Clock className="w-4 h-4 mr-1 text-gray-400" />
            {orderTime || '未知'}
          </span>
        </div>
        {consultant && <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">销售顾问</span>
            <span className="text-gray-700">{consultant}</span>
          </div>}
      </div>

      {/* 底部箭头 */}
      <div className="mt-3 flex items-center justify-end text-gray-400">
        <ChevronRight className="w-5 h-5" />
      </div>
    </div>;
}