// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { useToast, Button, Avatar, AvatarImage, AvatarFallback, Tabs, TabsContent, TabsList, TabsTrigger, Progress } from '@/components/ui';
// @ts-ignore;
import { User, FileText, Trophy, Settings, Phone, Mail, MapPin, Calendar, ChevronRight, Award, Target, TrendingUp } from 'lucide-react';

import { TabBar } from '@/components/TabBar';
export default function Profile(props) {
  const {
    $w
  } = props;
  const {
    toast
  } = useToast();
  const [activeTab, setActiveTab] = useState('profile');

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
  const performance = {
    monthlyTarget: 20,
    currentCompleted: 15,
    quarterlyTarget: 60,
    quarterlyCompleted: 45,
    customerSatisfaction: 95,
    ranking: 3
  };
  const incentives = [{
    id: 1,
    title: '月度销冠',
    reward: '5000元',
    status: '进行中',
    progress: 75
  }, {
    id: 2,
    title: '客户满意度奖',
    reward: '2000元',
    status: '已完成',
    progress: 100
  }, {
    id: 3,
    title: '新客户开发奖',
    reward: '3000元',
    status: '进行中',
    progress: 60
  }];
  const menuItems = [{
    id: 1,
    title: '个人档案',
    icon: User,
    color: 'text-blue-600',
    bg: 'bg-blue-50'
  }, {
    id: 2,
    title: '我的业绩',
    icon: TrendingUp,
    color: 'text-green-600',
    bg: 'bg-green-50'
  }, {
    id: 3,
    title: '考核激励',
    icon: Trophy,
    color: 'text-amber-600',
    bg: 'bg-amber-50'
  }, {
    id: 4,
    title: '系统设置',
    icon: Settings,
    color: 'text-gray-600',
    bg: 'bg-gray-50'
  }];
  const handleMenuClick = item => {
    toast({
      title: item.title,
      description: `进入${item.title}页面`
    });
  };
  return <div className="min-h-screen bg-[#F3F4F6] pb-20">
      {/* 顶部个人信息 */}
      <div className="bg-gradient-to-br from-[#1E3A5F] to-[#2D5A88] text-white p-6 rounded-b-3xl shadow-lg">
        <div className="flex flex-col items-center space-y-4">
          <Avatar className="w-24 h-24 border-4 border-white/30 shadow-xl">
            <AvatarImage src={currentUser.avatarUrl} alt={currentUser.name} />
            <AvatarFallback className="bg-white/20 text-white text-2xl">
              {currentUser.name?.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div className="text-center">
            <h2 className="text-2xl font-bold">{currentUser.name}</h2>
            <p className="text-sm text-white/80 mt-1">{currentUser.nickName}</p>
          </div>
          <div className="flex space-x-8 text-center">
            <div>
              <p className="text-2xl font-bold">{performance.currentCompleted}</p>
              <p className="text-xs text-white/70">本月成交</p>
            </div>
            <div>
              <p className="text-2xl font-bold">{performance.ranking}</p>
              <p className="text-xs text-white/70">部门排名</p>
            </div>
            <div>
              <p className="text-2xl font-bold">{performance.customerSatisfaction}%</p>
              <p className="text-xs text-white/70">满意度</p>
            </div>
          </div>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="px-4 -mt-6 relative z-10">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-3 w-full bg-white rounded-xl p-1 shadow-lg">
            <TabsTrigger value="profile" className="text-sm data-[state=active]:bg-[#1E3A5F] data-[state=active]:text-white">
              个人档案
            </TabsTrigger>
            <TabsTrigger value="performance" className="text-sm data-[state=active]:bg-[#1E3A5F] data-[state=active]:text-white">
              考核激励
            </TabsTrigger>
            <TabsTrigger value="settings" className="text-sm data-[state=active]:bg-[#1E3A5F] data-[state=active]:text-white">
              设置
            </TabsTrigger>
          </TabsList>

          {/* 个人档案 */}
          <TabsContent value="profile" className="mt-6 space-y-4">
            <div className="bg-white rounded-2xl shadow-lg p-5">
              <h3 className="font-bold text-gray-900 text-lg mb-4">基本信息</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <Phone className="w-5 h-5 text-[#1E3A5F]" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600">联系电话</p>
                    <p className="font-medium text-gray-900">{currentUser.phone}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <Mail className="w-5 h-5 text-[#1E3A5F]" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600">电子邮箱</p>
                    <p className="font-medium text-gray-900">{currentUser.email}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <MapPin className="w-5 h-5 text-[#1E3A5F]" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600">所属部门</p>
                    <p className="font-medium text-gray-900">{currentUser.department}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <Calendar className="w-5 h-5 text-[#1E3A5F]" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600">入职时间</p>
                    <p className="font-medium text-gray-900">{currentUser.joinDate}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 快捷菜单 */}
            <div className="bg-white rounded-2xl shadow-lg p-5">
              <h3 className="font-bold text-gray-900 text-lg mb-4">功能菜单</h3>
              <div className="space-y-2">
                {menuItems.map(item => {
                const Icon = item.icon;
                return <div key={item.id} onClick={() => handleMenuClick(item)} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${item.bg}`}>
                          <Icon className={`w-5 h-5 ${item.color}`} />
                        </div>
                        <span className="font-medium text-gray-900">{item.title}</span>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </div>;
              })}
              </div>
            </div>
          </TabsContent>

          {/* 考核激励 */}
          <TabsContent value="performance" className="mt-6 space-y-4">
            <div className="bg-white rounded-2xl shadow-lg p-5">
              <h3 className="font-bold text-gray-900 text-lg mb-4">业绩目标</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-600">月度目标</span>
                    <span className="text-sm font-medium">
                      {performance.currentCompleted}/{performance.monthlyTarget}
                    </span>
                  </div>
                  <Progress value={performance.currentCompleted / performance.monthlyTarget * 100} className="h-3" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-600">季度目标</span>
                    <span className="text-sm font-medium">
                      {performance.quarterlyCompleted}/{performance.quarterlyTarget}
                    </span>
                  </div>
                  <Progress value={performance.quarterlyCompleted / performance.quarterlyTarget * 100} className="h-3" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-5">
              <h3 className="font-bold text-gray-900 text-lg mb-4">激励项目</h3>
              <div className="space-y-4">
                {incentives.map(item => <div key={item.id} className="border border-gray-100 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{item.title}</h4>
                      <span className={`text-xs px-2 py-1 rounded-full ${item.status === '已完成' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                        {item.status}
                      </span>
                    </div>
                    <p className="text-sm text-[#1E3A5F] font-medium mb-2">奖励：{item.reward}</p>
                    <Progress value={item.progress} className="h-2" />
                  </div>)}
              </div>
            </div>
          </TabsContent>

          {/* 设置 */}
          <TabsContent value="settings" className="mt-6 space-y-4">
            <div className="bg-white rounded-2xl shadow-lg p-5">
              <h3 className="font-bold text-gray-900 text-lg mb-4">系统设置</h3>
              <div className="space-y-2">
                {[{
                title: '消息通知',
                desc: '管理推送通知'
              }, {
                title: '隐私设置',
                desc: '管理个人信息可见性'
              }, {
                title: '修改密码',
                desc: '更改登录密码'
              }, {
                title: '关于我们',
                desc: '查看版本信息'
              }].map((item, index) => <div key={index} onClick={() => {
                toast({
                  title: item.title,
                  description: '功能开发中'
                });
              }} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                    <div>
                      <p className="font-medium text-gray-900">{item.title}</p>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>)}
              </div>
            </div>

            <Button variant="destructive" className="w-full" onClick={() => {
            toast({
              title: '退出登录',
              description: '退出功能开发中'
            });
          }}>
              退出登录
            </Button>
          </TabsContent>
        </Tabs>
      </div>

      <TabBar currentPage="profile" onNavigate={pageId => $w.utils.navigateTo({
      pageId
    })} />
    </div>;
}