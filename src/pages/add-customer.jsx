// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { useToast, Button, Input, Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Calendar, Popover, PopoverContent, PopoverTrigger, Tabs, TabsContent, TabsList, TabsTrigger, RadioGroup, RadioGroupItem } from '@/components/ui';
// @ts-ignore;
import { CalendarIcon, ArrowLeft } from 'lucide-react';
// @ts-ignore;
import { safeGetItem, safeSetItem } from '@/lib/utils';

import { TabBar } from '@/components/TabBar';
import { format } from 'date-fns';
export default function AddCustomer(props) {
  const {
    $w
  } = props;
  const {
    toast
  } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    gender: 'male',
    phone: '',
    intentionCar: '',
    sourceChannel: '',
    customerLevel: '',
    salesConsultant: $w.auth.currentUser?.name || '张三',
    nextFollowUpTime: null
  });
  const [errors, setErrors] = useState({});
  const carModels = [{
    value: 'model3',
    label: 'Model 3'
  }, {
    value: 'modely',
    label: 'Model Y'
  }, {
    value: 'modelS',
    label: 'Model S'
  }, {
    value: 'modelX',
    label: 'Model X'
  }];
  const channels = [{
    value: 'online',
    label: '线上渠道'
  }, {
    value: 'offline',
    label: '线下门店'
  }, {
    value: 'referral',
    label: '客户推荐'
  }, {
    value: 'advertisement',
    label: '广告宣传'
  }];
  const customerLevels = [{
    value: 'A',
    label: 'A级 - 高意向'
  }, {
    value: 'B',
    label: 'B级 - 中意向'
  }, {
    value: 'C',
    label: 'C级 - 低意向'
  }, {
    value: 'D',
    label: 'D级 - 暂无意向'
  }];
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
    if (!formData.name.trim()) {
      newErrors.name = '请输入客户姓名';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = '请输入客户电话';
    } else if (!/^1[3-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = '请输入正确的手机号码';
    }
    if (!formData.sourceChannel) {
      newErrors.sourceChannel = '请选择来源渠道';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = () => {
    if (!validateForm()) {
      toast({
        title: '表单验证失败',
        description: '请检查必填项是否填写完整',
        variant: 'destructive'
      });
      return;
    }

    // 生成客户ID
    const customerId = Date.now();

    // 构建客户数据
    const newCustomer = {
      id: customerId,
      name: formData.name,
      gender: formData.gender,
      phone: formData.phone,
      level: formData.customerLevel || 'C',
      status: '待跟进',
      intentionCar: formData.intentionCar,
      sourceChannel: formData.sourceChannel,
      salesConsultant: $w.auth.currentUser?.name || '未登录',
      createTime: format(new Date(), 'yyyy-MM-dd'),
      nextFollowUp: formData.nextFollowUpTime ? format(formData.nextFollowUpTime, 'yyyy-MM-dd') : null
    };

    // 保存到 localStorage
    try {
      const existingCustomers = JSON.parse(safeGetItem('customers') || '[]');
      existingCustomers.push(newCustomer);
      safeSetItem('customers', JSON.stringify(existingCustomers));
      toast({
        title: '客户添加成功',
        description: `客户 ${formData.name} 已成功添加`
      });

      // 重置表单
      setFormData({
        name: '',
        gender: 'male',
        phone: '',
        intentionCar: '',
        sourceChannel: '',
        customerLevel: '',
        salesConsultant: $w.auth.currentUser?.name || '张三',
        nextFollowUpTime: null
      });
    } catch (error) {
      toast({
        title: '保存失败',
        description: error.message || '客户数据保存失败',
        variant: 'destructive'
      });
    }
  };
  return <div className="min-h-screen bg-[#F3F4F6] pb-20">
      {/* 顶部导航 */}
      <div className="bg-white px-4 py-3 flex items-center border-b border-gray-100 sticky top-0 z-10">
        <ArrowLeft className="w-5 h-5 mr-3 cursor-pointer text-gray-700" onClick={() => $w.utils.navigateBack()} />
        <h1 className="text-base font-semibold text-gray-900">新增客户</h1>
      </div>

      {/* 表单内容 */}
      <div className="p-4 space-y-6">
        {/* 基本信息 */}
        <div className="bg-white rounded-2xl shadow-lg p-5">
          <h3 className="font-bold text-gray-900 text-lg mb-4">基本信息</h3>
          <div className="space-y-4">
            <div>
              <Label htmlFor="name" className="text-gray-700 font-medium">
                姓名 <span className="text-red-500">*</span>
              </Label>
              <Input id="name" value={formData.name} onChange={e => handleInputChange('name', e.target.value)} placeholder="请输入客户姓名" className={`mt-1 ${errors.name ? 'border-red-500' : ''}`} />
              {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name}</p>}
            </div>

            <div>
              <Label className="text-gray-700 font-medium">性别</Label>
              <RadioGroup value={formData.gender} onValueChange={value => handleInputChange('gender', value)} className="flex space-x-4 mt-2">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="male" id="male" />
                  <Label htmlFor="male" className="cursor-pointer">男</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="female" id="female" />
                  <Label htmlFor="female" className="cursor-pointer">女</Label>
                </div>
              </RadioGroup>
            </div>

            <div>
              <Label htmlFor="phone" className="text-gray-700 font-medium">
                电话 <span className="text-red-500">*</span>
              </Label>
              <Input id="phone" type="tel" value={formData.phone} onChange={e => handleInputChange('phone', e.target.value)} placeholder="请输入客户电话" className={`mt-1 ${errors.phone ? 'border-red-500' : ''}`} />
              {errors.phone && <p className="text-sm text-red-500 mt-1">{errors.phone}</p>}
            </div>
          </div>
        </div>

        {/* 业务信息 */}
        <div className="bg-white rounded-2xl shadow-lg p-5">
          <h3 className="font-bold text-gray-900 text-lg mb-4">业务信息</h3>
          <div className="space-y-4">
            <div>
              <Label className="text-gray-700 font-medium">意向车型</Label>
              <Select value={formData.intentionCar} onValueChange={value => handleInputChange('intentionCar', value)}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="请选择意向车型" />
                </SelectTrigger>
                <SelectContent>
                  {carModels.map(car => <SelectItem key={car.value} value={car.value}>
                      {car.label}
                    </SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="sourceChannel" className="text-gray-700 font-medium">
                来源渠道 <span className="text-red-500">*</span>
              </Label>
              <Input id="sourceChannel" value={formData.sourceChannel} onChange={e => handleInputChange('sourceChannel', e.target.value)} placeholder="请输入来源渠道" className={`mt-1 ${errors.sourceChannel ? 'border-red-500' : ''}`} />
              {errors.sourceChannel && <p className="text-sm text-red-500 mt-1">{errors.sourceChannel}</p>}
            </div>

            <div>
              <Label className="text-gray-700 font-medium">客户等级</Label>
              <Select value={formData.customerLevel} onValueChange={value => handleInputChange('customerLevel', value)}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="请选择客户等级" />
                </SelectTrigger>
                <SelectContent>
                  {customerLevels.map(level => <SelectItem key={level.value} value={level.value}>
                      {level.label}
                    </SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-gray-700 font-medium">销售顾问</Label>
              <Input value={formData.salesConsultant} disabled className="mt-1 bg-gray-50 text-gray-600" />
            </div>

            <div>
              <Label className="text-gray-700 font-medium">下次跟进时间</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className={`w-full mt-1 justify-start text-left font-normal ${!formData.nextFollowUpTime ? 'text-gray-400' : ''}`}>
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.nextFollowUpTime ? format(formData.nextFollowUpTime, 'yyyy-MM-dd') : <span>请选择跟进时间</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar mode="single" selected={formData.nextFollowUpTime} onSelect={date => handleInputChange('nextFollowUpTime', date)} initialFocus />
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </div>

        {/* 提交按钮 */}
        <Button onClick={handleSubmit} className="w-full bg-[#1E3A5F] hover:bg-[#1E3A5F]/90 text-white py-6 text-lg font-semibold rounded-xl shadow-lg">
          提交客户信息
        </Button>
      </div>

      <TabBar currentPage="add-customer" onNavigate={pageId => $w.utils.navigateTo({
      pageId
    })} />
    </div>;
}