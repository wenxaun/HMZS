// @ts-ignore;
import React, { useState, useEffect } from 'react';
// @ts-ignore;
import { useToast, Button, Tabs, TabsContent, TabsList, TabsTrigger, Avatar, AvatarImage, AvatarFallback } from '@/components/ui';
// @ts-ignore;
import { Calendar, Filter } from 'lucide-react';

import { TabBar } from '@/components/TabBar';
import { OverviewCard } from '@/components/OverviewCard';
import { TodoList } from '@/components/TodoItem';
import { QuickActionGrid } from '@/components/QuickAction';
export default function Home(props) {
  const {
    $w
  } = props;
  const {
    toast
  } = useToast();
  const [activeTab, setActiveTab] = useState('day');
  const [overviewData, setOverviewData] = useState({
    customers: 0,
    leads: 0,
    appointments: 0,
    smallDeposit: 0,
    bigDeposit: 0,
    defeated: 0
  });
  const [todoData, setTodoData] = useState([]);
  const [loading, setLoading] = useState(false);

  // 获取今日日期范围
  const getTodayRange = () => {
    const today = new Date();
    const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const endOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 59);
    return {
      start: startOfDay,
      end: endOfDay
    };
  };

  // 获取本周日期范围
  const getWeekRange = () => {
    const today = new Date();
    const dayOfWeek = today.getDay() || 7; // 将周日的0转为7
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - dayOfWeek + 1);
    startOfWeek.setHours(0, 0, 0, 0);
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59, 999);
    return {
      start: startOfWeek,
      end: endOfWeek
    };
  };

  // 获取本月日期范围
  const getMonthRange = () => {
    const today = new Date();
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0, 23, 59, 59);
    return {
      start: startOfMonth,
      end: endOfMonth
    };
  };

  // 获取日期范围
  const getDateRange = () => {
    switch (activeTab) {
      case 'day':
        return getTodayRange();
      case 'week':
        return getWeekRange();
      case 'month':
        return getMonthRange();
      default:
        return getTodayRange();
    }
  };

  // 查询概览统计数据 - 从 order_status_stats 数据模型获取
  const fetchOverviewData = async () => {
    try {
      setLoading(true);
      const dateRange = getDateRange();
      const startDateStr = dateRange.start.toISOString().split('T')[0];
      const endDateStr = dateRange.end.toISOString().split('T')[0];
      const result = await $w.cloud.callModel({
        name: 'order_status_stats',
        methodName: 'wedaGetRecords',
        params: {
          filter: {
            where: {
              $and: [{
                stat_date: {
                  $gte: startDateStr
                }
              }, {
                stat_date: {
                  $lte: endDateStr
                }
              }, {
                period_type: {
                  $eq: activeTab
                }
              }, {
                is_active: {
                  $eq: true
                }
              }]
            }
          }
        }
      });
      const records = result?.data?.records || [];
      if (records.length > 0) {
        const stat = records[0];
        setOverviewData({
          customers: stat.customers || 0,
          leads: stat.leads || 0,
          appointments: stat.appointments || 0,
          smallDeposit: stat.small_deposit || 0,
          bigDeposit: stat.big_deposit || 0,
          defeated: stat.defeated || 0
        });
      } else {
        // 无数据时重置为0
        setOverviewData({
          customers: 0,
          leads: 0,
          appointments: 0,
          smallDeposit: 0,
          bigDeposit: 0,
          defeated: 0
        });
      }
    } catch (error) {
      console.error('获取概览数据失败:', error);
      toast({
        title: '数据加载失败',
        description: '无法获取概览统计数据',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  // 查询今日待办数据 - 从 today_todo 数据模型获取
  const fetchTodoData = async () => {
    try {
      const today = getTodayRange();
      const todayStartStr = today.start.toISOString();
      const todayEndStr = today.end.toISOString();
      const result = await $w.cloud.callModel({
        name: 'today_todo',
        methodName: 'wedaGetRecords',
        params: {
          filter: {
            where: {
              $and: [{
                deadline: {
                  $gte: todayStartStr
                }
              }, {
                deadline: {
                  $lte: todayEndStr
                }
              }, {
                is_active: {
                  $eq: true
                }
              }]
            }
          }
        }
      });
      const records = result?.data?.records || [];

      // 按待办类型分组统计
      const todoTypeMap = {
        '沟通': {
          id: 1,
          title: '客户沟通',
          icon: 'MessageSquare',
          count: 0
        },
        '跟进': {
          id: 2,
          title: '客户跟进',
          icon: 'UserCheck',
          count: 0
        },
        '订单': {
          id: 3,
          title: '订单任务',
          icon: 'FileText',
          count: 0
        },
        '预约': {
          id: 4,
          title: '预约管理',
          icon: 'Calendar',
          count: 0
        }
      };
      records.forEach(record => {
        const type = record.todo_type;
        if (todoTypeMap[type]) {
          todoTypeMap[type].count += record.count || 1;
        }
      });
      const todoItems = Object.values(todoTypeMap).map(item => ({
        id: item.id,
        type: Object.keys(todoTypeMap).find(key => todoTypeMap[key].id === item.id),
        title: item.title,
        icon: item.icon,
        count: item.count
      }));
      setTodoData(todoItems);
    } catch (error) {
      console.error('获取待办数据失败:', error);
      toast({
        title: '数据加载失败',
        description: '无法获取今日待办数据',
        variant: 'destructive'
      });
    }
  };

  // 页面可见性变化时刷新数据
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        fetchOverviewData();
        fetchTodoData();
      }
    };
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', handleVisibilityChange);
    }
    return () => {
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', handleVisibilityChange);
      }
    };
  }, [activeTab]);

  // 初始化加载数据
  useEffect(() => {
    fetchOverviewData();
    fetchTodoData();
  }, []);

  // 检查登录状态 - 低码环境不需要手动跳转登录
  // 未登录时显示提示
  if (!$w.auth.currentUser?.userId) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto mb-4" />
          <p className="text-gray-600">正在加载...</p>
        </div>
      </div>;
  }
  const currentUser = $w.auth.currentUser;
  const handleTabChange = value => {
    setActiveTab(value);
    toast({
      title: '筛选变更',
      description: `已切换至${value === 'day' ? '今日' : value === 'week' ? '本周' : '本月'}数据`
    });
  };
  const handleTodoClick = item => {
    toast({
      title: '待办事项',
      description: `查看${item.title}详情`
    });
  };
  const handleQuickAction = action => {
    if (action.title === '客户管理') {
      $w.utils.navigateTo({
        pageId: 'customer-management',
        params: {}
      });
    } else if (action.title === '订单管理') {
      $w.utils.navigateTo({
        pageId: 'order-management',
        params: {}
      });
    } else if (action.title === '试驾管理') {
      $w.utils.navigateTo({
        pageId: 'test-drive-booking',
        params: {}
      });
    } else {
      toast({
        title: '功能入口',
        description: `进入${action.title}`
      });
    }
  };
  return <div className="min-h-screen bg-[#F3F4F6] pb-20">
      {/* 顶部个人信息 */}
      <div className="bg-gradient-to-br from-[#1E3A5F] to-[#2D5A88] text-white p-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center space-x-4">
          <Avatar className="w-16 h-16 border-2 border-white/30">
            <AvatarImage src={currentUser.avatarUrl} alt={currentUser.name} />
            <AvatarFallback className="bg-white/20 text-white text-lg">
              {currentUser.name?.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h2 className="text-xl font-bold">{currentUser.name}</h2>
            <p className="text-sm text-white/80">{currentUser.nickName || '销售顾问'}</p>
          </div>
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/20" onClick={() => {
          toast({
            title: '通知',
            description: '暂无新通知'
          });
        }}>
            <Calendar className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* 概览板块 */}
      <div className="px-4 -mt-6 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900 text-lg">数据概览</h3>
            <Tabs value={activeTab} onValueChange={handleTabChange} className="w-auto">
              <TabsList className="grid grid-cols-3 w-[180px] bg-gray-100">
                <TabsTrigger value="day" className="text-xs data-[state=active]:bg-[#1E3A5F] data-[state=active]:text-white">
                  日
                </TabsTrigger>
                <TabsTrigger value="week" className="text-xs data-[state=active]:bg-[#1E3A5F] data-[state=active]:text-white">
                  周
                </TabsTrigger>
                <TabsTrigger value="month" className="text-xs data-[state=active]:bg-[#1E3A5F] data-[state=active]:text-white">
                  月
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
          <OverviewCard data={overviewData} />
        </div>
      </div>

      {/* 今日待办 */}
      <div className="px-4 mt-6">
        <div className="bg-white rounded-2xl shadow-lg p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900 text-lg">今日待办</h3>
            <Button variant="ghost" size="sm" className="text-[#1E3A5F] hover:bg-[#1E3A5F]/10" onClick={() => {
            toast({
              title: '查看全部',
              description: '正在加载全部待办事项'
            });
          }}>
              查看全部
            </Button>
          </div>
          <TodoList items={todoData} onItemClick={handleTodoClick} />
        </div>
      </div>

      {/* 常用功能 */}
      <div className="px-4 mt-6 mb-6">
        <div className="bg-white rounded-2xl shadow-lg p-5">
          <h3 className="font-bold text-gray-900 text-lg mb-4">常用功能</h3>
          <QuickActionGrid onActionClick={handleQuickAction} />
        </div>
      </div>

      <TabBar currentPage="home" onNavigate={pageId => $w.utils.navigateTo({
      pageId
    })} />
    </div>;
}