// @ts-ignore;
import React, { useState, useEffect } from 'react';
// @ts-ignore;
import { ArrowLeft, Settings, Users, MessageCircle, Phone, Calendar, Car, CreditCard, FileCheck, Plus, Edit2, Trash2, Check, X, ChevronRight } from 'lucide-react';
// @ts-ignore;
import { Button, Input, Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui';

export default function BackendConfig(props) {
  const {
    $w
  } = props;

  // 当前激活的配置模块
  const [activeModule, setActiveModule] = useState('customer_level');

  // 配置数据状态
  const [customerLevels, setCustomerLevels] = useState([]);
  const [followupStages, setFollowupStages] = useState([]);
  const [followupMethods, setFollowupMethods] = useState([]);
  const [followupResults, setFollowupResults] = useState([]);
  const [testDriveVehicles, setTestDriveVehicles] = useState([]);
  const [stageLevelMappings, setStageLevelMappings] = useState([]);

  // 编辑状态
  const [editingItem, setEditingItem] = useState(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  // 加载所有配置数据
  useEffect(() => {
    loadAllConfigs();
  }, []);
  const loadAllConfigs = async () => {
    try {
      // 加载客户等级配置
      const levelRes = await $w.cloud.callFunction({
        name: 'callDataSource',
        data: {
          datasourceName: 'customer_level',
          methodName: 'list',
          query: {}
        }
      });
      if (levelRes && levelRes.data) {
        setCustomerLevels(levelRes.data.sort((a, b) => a.sort_order - b.sort_order));
      }

      // 加载跟进阶段配置
      const stageRes = await $w.cloud.callFunction({
        name: 'callDataSource',
        data: {
          datasourceName: 'followup_stage',
          methodName: 'list',
          query: {}
        }
      });
      if (stageRes && stageRes.data) {
        setFollowupStages(stageRes.data.sort((a, b) => a.sort_order - b.sort_order));
      }

      // 加载跟进方式配置
      const methodRes = await $w.cloud.callFunction({
        name: 'callDataSource',
        data: {
          datasourceName: 'followup_method',
          methodName: 'list',
          query: {}
        }
      });
      if (methodRes && methodRes.data) {
        setFollowupMethods(methodRes.data.sort((a, b) => a.sort_order - b.sort_order));
      }

      // 加载跟进结果配置
      const resultRes = await $w.cloud.callFunction({
        name: 'callDataSource',
        data: {
          datasourceName: 'followup_result',
          methodName: 'list',
          query: {}
        }
      });
      if (resultRes && resultRes.data) {
        setFollowupResults(resultRes.data.sort((a, b) => a.sort_order - b.sort_order));
      }

      // 加载试驾车型配置
      const vehicleRes = await $w.cloud.callFunction({
        name: 'callDataSource',
        data: {
          datasourceName: 'test_drive_vehicle',
          methodName: 'list',
          query: {}
        }
      });
      if (vehicleRes && vehicleRes.data) {
        setTestDriveVehicles(vehicleRes.data.sort((a, b) => a.sort_order - b.sort_order));
      }

      // 加载阶段等级联动配置
      const mappingRes = await $w.cloud.callFunction({
        name: 'callDataSource',
        data: {
          datasourceName: 'stage_level_mapping',
          methodName: 'list',
          query: {}
        }
      });
      if (mappingRes && mappingRes.data) {
        setStageLevelMappings(mappingRes.data);
      }
    } catch (error) {
      console.error('加载配置数据失败:', error);
    }
  };

  // 配置模块列表
  const configModules = [{
    id: 'customer_level',
    name: '客户等级配置',
    icon: Users,
    color: 'bg-red-500'
  }, {
    id: 'followup_stage',
    name: '跟进阶段配置',
    icon: MessageCircle,
    color: 'bg-blue-500'
  }, {
    id: 'followup_method',
    name: '跟进方式配置',
    icon: Phone,
    color: 'bg-green-500'
  }, {
    id: 'followup_result',
    name: '跟进结果配置',
    icon: Calendar,
    color: 'bg-orange-500'
  }, {
    id: 'test_drive_vehicle',
    name: '试驾车型配置',
    icon: Car,
    color: 'bg-purple-500'
  }, {
    id: 'stage_level_mapping',
    name: '阶段等级联动',
    icon: Settings,
    color: 'bg-indigo-500'
  }];

  // 获取当前模块配置
  const getCurrentConfig = () => {
    switch (activeModule) {
      case 'customer_level':
        return customerLevels;
      case 'followup_stage':
        return followupStages;
      case 'followup_method':
        return followupMethods;
      case 'followup_result':
        return followupResults;
      case 'test_drive_vehicle':
        return testDriveVehicles;
      case 'stage_level_mapping':
        return stageLevelMappings;
      default:
        return [];
    }
  };

  // 获取数据源名称
  const getDatasourceName = () => {
    switch (activeModule) {
      case 'customer_level':
        return 'customer_level';
      case 'followup_stage':
        return 'followup_stage';
      case 'followup_method':
        return 'followup_method';
      case 'followup_result':
        return 'followup_result';
      case 'test_drive_vehicle':
        return 'test_drive_vehicle';
      case 'stage_level_mapping':
        return 'stage_level_mapping';
      default:
        return '';
    }
  };

  // 添加新配置
  const handleAdd = () => {
    setIsAddingNew(true);
    setEditingItem(getEmptyItem());
  };

  // 获取空对象
  const getEmptyItem = () => {
    switch (activeModule) {
      case 'customer_level':
        return {
          level_code: '',
          level_name: '',
          level_color: '#EF4444',
          sort_order: customerLevels.length + 1,
          is_active: true
        };
      case 'followup_stage':
        return {
          stage_code: '',
          stage_name: '',
          stage_icon: 'circle',
          sort_order: followupStages.length + 1,
          is_active: true
        };
      case 'followup_method':
        return {
          method_code: '',
          method_name: '',
          method_icon: 'phone',
          sort_order: followupMethods.length + 1,
          is_active: true
        };
      case 'followup_result':
        return {
          result_code: '',
          result_name: '',
          result_type: 'normal',
          sort_order: followupResults.length + 1,
          is_active: true
        };
      case 'test_drive_vehicle':
        return {
          vehicle_code: '',
          vehicle_name: '',
          sort_order: testDriveVehicles.length + 1,
          is_active: true
        };
      case 'stage_level_mapping':
        return {
          stage_code: '',
          stage_name: '',
          allowed_levels: ['A', 'B', 'C', 'D'],
          description: '',
          is_active: true
        };
      default:
        return {};
    }
  };

  // 编辑配置
  const handleEdit = item => {
    setIsAddingNew(false);
    setEditingItem({
      ...item
    });
  };

  // 取消编辑
  const handleCancel = () => {
    setEditingItem(null);
    setIsAddingNew(false);
  };

  // 保存配置
  const handleSave = async () => {
    try {
      const datasourceName = getDatasourceName();
      if (isAddingNew) {
        // 添加新记录
        await $w.cloud.callFunction({
          name: 'callDataSource',
          data: {
            datasourceName,
            methodName: 'insert',
            data: editingItem
          }
        });
      } else {
        // 更新记录
        await $w.cloud.callFunction({
          name: 'callDataSource',
          data: {
            datasourceName,
            methodName: 'update',
            query: {
              _id: editingItem._id
            },
            data: editingItem
          }
        });
      }

      // 重新加载数据
      await loadAllConfigs();
      handleCancel();
    } catch (error) {
      console.error('保存配置失败:', error);
      alert('保存失败: ' + error.message);
    }
  };

  // 删除配置
  const handleDelete = async item => {
    if (!confirm('确定要删除这条配置吗？')) return;
    try {
      await $w.cloud.callFunction({
        name: 'callDataSource',
        data: {
          datasourceName: getDatasourceName(),
          methodName: 'delete',
          query: {
            _id: item._id
          }
        }
      });
      await loadAllConfigs();
    } catch (error) {
      console.error('删除配置失败:', error);
      alert('删除失败: ' + error.message);
    }
  };

  // 切换启用状态
  const handleToggleActive = async item => {
    try {
      await $w.cloud.callFunction({
        name: 'callDataSource',
        data: {
          datasourceName: getDatasourceName(),
          methodName: 'update',
          query: {
            _id: item._id
          },
          data: {
            is_active: !item.is_active
          }
        }
      });
      await loadAllConfigs();
    } catch (error) {
      console.error('切换状态失败:', error);
    }
  };

  // 渲染配置项表单
  const renderEditForm = () => {
    if (!editingItem) return null;
    return <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end justify-center">
        <div className="bg-white w-full max-w-lg rounded-t-2xl p-6 pb-8 animate-slide-up">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">
              {isAddingNew ? '添加配置' : '编辑配置'}
            </h3>
            <button onClick={handleCancel} className="p-2 hover:bg-gray-100 rounded-full">
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
          
          <div className="space-y-4">
            {/* 客户等级配置表单 */}
            {activeModule === 'customer_level' && <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">等级编码</label>
                  <Input value={editingItem.level_code || ''} onChange={e => setEditingItem({
                ...editingItem,
                level_code: e.target.value
              })} placeholder="例如: A" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">等级名称</label>
                  <Input value={editingItem.level_name || ''} onChange={e => setEditingItem({
                ...editingItem,
                level_name: e.target.value
              })} placeholder="例如: A级客户" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">等级颜色</label>
                  <div className="flex items-center gap-3">
                    <input type="color" value={editingItem.level_color || '#EF4444'} onChange={e => setEditingItem({
                  ...editingItem,
                  level_color: e.target.value
                })} className="w-12 h-12 rounded-lg border border-gray-200 cursor-pointer" />
                    <Input value={editingItem.level_color || ''} onChange={e => setEditingItem({
                  ...editingItem,
                  level_color: e.target.value
                })} placeholder="#EF4444" className="flex-1" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">排序</label>
                  <Input type="number" value={editingItem.sort_order || 1} onChange={e => setEditingItem({
                ...editingItem,
                sort_order: parseInt(e.target.value)
              })} />
                </div>
              </>}
            
            {/* 跟进阶段配置表单 */}
            {activeModule === 'followup_stage' && <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">阶段编码</label>
                  <Input value={editingItem.stage_code || ''} onChange={e => setEditingItem({
                ...editingItem,
                stage_code: e.target.value
              })} placeholder="例如: communication" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">阶段名称</label>
                  <Input value={editingItem.stage_name || ''} onChange={e => setEditingItem({
                ...editingItem,
                stage_name: e.target.value
              })} placeholder="例如: 沟通" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">阶段图标</label>
                  <Input value={editingItem.stage_icon || ''} onChange={e => setEditingItem({
                ...editingItem,
                stage_icon: e.target.value
              })} placeholder="例如: message-circle" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">排序</label>
                  <Input type="number" value={editingItem.sort_order || 1} onChange={e => setEditingItem({
                ...editingItem,
                sort_order: parseInt(e.target.value)
              })} />
                </div>
              </>}
            
            {/* 跟进方式配置表单 */}
            {activeModule === 'followup_method' && <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">方式编码</label>
                  <Input value={editingItem.method_code || ''} onChange={e => setEditingItem({
                ...editingItem,
                method_code: e.target.value
              })} placeholder="例如: phone" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">方式名称</label>
                  <Input value={editingItem.method_name || ''} onChange={e => setEditingItem({
                ...editingItem,
                method_name: e.target.value
              })} placeholder="例如: 电话" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">方式图标</label>
                  <Input value={editingItem.method_icon || ''} onChange={e => setEditingItem({
                ...editingItem,
                method_icon: e.target.value
              })} placeholder="例如: phone" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">排序</label>
                  <Input type="number" value={editingItem.sort_order || 1} onChange={e => setEditingItem({
                ...editingItem,
                sort_order: parseInt(e.target.value)
              })} />
                </div>
              </>}
            
            {/* 跟进结果配置表单 */}
            {activeModule === 'followup_result' && <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">结果编码</label>
                  <Input value={editingItem.result_code || ''} onChange={e => setEditingItem({
                ...editingItem,
                result_code: e.target.value
              })} placeholder="例如: continue" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">结果名称</label>
                  <Input value={editingItem.result_name || ''} onChange={e => setEditingItem({
                ...editingItem,
                result_name: e.target.value
              })} placeholder="例如: 继续跟进" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">结果类型</label>
                  <Select value={editingItem.result_type || 'normal'} onValueChange={value => setEditingItem({
                ...editingItem,
                result_type: value
              })}>
                    <SelectTrigger>
                      <SelectValue placeholder="选择结果类型" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">普通</SelectItem>
                      <SelectItem value="scheduled">计划性</SelectItem>
                      <SelectItem value="negative">负面</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">排序</label>
                  <Input type="number" value={editingItem.sort_order || 1} onChange={e => setEditingItem({
                ...editingItem,
                sort_order: parseInt(e.target.value)
              })} />
                </div>
              </>}
            
            {/* 试驾车型配置表单 */}
            {activeModule === 'test_drive_vehicle' && <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">车型编码</label>
                  <Input value={editingItem.vehicle_code || ''} onChange={e => setEditingItem({
                ...editingItem,
                vehicle_code: e.target.value
              })} placeholder="例如: model_3" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">车型名称</label>
                  <Input value={editingItem.vehicle_name || ''} onChange={e => setEditingItem({
                ...editingItem,
                vehicle_name: e.target.value
              })} placeholder="例如: Model 3" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">排序</label>
                  <Input type="number" value={editingItem.sort_order || 1} onChange={e => setEditingItem({
                ...editingItem,
                sort_order: parseInt(e.target.value)
              })} />
                </div>
              </>}
            
            {/* 阶段等级联动配置表单 */}
            {activeModule === 'stage_level_mapping' && <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">阶段编码</label>
                  <Input value={editingItem.stage_code || ''} onChange={e => setEditingItem({
                ...editingItem,
                stage_code: e.target.value
              })} placeholder="例如: 沟通" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">阶段名称</label>
                  <Input value={editingItem.stage_name || ''} onChange={e => setEditingItem({
                ...editingItem,
                stage_name: e.target.value
              })} placeholder="例如: 沟通" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">允许的客户等级</label>
                  <div className="flex flex-wrap gap-2">
                    {['A', 'B', 'C', 'D'].map(level => <label key={level} className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100">
                        <input type="checkbox" checked={editingItem.allowed_levels?.includes(level) || false} onChange={e => {
                    const levels = editingItem.allowed_levels || [];
                    if (e.target.checked) {
                      setEditingItem({
                        ...editingItem,
                        allowed_levels: [...levels, level]
                      });
                    } else {
                      setEditingItem({
                        ...editingItem,
                        allowed_levels: levels.filter(l => l !== level)
                      });
                    }
                  }} className="w-4 h-4 text-blue-600 rounded" />
                        <span className="text-sm font-medium">{level}级</span>
                      </label>)}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">配置说明</label>
                  <Input value={editingItem.description || ''} onChange={e => setEditingItem({
                ...editingItem,
                description: e.target.value
              })} placeholder="例如: 沟通阶段允许所有等级的客户" />
                </div>
              </>}
          </div>
          
          {/* 底部按钮 */}
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex space-x-3 z-50 px-[10px] py-[10px]">
            <Button variant="outline" className="flex-1 rounded-full" onClick={handleCancel}>
              取消
            </Button>
            <Button className="flex-1 bg-red-500 hover:bg-red-600 text-white rounded-full" onClick={handleSave}>
              保存
            </Button>
          </div>
        </div>
      </div>;
  };

  // 渲染配置列表项
  const renderConfigItem = (item, index) => {
    const getItemName = () => {
      switch (activeModule) {
        case 'customer_level':
          return item.level_name;
        case 'followup_stage':
          return item.stage_name;
        case 'followup_method':
          return item.method_name;
        case 'followup_result':
          return item.result_name;
        case 'test_drive_vehicle':
          return item.vehicle_name;
        case 'stage_level_mapping':
          return item.stage_name;
        default:
          return '';
      }
    };
    const getItemCode = () => {
      switch (activeModule) {
        case 'customer_level':
          return item.level_code;
        case 'followup_stage':
          return item.stage_code;
        case 'followup_method':
          return item.method_code;
        case 'followup_result':
          return item.result_code;
        case 'test_drive_vehicle':
          return item.vehicle_code;
        case 'stage_level_mapping':
          return item.stage_code;
        default:
          return '';
      }
    };
    return <div key={item._id || index} className="bg-white rounded-xl p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1">
            {/* 颜色/图标指示器 */}
            {activeModule === 'customer_level' && <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm" style={{
            backgroundColor: item.level_color
          }}>
                {item.level_code}
              </div>}
            
            {activeModule === 'followup_stage' && <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-blue-600" />
              </div>}
            
            {activeModule === 'followup_method' && <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <Phone className="w-5 h-5 text-green-600" />
              </div>}
            
            {activeModule === 'followup_result' && <div className={`w-10 h-10 rounded-full flex items-center justify-center ${item.result_type === 'negative' ? 'bg-red-100' : item.result_type === 'scheduled' ? 'bg-orange-100' : 'bg-gray-100'}`}>
                <Calendar className={`w-5 h-5 ${item.result_type === 'negative' ? 'text-red-600' : item.result_type === 'scheduled' ? 'text-orange-600' : 'text-gray-600'}`} />
              </div>}
            
            {activeModule === 'test_drive_vehicle' && <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                <Car className="w-5 h-5 text-purple-600" />
              </div>}
            
            {activeModule === 'stage_level_mapping' && <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                <Settings className="w-5 h-5 text-indigo-600" />
              </div>}
            
            {/* 配置信息 */}
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-medium text-gray-900">{getItemName()}</span>
                <span className={`px-2 py-0.5 rounded text-xs ${item.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {item.is_active ? '启用' : '禁用'}
                </span>
              </div>
              <div className="text-sm text-gray-500 mt-0.5">{getItemCode()}</div>
              
              {/* 阶段等级联动的特殊显示 */}
              {activeModule === 'stage_level_mapping' && item.allowed_levels && <div className="flex items-center gap-1 mt-1">
                  {['A', 'B', 'C', 'D'].map(level => <span key={level} className={`px-2 py-0.5 rounded text-xs ${item.allowed_levels.includes(level) ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-400'}`}>
                      {level}级
                    </span>)}
                </div>}
              
              {/* 阶段等级联动的描述 */}
              {activeModule === 'stage_level_mapping' && item.description && <div className="text-xs text-gray-400 mt-1">{item.description}</div>}
            </div>
          </div>
          
          {/* 操作按钮 */}
          <div className="flex items-center gap-2">
            <button onClick={() => handleToggleActive(item)} className={`p-2 rounded-full ${item.is_active ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
              <Check className="w-4 h-4" />
            </button>
            <button onClick={() => handleEdit(item)} className="p-2 rounded-full bg-blue-100 text-blue-600">
              <Edit2 className="w-4 h-4" />
            </button>
            <button onClick={() => handleDelete(item)} className="p-2 rounded-full bg-red-100 text-red-600">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>;
  };
  return <div className="min-h-screen bg-gray-50">
      {/* 顶部导航栏 */}
      <div className="bg-white px-4 py-3 flex items-center border-b border-gray-100 sticky top-0 z-10">
        <button onClick={() => $w.utils.navigateBack()} className="w-5 h-5 mr-3 cursor-pointer text-gray-700">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="flex-1 text-center text-lg font-semibold text-gray-900 pr-8">后端配置管理</h1>
      </div>
      
      {/* 配置模块列表 */}
      <div className="p-4">
        <div className="grid grid-cols-2 gap-3 mb-6">
          {configModules.map(module => {
          const Icon = module.icon;
          return <button key={module.id} onClick={() => setActiveModule(module.id)} className={`p-4 rounded-xl text-left transition-all ${activeModule === module.id ? 'bg-white shadow-md ring-2 ring-red-500' : 'bg-white shadow-sm hover:shadow-md'}`}>
                <div className={`w-10 h-10 rounded-full ${module.color} flex items-center justify-center mb-3`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="font-medium text-gray-900 text-sm">{module.name}</div>
                <div className="text-xs text-gray-500 mt-1">
                  {module.id === 'customer_level' && `${customerLevels.length} 条`}
                  {module.id === 'followup_stage' && `${followupStages.length} 条`}
                  {module.id === 'followup_method' && `${followupMethods.length} 条`}
                  {module.id === 'followup_result' && `${followupResults.length} 条`}
                  {module.id === 'test_drive_vehicle' && `${testDriveVehicles.length} 条`}
                  {module.id === 'stage_level_mapping' && `${stageLevelMappings.length} 条`}
                </div>
              </button>;
        })}
        </div>
        
        {/* 当前模块配置列表 */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">
              {configModules.find(m => m.id === activeModule)?.name}
            </h2>
            <Button size="sm" className="bg-red-500 hover:bg-red-600 text-white" onClick={handleAdd}>
              <Plus className="w-4 h-4 mr-1" />
              添加
            </Button>
          </div>
          
          <div className="space-y-3">
            {getCurrentConfig().map((item, index) => renderConfigItem(item, index))}
            
            {getCurrentConfig().length === 0 && <div className="text-center py-8 text-gray-500">
                暂无配置数据
              </div>}
          </div>
        </div>
      </div>
      
      {/* 编辑表单弹窗 */}
      {editingItem && renderEditForm()}
    </div>;
}