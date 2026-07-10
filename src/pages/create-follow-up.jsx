// @ts-ignore;
import React, { useState, useEffect } from 'react';
// @ts-ignore;
import { ArrowLeft, Check, Clock, CalendarIcon } from 'lucide-react';
// @ts-ignore;
import { Button, useToast, Popover, PopoverContent, PopoverTrigger, Calendar } from '@/components/ui';
// @ts-ignore;
import { safeGetItem, safeSetItem } from '@/lib/utils';

// @ts-ignore;
import { format } from 'date-fns';
export default function CreateFollowUp(props) {
  const {
    $w
  } = props;
  const {
    toast
  } = useToast();
  const customerId = $w.page.dataset.params.customerId;

  // 从 localStorage 读取客户数据
  const [customer, setCustomer] = useState(() => {
    try {
      const customers = JSON.parse(safeGetItem('customers') || '[]');
      const foundCustomer = customers.find(c => c.id === parseInt(customerId));
      return foundCustomer || {
        name: '未知客户',
        phone: '暂无电话',
        level: 'C'
      };
    } catch (error) {
      console.error('读取客户数据失败:', error);
      return {
        name: '未知客户',
        phone: '暂无电话',
        level: 'C'
      };
    }
  });

  // 从 localStorage 读取已完成的跟进阶段
  const [completedStages, setCompletedStages] = useState([]);
  useEffect(() => {
    try {
      const followUps = JSON.parse(safeGetItem('followUps') || '[]');
      const customerFollowUps = followUps.filter(f => f.customerId === parseInt(customerId));
      const stages = [...new Set(customerFollowUps.map(f => f.followUpStage))];
      setCompletedStages(stages);
    } catch (error) {
      console.error('读取跟进历史失败:', error);
    }
  }, [customerId]);
  const [formData, setFormData] = useState({
    followUpStage: '',
    followUpMethod: '',
    followUpResult: '',
    customerLevel: customer.level || '',
    nextFollowUpTime: null,
    followUpDetail: ''
  });
  const [errors, setErrors] = useState({});

  // 跟进阶段选项（只保留：沟通、预约、试驾、小订、大定、战败）
  const followUpStages = ['沟通', '预约', '试驾', '小订', '大定', '战败'];

  // 跟进方式选项（去掉图标）
  const followUpMethods = ['电话', '微信', '面谈'];

  // 跟进结果选项
  const followUpResults = ['继续跟进', '次日', '战败'];

  // 客户等级选项
  const customerLevels = ['A', 'B', 'C', 'D'];
  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: null
      }));
    }
  };
  const validateForm = () => {
    const newErrors = {};
    if (!formData.followUpStage) newErrors.followUpStage = '请选择跟进阶段';
    if (!formData.followUpMethod) newErrors.followUpMethod = '请选择跟进方式';
    if (!formData.followUpResult) newErrors.followUpResult = '请选择跟进结果';
    if (!formData.customerLevel) newErrors.customerLevel = '请选择客户等级';
    if (!formData.nextFollowUpTime) newErrors.nextFollowUpTime = '请选择下次跟进时间';
    if (!formData.followUpDetail || formData.followUpDetail.length < 10) {
      newErrors.followUpDetail = '请输入不少于10字的详细内容';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async () => {
    if (!validateForm()) {
      toast({
        title: '请完善信息',
        description: '请检查必填项是否填写完整',
        variant: 'destructive'
      });
      return;
    }
    try {
      // 保存跟进记录
      const followUpRecord = {
        id: Date.now(),
        customerId: parseInt(customerId),
        followUpStage: formData.followUpStage,
        followUpMethod: formData.followUpMethod,
        followUpResult: formData.followUpResult,
        followUpDetail: formData.followUpDetail,
        followUpTime: new Date().toLocaleString('zh-CN'),
        nextFollowUpTime: formData.nextFollowUpTime ? format(formData.nextFollowUpTime, 'yyyy-MM-dd') : ''
      };
      const existingFollowUps = JSON.parse(safeGetItem('followUps') || '[]');
      existingFollowUps.push(followUpRecord);
      safeSetItem('followUps', JSON.stringify(existingFollowUps));

      // 更新客户信息
      const customers = JSON.parse(safeGetItem('customers') || '[]');
      const customerIndex = customers.findIndex(c => c.id === parseInt(customerId));
      if (customerIndex !== -1) {
        customers[customerIndex] = {
          ...customers[customerIndex],
          level: formData.customerLevel,
          status: formData.followUpResult === '战败' ? '战败' : '跟进中',
          nextFollowUp: formData.nextFollowUpTime ? format(formData.nextFollowUpTime, 'yyyy-MM-dd') : '',
          lastFollowUpTime: new Date().toLocaleString('zh-CN')
        };
        safeSetItem('customers', JSON.stringify(customers));
      }
      toast({
        title: '提交成功',
        description: '跟进活动已保存',
        variant: 'default'
      });

      // 返回上一页
      setTimeout(() => {
        $w.utils.navigateBack();
      }, 1000);
    } catch (error) {
      console.error('保存跟进记录失败:', error);
      toast({
        title: '提交失败',
        description: '请重试',
        variant: 'destructive'
      });
    }
  };
  const handleCancel = () => {
    $w.utils.navigateBack();
  };

  // 计算已跟进数量和总时长
  const followUpCount = completedStages.length;
  const totalDuration = '0天';
  return <div className="min-h-screen bg-white">
      {/* 顶部导航栏 */}
      <div className="bg-white px-4 py-3 flex items-center justify-between border-b border-gray-100 sticky top-0 z-10">
        <div className="flex items-center">
          <ArrowLeft className="w-5 h-5 mr-3 cursor-pointer text-gray-700" onClick={handleCancel} />
          <h1 className="text-base font-semibold text-gray-900">创建跟进活动</h1>
        </div>
        <Button size="sm" onClick={handleSubmit} className="bg-red-500 hover:bg-red-600 text-white">
          提交
        </Button>
      </div>

      {/* 头部数据标签 */}
      <div className="flex px-4 py-3 bg-white">
        <div className="flex-1 flex items-center justify-center space-x-2">
          <Check className="w-4 h-4 text-gray-900" />
          <span className="text-sm text-gray-900">已跟进</span>
          <span className="text-sm font-bold text-gray-900">{followUpCount}次</span>
        </div>
        <div className="w-px bg-gray-200" />
        <div className="flex-1 flex items-center justify-center space-x-2">
          <Clock className="w-4 h-4 text-gray-900" />
          <span className="text-sm text-gray-900">时长</span>
          <span className="text-sm font-bold text-gray-900">{totalDuration}</span>
        </div>
      </div>

      {/* 表单区域 */}
      <div className="px-4 pb-24">
        {/* 跟进阶段 - 每行3个分两行 */}
        <div className="py-4">
          <div className="flex items-center mb-3">
            <span className="text-sm font-bold text-gray-900">跟进阶段</span>
            <span className="text-red-600 ml-0.5">*</span>
            {completedStages.length > 0 && <span className="text-xs text-gray-400 ml-2">红色为已跟进</span>}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {followUpStages.map(stage => {
            const isCompleted = completedStages.includes(stage);
            const isSelected = formData.followUpStage === stage;
            return <button key={stage} onClick={() => handleInputChange('followUpStage', stage)} className="flex items-center py-3 px-2 transition-all">
                  <div className={`w-4 h-4 rounded-full border-2 mr-2 flex items-center justify-center flex-shrink-0 ${isSelected ? 'border-red-600 bg-red-600' : 'border-gray-300 bg-white'}`}>
                    {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                  <span className={`text-sm ${isSelected ? 'text-red-600 font-medium' : isCompleted ? 'text-red-600' : 'text-gray-900'}`}>
                    {stage}
                  </span>
                </button>;
          })}
          </div>
          {errors.followUpStage && <p className="text-xs text-red-600 mt-2">{errors.followUpStage}</p>}
        </div>

        {/* 跟进方式 - 去掉图标 */}
        <div className="py-4 border-t border-gray-100">
          <div className="flex items-center mb-3">
            <span className="text-sm font-bold text-gray-900">跟进方式</span>
            <span className="text-red-600 ml-0.5">*</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {followUpMethods.map(method => {
            const isSelected = formData.followUpMethod === method;
            return <button key={method} onClick={() => handleInputChange('followUpMethod', method)} className="flex items-center justify-center py-3 px-2 transition-all">
                  <div className={`w-4 h-4 rounded-full border-2 mr-2 flex items-center justify-center flex-shrink-0 ${isSelected ? 'border-red-600 bg-red-600' : 'border-gray-300 bg-white'}`}>
                    {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                  <span className={`text-sm ${isSelected ? 'text-red-600 font-medium' : 'text-gray-900'}`}>
                    {method}
                  </span>
                </button>;
          })}
          </div>
          {errors.followUpMethod && <p className="text-xs text-red-600 mt-2">{errors.followUpMethod}</p>}
        </div>

        {/* 跟进结果 */}
        <div className="py-4 border-t border-gray-100">
          <div className="flex items-center mb-3">
            <span className="text-sm font-bold text-gray-900">跟进结果</span>
            <span className="text-red-600 ml-0.5">*</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {followUpResults.map(result => {
            const isSelected = formData.followUpResult === result;
            return <button key={result} onClick={() => handleInputChange('followUpResult', result)} className="flex items-center justify-center py-3 px-2 transition-all">
                  <div className={`w-4 h-4 rounded-full border-2 mr-2 flex items-center justify-center flex-shrink-0 ${isSelected ? 'border-red-600 bg-red-600' : 'border-gray-300 bg-white'}`}>
                    {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                  <span className={`text-sm ${isSelected ? 'text-red-600 font-medium' : 'text-gray-900'}`}>
                    {result}
                  </span>
                </button>;
          })}
          </div>
          {errors.followUpResult && <p className="text-xs text-red-600 mt-2">{errors.followUpResult}</p>}
        </div>

        {/* 客户等级 */}
        <div className="py-4 border-t border-gray-100">
          <div className="flex items-center mb-3">
            <span className="text-sm font-bold text-gray-900">客户等级</span>
            <span className="text-red-600 ml-0.5">*</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {customerLevels.map(level => {
            const isSelected = formData.customerLevel === level;
            return <button key={level} onClick={() => handleInputChange('customerLevel', level)} className="flex items-center justify-center py-3 px-2 transition-all">
                  <div className={`w-4 h-4 rounded-full border-2 mr-2 flex items-center justify-center flex-shrink-0 ${isSelected ? 'border-red-600 bg-red-600' : 'border-gray-300 bg-white'}`}>
                    {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                  <span className={`text-sm font-bold ${isSelected ? 'text-red-600' : 'text-gray-900'}`}>
                    {level}级
                  </span>
                </button>;
          })}
          </div>
          {errors.customerLevel && <p className="text-xs text-red-600 mt-2">{errors.customerLevel}</p>}
        </div>

        {/* 下次跟进时间 - 使用日期选择器 */}
        <div className="py-4 border-t border-gray-100">
          <div className="flex items-center mb-3">
            <span className="text-sm font-bold text-gray-900">下次跟进时间</span>
            <span className="text-red-600 ml-0.5">*</span>
          </div>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className={`w-full justify-start text-left font-normal ${!formData.nextFollowUpTime ? 'text-gray-400' : 'text-gray-900'}`}>
                <CalendarIcon className="mr-2 h-4 w-4" />
                {formData.nextFollowUpTime ? format(formData.nextFollowUpTime, 'yyyy-MM-dd') : <span>请选择</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar mode="single" selected={formData.nextFollowUpTime} onSelect={date => handleInputChange('nextFollowUpTime', date)} initialFocus />
            </PopoverContent>
          </Popover>
          {errors.nextFollowUpTime && <p className="text-xs text-red-600 mt-2">{errors.nextFollowUpTime}</p>}
        </div>

        {/* 本次跟进详情 */}
        <div className="py-4 border-t border-gray-100">
          <div className="flex items-center mb-3">
            <span className="text-sm font-bold text-gray-900">本次跟进详情</span>
            <span className="text-red-600 ml-0.5">*</span>
          </div>
          <textarea value={formData.followUpDetail} onChange={e => handleInputChange('followUpDetail', e.target.value)} placeholder="请输入详细内容" className="w-full h-32 px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm text-gray-900 placeholder-gray-400 resize-none focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600" />
          <p className="text-xs text-gray-400 mt-2">请输入不少于10字的详细内容</p>
          {errors.followUpDetail && <p className="text-xs text-red-600 mt-1">{errors.followUpDetail}</p>}
        </div>
      </div>

      {/* 底部操作按钮 - 与客户详情页面底部按钮一致 */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex space-x-3 z-50 px-[10px] py-[10px]">
        <Button variant="outline" className="flex-1 rounded-full" onClick={handleCancel}>
          取消
        </Button>
        <Button className="flex-1 bg-red-500 hover:bg-red-600 text-white rounded-full" onClick={handleSubmit}>
          完成
        </Button>
      </div>
    </div>;
}