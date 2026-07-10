// @ts-ignore;
import React, { useState, useEffect } from 'react';
// @ts-ignore;
import { ArrowLeft, Phone, Calendar, Car, Edit2 } from 'lucide-react';
// @ts-ignore;
import { Button } from '@/components/ui';
// @ts-ignore;
import { safeGetItem } from '@/lib/utils';

export default function CustomerDetail(props) {
  const {
    $w
  } = props;
  const customerId = $w.page.dataset.params.customerId;
  const [activeTab, setActiveTab] = useState(0);
  const [refreshKey, setRefreshKey] = useState(0);

  // 从 localStorage 读取客户数据，保持与列表页一致
  const [customer, setCustomer] = useState(() => {
    try {
      const customers = JSON.parse(safeGetItem('customers') || '[]');
      const foundCustomer = customers.find(c => c.id === parseInt(customerId));
      return foundCustomer || {
        id: customerId,
        name: '未知客户',
        gender: '',
        level: 'C',
        status: '待跟进',
        phone: '暂无电话',
        createTime: '2024-01-01',
        salesConsultant: '未知',
        nextFollowUp: '暂无',
        intentionCar: '暂无',
        sourceChannel: '未知'
      };
    } catch (error) {
      console.error('读取客户数据失败:', error);
      return {
        id: customerId,
        name: '未知客户',
        gender: '',
        level: 'C',
        status: '待跟进',
        phone: '暂无电话',
        createTime: '2024-01-01',
        salesConsultant: '未知',
        nextFollowUp: '暂无',
        intentionCar: '暂无',
        sourceChannel: '未知'
      };
    }
  });
  const followUpStages = ['沟通', '预约', '试驾', '小订', '大定', '战败'];

  // 从 localStorage 读取跟进活动，计算当前阶段
  const getCurrentStage = () => {
    try {
      const followUps = JSON.parse(safeGetItem('followUps') || '[]');
      const customerFollowUps = followUps.filter(f => f.customerId === parseInt(customerId));
      if (customerFollowUps.length === 0) {
        return -1; // 没有跟进活动
      }

      // 获取最新的跟进记录
      const latestFollowUp = customerFollowUps.sort((a, b) => new Date(b.followUpTime) - new Date(a.followUpTime))[0];

      // 根据跟进阶段确定当前阶段索引
      const stageIndex = followUpStages.indexOf(latestFollowUp.followUpStage);
      return stageIndex >= 0 ? stageIndex : -1;
    } catch (error) {
      console.error('读取跟进活动失败:', error);
      return -1;
    }
  };
  const currentStage = getCurrentStage();
  const getStageStatus = index => {
    if (currentStage === -1) return 'pending'; // 没有跟进活动，全部未开始
    if (index < currentStage) return 'completed'; // 已完成
    if (index === currentStage) return 'active'; // 当前进行中
    return 'pending'; // 未开始
  };
  const getStageColor = status => {
    if (status === 'completed' || status === 'active') return 'red';
    return 'gray';
  };
  const handleBack = () => {
    $w.utils.navigateBack();
  };
  const handleTestDrive = () => {
    // 跳转到预约试驾页面
    $w.utils.navigateTo({
      pageId: 'test-drive-booking',
      params: {
        customerId: customerId
      }
    });
  };
  const handleFollowUp = () => {
    // 跳转到创建跟进活动页面
    $w.utils.navigateTo({
      pageId: 'create-follow-up',
      params: {
        customerId: customerId
      }
    });
  };
  const handleAssign = () => {
    console.log('分配功能');
  };

  // 获取客户等级对应的颜色
  const getLevelColor = level => {
    const colors = {
      'A': 'bg-red-500',
      'B': 'bg-orange-500',
      'C': 'bg-yellow-500',
      'D': 'bg-green-500'
    };
    return colors[level] || 'bg-gray-500';
  };

  // 渲染跟进活动时间轴列表
  const renderFollowUpTimeline = () => {
    try {
      const followUps = JSON.parse(safeGetItem('followUps') || '[]');
      const customerFollowUps = followUps.filter(f => f.customerId === parseInt(customerId));
      if (customerFollowUps.length === 0) {
        return null;
      }

      // 按日期降序排列，最新的在最上面
      const sortedFollowUps = customerFollowUps.sort((a, b) => new Date(b.followUpTime) - new Date(a.followUpTime));
      return sortedFollowUps.map((followUp, index) => {
        const isManual = followUp.followUpMethod !== '系统自动';
        return <div key={index} className="relative pl-6 pb-6 last:pb-0">
            {/* 左侧纵向灰色细实线 */}
            <div className="absolute left-[7px] top-2 bottom-0 w-[1px] bg-gray-300" />
            
            {/* 圆点 */}
            <div className="absolute left-0 top-1.5 w-4 h-4 bg-white border-2 border-gray-400 rounded-full z-10" />
            
            {/* 右侧内容区域 */}
            <div className="bg-gray-50 rounded-lg p-3">
              {/* 时间行：左侧时间 + 右侧编辑图标 */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-500">{followUp.followUpTime}</span>
                {isManual && <Edit2 className="w-3 h-3 text-gray-400 cursor-pointer" />}
              </div>
              
              {/* 标签行 */}
              <div className="flex items-center flex-wrap gap-1.5 mb-2">
                {/* X次标签 */}
                <span className="inline-flex items-center px-1.5 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">
                  {customerFollowUps.length}次
                </span>
                
                {/* 客户等级标签 */}
                <span className={`inline-flex items-center px-1.5 py-0.5 ${getLevelColor(customer.level)} text-white text-xs rounded`}>
                  客户{customer.level}
                </span>
                
                {/* 跟进阶段标签 */}
                <span className="inline-flex items-center px-1.5 py-0.5 bg-white border border-gray-300 text-gray-600 text-xs rounded">
                  {followUp.followUpStage}
                </span>
                
                {/* 跟进方式标签 */}
                <span className="inline-flex items-center px-1.5 py-0.5 bg-white border border-gray-300 text-gray-600 text-xs rounded">
                  {followUp.followUpMethod}
                </span>
                
                {/* 跟进结果标签 */}
                <span className="inline-flex items-center px-1.5 py-0.5 bg-white border border-gray-300 text-gray-600 text-xs rounded">
                  {followUp.followUpResult}
                </span>
              </div>
              
              {/* 跟进人姓名 */}
              <div className="text-xs text-gray-900 mb-1.5">
                {followUp.followUpPerson || 'system'}
              </div>
              
              {/* 详情文本区 */}
              {followUp.followUpDetail && <div className="text-sm text-gray-600 leading-relaxed">
                  {followUp.followUpDetail}
                </div>}
            </div>
          </div>;
      });
    } catch (error) {
      console.error('读取跟进活动失败:', error);
      return null;
    }
  };
  return <div className="min-h-screen bg-gray-50 pb-20">
      {/* 顶部导航 */}
      <div className="bg-white px-4 py-3 flex items-center justify-between border-b border-gray-100 sticky top-0 z-10">
        <div className="flex items-center">
          <ArrowLeft className="w-5 h-5 mr-3 cursor-pointer text-gray-700" onClick={handleBack} />
          <h1 className="text-base font-semibold text-gray-900">客户详情</h1>
        </div>
        <Button variant="outline" size="sm" onClick={handleAssign} className="text-sm">
          分配
        </Button>
      </div>

      {/* 客户基本信息 */}
      <div className="bg-white px-4 py-4 mb-3">
        <h2 className="text-xl font-bold text-gray-900 mb-3">
          {customer.name}{customer.gender}
        </h2>
        
        {/* 客户等级和状态 - 尺寸完全一致 */}
        <div className="flex items-center mb-4">
          <div className="flex rounded overflow-hidden mr-2">
            <div className="bg-red-500 text-white px-2 py-1 text-xs font-medium">
              客户
            </div>
            <div className="bg-white text-red-600 px-2 py-1 text-xs font-bold border border-red-500 border-l-0">
              {customer.level}
            </div>
          </div>
          <div className="bg-yellow-500 text-white px-2 py-1 rounded text-xs">
            {customer.status}
          </div>
        </div>

        {/* 客户详细信息 */}
        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-center">
            <Phone className="w-4 h-4 mr-2 text-gray-400" />
            <span>{customer.phone}</span>
          </div>
          <div className="flex items-center">
            <Calendar className="w-4 h-4 mr-2 text-gray-400" />
            <span>创建时间: {customer.createTime}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <span className="text-gray-500 mr-2">销售顾问:</span>
              <span>{customer.salesConsultant}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-1 text-gray-400" />
              <span>下次跟进: {customer.nextFollowUp}</span>
            </div>
          </div>
          <div className="flex items-center">
            <Car className="w-4 h-4 mr-2 text-gray-400" />
            <span>意向车型: {customer.intentionCar}</span>
          </div>
        </div>
      </div>

      {/* 跟进信息卡片 - 流程样式 */}
      <div className="bg-white px-4 py-4 mb-3">
        <h3 className="text-base font-semibold mb-6">跟进信息</h3>
        <div className="relative flex items-start justify-between px-2">
          {/* 连接线背景 */}
          <div className="absolute top-2 left-4 right-4 h-0.5 bg-gray-300" />
          {/* 已完成的连接线 */}
          {currentStage > 0 && <div className="absolute top-2 left-4 h-0.5 bg-red-400" style={{
          width: `${currentStage / (followUpStages.length - 1) * 100}%`
        }} />}

          {followUpStages.map((stage, index) => {
          const status = getStageStatus(index);
          const color = getStageColor(status);
          const isActive = status === 'active';
          const isCompleted = status === 'completed';
          return <div key={index} className="flex flex-col items-center relative z-10" style={{
            flex: '1 0 0'
          }}>
                {/* 圆点 - 同心圆 */}
                <div className="relative mb-3" style={{
              width: '16px',
              height: '16px'
            }}>
                  {/* 大一圈的半透明圆点 - 同心圆 */}
                  <div className={`w-8 h-8 ${color === 'red' ? 'bg-red-200' : 'bg-gray-200'} rounded-full opacity-40 absolute`} style={{
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)'
              }} />
                  {/* 实心圆点 - 真正的同心圆 */}
                  <div className={`absolute z-10 w-4 h-4 ${color === 'red' ? 'bg-red-500' : 'bg-gray-300'} rounded-full`} style={{
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)'
              }} />
                </div>
                {/* 标签 */}
                <span className={`text-xs text-center ${isActive ? 'text-red-600 font-bold' : isCompleted ? 'text-red-500' : 'text-gray-400'}`} style={{
              maxWidth: '60px'
            }}>
                  {stage}
                </span>
              </div>;
        })}
        </div>
      </div>

      {/* 跟进活动和订单信息 - 同一行切换 */}
      <div className="bg-white px-4 py-4 mb-3">
        {/* 切换标签 - 居中显示 */}
        <div className="flex items-center justify-center mb-4 border-b border-gray-200">
          {['跟进活动', '订单信息'].map((tab, index) => <div key={index} className={`pb-2 px-4 cursor-pointer border-b-2 font-medium text-sm ${activeTab === index ? 'border-red-500 text-red-600' : 'border-transparent text-gray-500'}`} onClick={() => setActiveTab(index)}>
              {tab}
            </div>)}
        </div>
        
        {/* 跟进活动内容 - 时间轴列表样式 */}
        {activeTab === 0 && <div className="relative">
            {/* 左侧纵向灰色细实线（贯穿全部条目） */}
            <div className="absolute left-[7px] top-2 bottom-2 w-[1px] bg-gray-300" />
            
            {/* 跟进活动列表（按日期降序排列，最新的在最上面） */}
            {renderFollowUpTimeline()}
            
            {/* 创建客户节点 - 始终在最下面 */}
            <div className="relative pl-6">
              {/* 灰色圆点 - 表示已完成 */}
              <div className="absolute left-0 top-1.5 w-4 h-4 bg-gray-400 rounded-full z-10" />
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="text-xs text-gray-500 mb-1.5">
                  {customer.createTime}
                </div>
                {/* 标签行 */}
                <div className="flex items-center flex-wrap gap-1.5 mb-1.5">
                  <span className="inline-flex items-center px-1.5 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">
                    1次
                  </span>
                  <span className={`inline-flex items-center px-1.5 py-0.5 ${getLevelColor(customer.level)} text-white text-xs rounded`}>
                    客户{customer.level}
                  </span>
                </div>
                {/* 跟进人 */}
                <div className="text-xs text-gray-900 mb-1.5">
                  system
                </div>
                {/* 详情 */}
                <div className="space-y-1 text-xs text-gray-600">
                  <div>来源渠道: {customer.sourceChannel || '自然到店'}</div>
                  <div>意向等级: <span className="text-red-600 font-medium">{customer.level}级</span></div>
                  <div>意向车型: {customer.intentionCar}</div>
                </div>
              </div>
            </div>
          </div>}
        
        {/* 订单信息内容 */}
        {activeTab === 1 && <div className="text-sm text-gray-500 text-center py-8">
            暂无订单数据
          </div>}
      </div>

      {/* 底部固定按钮 - 保持在最上层 */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex space-x-3 z-50 px-[10px] py-[10px] my-[0px] mx-[0px]">
        <Button variant="outline" className="flex-1 rounded-full" onClick={handleTestDrive}>
          试驾
        </Button>
        <Button className="flex-1 bg-red-500 hover:bg-red-600 text-white rounded-full" onClick={handleFollowUp}>
          跟进
        </Button>
        <Button variant="outline" className="flex-1 rounded-full" onClick={handleAssign}>
          分配
        </Button>
      </div>
    </div>;
}