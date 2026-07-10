// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { ArrowLeft } from 'lucide-react';
// @ts-ignore;
import { Button, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Calendar, Popover, PopoverContent, PopoverTrigger } from '@/components/ui';

import { format } from 'date-fns';
export default function CustomerFilter(props) {
  const {
    $w
  } = props;
  const [filters, setFilters] = useState({
    customerLevel: '',
    intentionCar: '',
    createTimeStart: null,
    createTimeEnd: null,
    nextFollowUpStart: null,
    nextFollowUpEnd: null
  });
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
  const handleBack = () => {
    $w.utils.navigateBack();
  };
  const handleReset = () => {
    setFilters({
      customerLevel: '',
      intentionCar: '',
      createTimeStart: null,
      createTimeEnd: null,
      nextFollowUpStart: null,
      nextFollowUpEnd: null
    });
  };
  const handleConfirm = () => {
    // 这里可以将筛选条件传递回客户管理页面
    console.log('筛选条件:', filters);
    $w.utils.navigateBack();
  };
  return <div className="min-h-screen bg-gray-50">
      {/* 顶部导航 */}
      <div className="bg-white px-4 py-3 flex items-center border-b border-gray-100 sticky top-0 z-10">
        <ArrowLeft className="w-5 h-5 mr-3 cursor-pointer text-gray-700" onClick={handleBack} />
        <h1 className="text-base font-semibold text-gray-900">筛选条件</h1>
      </div>

      {/* 筛选条件 */}
      <div className="bg-white px-4 py-4 space-y-6">
        {/* 客户等级 */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">客户等级</label>
          <Select value={filters.customerLevel} onValueChange={value => setFilters(prev => ({
          ...prev,
          customerLevel: value
        }))}>
            <SelectTrigger>
              <SelectValue placeholder="请选择客户等级" />
            </SelectTrigger>
            <SelectContent>
              {customerLevels.map(level => <SelectItem key={level.value} value={level.value}>
                  {level.label}
                </SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        {/* 意向车型 */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">意向车型</label>
          <Select value={filters.intentionCar} onValueChange={value => setFilters(prev => ({
          ...prev,
          intentionCar: value
        }))}>
            <SelectTrigger>
              <SelectValue placeholder="请选择意向车型" />
            </SelectTrigger>
            <SelectContent>
              {carModels.map(car => <SelectItem key={car.value} value={car.value}>
                  {car.label}
                </SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        {/* 创建时间 */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">创建时间</label>
          <div className="flex space-x-2">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="flex-1 justify-start text-left font-normal">
                  {filters.createTimeStart ? format(filters.createTimeStart, 'yyyy-MM-dd') : '开始日期'}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar mode="single" selected={filters.createTimeStart} onSelect={date => setFilters(prev => ({
                ...prev,
                createTimeStart: date
              }))} />
              </PopoverContent>
            </Popover>
            <span className="flex items-center text-gray-500">至</span>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="flex-1 justify-start text-left font-normal">
                  {filters.createTimeEnd ? format(filters.createTimeEnd, 'yyyy-MM-dd') : '结束日期'}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar mode="single" selected={filters.createTimeEnd} onSelect={date => setFilters(prev => ({
                ...prev,
                createTimeEnd: date
              }))} />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {/* 下次跟进时间 */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">下次跟进时间</label>
          <div className="flex space-x-2">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="flex-1 justify-start text-left font-normal">
                  {filters.nextFollowUpStart ? format(filters.nextFollowUpStart, 'yyyy-MM-dd') : '开始日期'}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar mode="single" selected={filters.nextFollowUpStart} onSelect={date => setFilters(prev => ({
                ...prev,
                nextFollowUpStart: date
              }))} />
              </PopoverContent>
            </Popover>
            <span className="flex items-center text-gray-500">至</span>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="flex-1 justify-start text-left font-normal">
                  {filters.nextFollowUpEnd ? format(filters.nextFollowUpEnd, 'yyyy-MM-dd') : '结束日期'}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar mode="single" selected={filters.nextFollowUpEnd} onSelect={date => setFilters(prev => ({
                ...prev,
                nextFollowUpEnd: date
              }))} />
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </div>

      {/* 底部按钮 */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3 flex space-x-3">
        <Button variant="outline" className="flex-1" onClick={handleReset}>
          重置
        </Button>
        <Button className="flex-1 bg-red-500 hover:bg-red-600 text-white" onClick={handleConfirm}>
          确定
        </Button>
      </div>
    </div>;
}