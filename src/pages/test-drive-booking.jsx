// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { ArrowLeft, Calendar, ChevronRight } from 'lucide-react';
// @ts-ignore;
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, useToast, Button } from '@/components/ui';
// @ts-ignore;
import { safeGetItem, safeSetItem } from '@/lib/utils';

export default function TestDriveBooking(props) {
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
        intentionCar: ''
      };
    } catch (error) {
      console.error('读取客户数据失败:', error);
      return {
        name: '未知客户',
        phone: '暂无电话',
        intentionCar: ''
      };
    }
  });
  const [formData, setFormData] = useState({
    bookingType: '',
    testDriveScenario: '',
    testDriveCar: customer.intentionCar || '',
    testDriveTime: '',
    testDriveConsultant: $w.auth.currentUser?.name || '当前顾问',
    remarks: ''
  });
  const [errors, setErrors] = useState({});

  // 预约类型选项
  const bookingTypes = [{
    value: 'phone',
    label: '电话预约'
  }, {
    value: 'online',
    label: '线上预约'
  }, {
    value: 'walkin',
    label: '直接到店'
  }];

  // 试驾场景选项
  const testDriveScenarios = [{
    value: 'store',
    label: '门店试驾'
  }, {
    value: 'home',
    label: '上门试驾'
  }, {
    value: 'outdoor',
    label: '户外试驾'
  }];

  // 车型选项
  const carModels = ['Model 3', 'Model Y', 'Model S', 'Model X'];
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
    if (!formData.bookingType) newErrors.bookingType = '请选择预约类型';
    if (!formData.testDriveScenario) newErrors.testDriveScenario = '请选择试驾场景';
    if (!formData.testDriveCar) newErrors.testDriveCar = '请选择试驾车型';
    if (!formData.testDriveTime) newErrors.testDriveTime = '请选择试驾时间';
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
      // 保存试驾预约记录
      const bookingRecord = {
        id: Date.now(),
        customerId: parseInt(customerId),
        bookingType: formData.bookingType,
        testDriveScenario: formData.testDriveScenario,
        testDriveCar: formData.testDriveCar,
        testDriveTime: formData.testDriveTime,
        testDriveConsultant: formData.testDriveConsultant,
        remarks: formData.remarks,
        bookingTime: new Date().toLocaleString('zh-CN'),
        status: '待试驾'
      };
      const existingBookings = JSON.parse(safeGetItem('testDriveBookings') || '[]');
      existingBookings.push(bookingRecord);
      safeSetItem('testDriveBookings', JSON.stringify(existingBookings));

      // 更新客户状态
      const customers = JSON.parse(safeGetItem('customers') || '[]');
      const customerIndex = customers.findIndex(c => c.id === parseInt(customerId));
      if (customerIndex !== -1) {
        customers[customerIndex] = {
          ...customers[customerIndex],
          status: '试驾中',
          lastFollowUpTime: new Date().toLocaleString('zh-CN')
        };
        safeSetItem('customers', JSON.stringify(customers));
      }
      toast({
        title: '提交成功',
        description: '试驾预约已保存',
        variant: 'default'
      });

      // 返回上一页
      setTimeout(() => {
        $w.utils.navigateBack();
      }, 1000);
    } catch (error) {
      console.error('保存试驾预约失败:', error);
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
  return <div className="min-h-screen bg-white">
      {/* 顶部导航栏 */}
      <div className="bg-white px-4 py-3 flex items-center border-b border-gray-100 sticky top-0 z-10">
        <ArrowLeft className="w-5 h-5 mr-3 cursor-pointer text-gray-700" onClick={handleCancel} />
        <h1 className="text-base font-semibold text-gray-900">预约试驾</h1>
      </div>

      {/* 表单区域 */}
      <div className="px-4 pb-24">
        {/* 预约类型 */}
        <div className="py-4">
          <div className="flex items-center mb-3">
            <span className="text-sm font-bold text-gray-900">预约类型</span>
            <span className="text-red-600 ml-0.5">*</span>
          </div>
          <div className="space-y-2">
            {bookingTypes.map(type => {
            const isSelected = formData.bookingType === type.value;
            return <button key={type.value} onClick={() => handleInputChange('bookingType', type.value)} className="w-full flex items-center py-3 px-4 rounded-lg border transition-all" style={{
              borderColor: isSelected ? '#EF4444' : '#E5E7EB',
              backgroundColor: isSelected ? '#FEF2F2' : '#FFFFFF'
            }}>
                  <div className="w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center" style={{
                borderColor: isSelected ? '#EF4444' : '#D1D5DB',
                backgroundColor: isSelected ? '#EF4444' : '#FFFFFF'
              }}>
                    {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                  <span className="text-sm" style={{
                color: isSelected ? '#EF4444' : '#222222',
                fontWeight: isSelected ? '500' : '400'
              }}>
                    {type.label}
                  </span>
                </button>;
          })}
          </div>
          {errors.bookingType && <p className="text-xs text-red-600 mt-2">{errors.bookingType}</p>}
        </div>

        {/* 试驾场景 */}
        <div className="py-4 border-t border-gray-100">
          <div className="flex items-center mb-3">
            <span className="text-sm font-bold text-gray-900">试驾场景</span>
            <span className="text-red-600 ml-0.5">*</span>
          </div>
          <div className="space-y-2">
            {testDriveScenarios.map(scenario => {
            const isSelected = formData.testDriveScenario === scenario.value;
            return <button key={scenario.value} onClick={() => handleInputChange('testDriveScenario', scenario.value)} className="w-full flex items-center py-3 px-4 rounded-lg border transition-all" style={{
              borderColor: isSelected ? '#EF4444' : '#E5E7EB',
              backgroundColor: isSelected ? '#FEF2F2' : '#FFFFFF'
            }}>
                  <div className="w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center" style={{
                borderColor: isSelected ? '#EF4444' : '#D1D5DB',
                backgroundColor: isSelected ? '#EF4444' : '#FFFFFF'
              }}>
                    {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                  <span className="text-sm" style={{
                color: isSelected ? '#EF4444' : '#222222',
                fontWeight: isSelected ? '500' : '400'
              }}>
                    {scenario.label}
                  </span>
                </button>;
          })}
          </div>
          {errors.testDriveScenario && <p className="text-xs text-red-600 mt-2">{errors.testDriveScenario}</p>}
        </div>

        {/* 试驾车型 - 下拉选框形式 */}
        <div className="py-4 border-t border-gray-100">
          <div className="flex items-center mb-3">
            <span className="text-sm font-bold text-gray-900">试驾车型</span>
            <span className="text-red-600 ml-0.5">*</span>
          </div>
          <Select value={formData.testDriveCar} onValueChange={value => handleInputChange('testDriveCar', value)}>
            <SelectTrigger className="w-full h-12 px-4 rounded-lg border bg-white" style={{
            borderColor: errors.testDriveCar ? '#EF4444' : '#E5E7EB',
            borderWidth: '1px',
            borderStyle: 'solid'
          }}>
              <SelectValue placeholder="请选择试驾车型" className={formData.testDriveCar ? 'text-gray-900' : 'text-gray-400'} />
            </SelectTrigger>
            <SelectContent>
              {carModels.map(car => <SelectItem key={car} value={car}>
                  {car}
                </SelectItem>)}
            </SelectContent>
          </Select>
          {errors.testDriveCar && <p className="text-xs text-red-600 mt-2">{errors.testDriveCar}</p>}
        </div>

        {/* 试驾时间 */}
        <div className="py-4 border-t border-gray-100">
          <div className="flex items-center mb-3">
            <span className="text-sm font-bold text-gray-900">试驾时间</span>
            <span className="text-red-600 ml-0.5">*</span>
          </div>
          <button onClick={() => {
          if (typeof document !== 'undefined') {
            const input = document.createElement('input');
            input.type = 'datetime-local';
            input.value = formData.testDriveTime;
            input.onchange = e => handleInputChange('testDriveTime', e.target.value);
            input.showPicker && input.showPicker();
            input.click();
          }
        }} className="w-full flex items-center justify-between py-3 px-4 bg-white border rounded-lg" style={{
          borderColor: errors.testDriveTime ? '#EF4444' : '#E5E7EB'
        }}>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 text-gray-400 mr-2" />
              <span className={formData.testDriveTime ? 'text-gray-900' : 'text-gray-400'}>
                {formData.testDriveTime || '请选择试驾时间'}
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </button>
          {errors.testDriveTime && <p className="text-xs text-red-600 mt-2">{errors.testDriveTime}</p>}
        </div>

        {/* 试驾顾问 - 默认为当前操作人 */}
        <div className="py-4 border-t border-gray-100">
          <div className="flex items-center mb-3">
            <span className="text-sm font-bold text-gray-900">试驾顾问</span>
          </div>
          <div className="py-3 px-4 bg-gray-50 rounded-lg">
            <span className="text-sm text-gray-900">{formData.testDriveConsultant}</span>
          </div>
        </div>

        {/* 备注 */}
        <div className="py-4 border-t border-gray-100">
          <div className="flex items-center mb-3">
            <span className="text-sm font-bold text-gray-900">备注</span>
          </div>
          <textarea value={formData.remarks} onChange={e => handleInputChange('remarks', e.target.value)} placeholder="请输入备注信息（选填）" className="w-full h-24 px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm text-gray-900 placeholder-gray-400 resize-none focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600" />
        </div>
      </div>

      {/* 底部操作按钮 - 与创建跟进活动页面底部按钮一致 */}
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