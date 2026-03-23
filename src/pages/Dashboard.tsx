import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';
import StatCard from '../components/StatCard';
import MessagesView from '../components/MessagesView';
import SavedSkillsView from '../components/SavedSkillsView';
import ThemeToggle from '../components/ThemeToggle';
import { fetchDashboardStats, fetchProjects, fetchActivities } from '../services/api';
import { StatData, Project, Activity } from '../types';
import { useStore } from '../store/useStore';

const MENU_ITEMS = [
  { id: 'overview', name: '总览', icon: 'dashboard' },
  { id: 'projects', name: '我的项目', icon: 'work', badge: '2' },
  { id: 'messages', name: '消息', icon: 'chat', badge: '5' },
  { id: 'saved', name: '我的收藏', icon: 'favorite' },
  { id: 'earnings', name: '收益', icon: 'payments' },
  { id: 'settings', name: '设置', icon: 'settings' }
];

export default function Dashboard() {
  const [activeMenu, setActiveMenu] = useState('overview');
  const [stats, setStats] = useState<StatData[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
  const [passwordUpdated, setPasswordUpdated] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const { user, logout, isSidebarOpen, toggleSidebar } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const [statsData, projectsData, activitiesData] = await Promise.all([
          fetchDashboardStats(),
          fetchProjects(),
          fetchActivities()
        ]);
        setStats(statsData);
        setProjects(projectsData);
        setActivities(activitiesData);
      } catch (error) {
        console.error("Failed to load dashboard data", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSaveProfile = () => {
    setIsSavingProfile(true);
    setTimeout(() => {
      setIsSavingProfile(false);
      setProfileSaved(true);
      setTimeout(() => setProfileSaved(false), 3000);
    }, 800);
  };

  const handleUpdatePassword = () => {
    if (!newPassword) {
      setPasswordError('请输入新密码');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('两次输入的密码不一致');
      return;
    }
    setPasswordError('');
    setIsUpdatingPassword(true);
    setTimeout(() => {
      setIsUpdatingPassword(false);
      setPasswordUpdated(true);
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => setPasswordUpdated(false), 3000);
    }, 800);
  };

  // ProtectedRoute 已经拦截了未登录状态，这里做个双重保险
  if (!user) return null;

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen text-gray-800 dark:text-gray-100 font-display flex transition-colors duration-300">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex-shrink-0 h-screen overflow-y-auto flex flex-col transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="p-6">
          <Logo className="mb-10" />

          <div className="flex items-center gap-4 mb-8 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl transition-colors">
            <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full border-2 border-white dark:border-gray-700 shadow-sm" referrerPolicy="no-referrer" />
            <div>
              <div className="font-bold text-gray-900 dark:text-gray-100 text-sm">{user.name}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">{user.title}</div>
            </div>
          </div>

          <nav className="space-y-2">
            {MENU_ITEMS.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveMenu(item.id);
                  if (window.innerWidth < 768) {
                    toggleSidebar();
                  }
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 group ${
                  activeMenu === item.id
                    ? 'bg-primary text-white shadow-md shadow-primary/20 translate-x-1'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 hover:translate-x-1'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span 
                    className={`material-symbols-outlined text-[20px] transition-transform duration-300 ${
                      activeMenu === item.id ? 'scale-110' : 'group-hover:scale-110'
                    }`}
                    style={{ fontVariationSettings: activeMenu === item.id ? "'FILL' 1" : "'FILL' 0" }}
                  >
                    {item.icon}
                  </span>
                  {item.name}
                </div>
                {item.badge && (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition-colors ${
                    activeMenu === item.id 
                      ? 'bg-white/20 text-white' 
                      : 'bg-red-100 text-red-600 group-hover:bg-red-200'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>
        
        <div className="p-6 mt-auto">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 text-gray-500 hover:text-red-500 text-sm font-medium py-2 mb-4 transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">logout</span>
            退出登录
          </button>
          <div className="bg-gradient-to-br from-primary-10 to-purple-50 dark:from-primary-900/20 dark:to-purple-900/20 p-4 rounded-xl border border-primary-20 dark:border-primary-900/30">
            <div className="font-bold text-gray-900 dark:text-white text-sm mb-1">升级专业版</div>
            <div className="text-xs text-gray-600 dark:text-gray-400 mb-3">获取更多曝光和高级分析功能</div>
            <button className="w-full bg-white dark:bg-gray-800 text-primary dark:text-blue-400 text-xs font-bold py-2 rounded-lg border border-primary-20 dark:border-gray-700 hover:bg-primary-10 dark:hover:bg-gray-700 transition-colors">
              了解详情
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden bg-[#F8FAFC] dark:bg-[#0B1120] relative transition-colors w-full">
        {/* Header */}
        <header className="flex-shrink-0 px-4 md:px-8 py-4 bg-white/80 dark:bg-[#0B1120]/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 z-20 transition-colors">
          <div className="flex items-center gap-3">
            <button 
              onClick={toggleSidebar}
              className="md:hidden p-2 -ml-2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <div className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">
              {activeMenu === 'overview' && `欢迎回来，${user.name.split(' ')[0]}`}
              {activeMenu === 'projects' && '我的项目'}
              {activeMenu === 'messages' && '消息中心'}
              {activeMenu === 'saved' && '我的收藏'}
              {activeMenu === 'earnings' && '收益统计'}
              {activeMenu === 'settings' && '账号设置'}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link to="/marketplace" className="hidden sm:flex items-center justify-center px-4 py-2 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-primary dark:hover:text-blue-400 hover:border-primary/30 dark:hover:border-blue-500/30 transition-all duration-300 gap-2 group hover:shadow-md hover:-translate-y-0.5">
              <span className="material-symbols-outlined text-[18px] group-hover:rotate-12 transition-transform duration-300">explore</span>
              浏览市场
            </Link>
            <button onClick={() => navigate('/create-skill')} className="relative overflow-hidden group bg-primary text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-primary/40 flex items-center gap-2 transform hover:-translate-y-0.5">
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></div>
              <span className="material-symbols-outlined text-[18px] group-hover:rotate-90 transition-transform duration-300 relative z-10">add</span>
              <span className="relative z-10">发布新技能</span>
            </button>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <div className={`flex-1 overflow-y-auto custom-scrollbar ${activeMenu === 'messages' ? 'p-0 sm:p-6' : 'p-6 md:p-8'}`}>
          <div className={activeMenu === 'messages' ? 'h-full max-w-7xl mx-auto' : 'max-w-7xl mx-auto space-y-8'}>
            {isLoading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            ) : (
              <>
                {activeMenu === 'overview' && (
                  <>
                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                      {stats.map((stat, index) => (
                        <StatCard key={index} stat={stat} />
                      ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      {/* Active Projects */}
                      <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden transition-colors">
                          <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                            <div className="text-lg font-bold text-gray-900 dark:text-white">进行中的项目</div>
                            <button className="text-sm text-primary dark:text-blue-400 font-medium hover:underline">查看全部</button>
                          </div>
                          <div className="divide-y divide-gray-100 dark:divide-gray-800">
                            {projects.map(project => (
                              <div key={project.id} className="p-6 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                <div className="flex justify-between items-start mb-4">
                                  <div>
                                    <div className="font-bold text-gray-900 dark:text-white mb-1">{project.title}</div>
                                    <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-4">
                                      <span className="flex items-center gap-1">
                                        <span className="material-symbols-outlined text-[16px]">business</span>
                                        {project.client}
                                      </span>
                                      <span className="flex items-center gap-1">
                                        <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                                        截止: {project.deadline}
                                      </span>
                                    </div>
                                  </div>
                                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                    project.status === '进行中' ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' :
                                    project.status === '待审核' ? 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' :
                                    'bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400'
                                  }`}>
                                    {project.status}
                                  </span>
                                </div>
                                <div>
                                  <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
                                    <span>进度</span>
                                    <span>{project.progress}%</span>
                                  </div>
                                  <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2">
                                    <div 
                                      className={`h-2 rounded-full ${
                                        project.progress === 100 ? 'bg-green-500' : 'bg-primary dark:bg-blue-500'
                                      }`}
                                      style={{ width: `${project.progress}%` }}
                                    ></div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Recent Activity */}
                      <div className="space-y-6">
                        <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm p-6 transition-colors">
                          <div className="text-lg font-bold text-gray-900 dark:text-white mb-6">近期动态</div>
                          <div className="space-y-6">
                            {activities.map((activity, index) => (
                              <div key={activity.id} className="flex gap-4 relative">
                                {index !== activities.length - 1 && (
                                  <div className="absolute left-5 top-10 bottom-[-24px] w-px bg-gray-100 dark:bg-gray-800"></div>
                                )}
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${activity.color} dark:bg-opacity-20`}>
                                  <span className="material-symbols-outlined text-[20px]">{activity.icon}</span>
                                </div>
                                <div>
                                  <div className="text-sm text-gray-800 dark:text-gray-200 font-medium mb-1">{activity.content}</div>
                                  <div className="text-xs text-gray-400 dark:text-gray-500">{activity.time}</div>
                                </div>
                              </div>
                            ))}
                          </div>
                          <button className="w-full mt-8 py-2 text-sm text-gray-600 dark:text-gray-400 font-medium border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                            查看所有动态
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {activeMenu === 'saved' && <SavedSkillsView />}

                {activeMenu === 'projects' && (
                  <div className="animate-in fade-in duration-300">
                    <div className="flex justify-between items-center mb-6">
                      <div className="text-xl font-bold text-gray-900 dark:text-white">我的项目</div>
                      <div className="flex gap-2">
                        <button className="px-4 py-2 text-sm font-medium bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">全部</button>
                        <button className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg shadow-sm">进行中</button>
                        <button className="px-4 py-2 text-sm font-medium bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">已完成</button>
                      </div>
                    </div>
                    <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden transition-colors">
                      <div className="divide-y divide-gray-100 dark:divide-gray-800">
                        {projects.map(project => (
                          <div key={project.id} className="p-6 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group">
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <div className="font-bold text-gray-900 dark:text-white mb-1 group-hover:text-primary dark:group-hover:text-blue-400 transition-colors">{project.title}</div>
                                <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-4">
                                  <span className="flex items-center gap-1">
                                    <span className="material-symbols-outlined text-[16px]">business</span>
                                    {project.client}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                                    截止: {project.deadline}
                                  </span>
                                </div>
                              </div>
                              <div className="flex flex-col items-end gap-2">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                  project.status === '进行中' ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' :
                                  project.status === '待审核' ? 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' :
                                  'bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400'
                                }`}>
                                  {project.status}
                                </span>
                                <button className="text-sm text-primary dark:text-blue-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                                  查看详情
                                </button>
                              </div>
                            </div>
                            <div>
                              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
                                <span>进度</span>
                                <span>{project.progress}%</span>
                              </div>
                              <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2">
                                <div 
                                  className={`h-2 rounded-full transition-all duration-1000 ${
                                    project.progress === 100 ? 'bg-green-500' : 'bg-primary dark:bg-blue-500'
                                  }`}
                                  style={{ width: `${project.progress}%` }}
                                ></div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeMenu === 'messages' && (
                  <MessagesView />
                )}

                {activeMenu === 'earnings' && (
                  <div className="animate-in fade-in duration-300">
                    <div className="text-xl font-bold text-gray-900 dark:text-white mb-6">收益统计</div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                      <div className="bg-gradient-to-br from-primary to-blue-700 rounded-3xl p-6 text-white shadow-lg shadow-primary/20 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl"></div>
                        <div className="text-primary-10 text-sm font-medium mb-2">可提现余额</div>
                        <div className="text-4xl font-bold mb-4">¥12,450.00</div>
                        <button className="bg-white text-primary px-4 py-2 rounded-xl text-sm font-bold shadow-sm hover:bg-gray-50 transition-colors">
                          立即提现
                        </button>
                      </div>
                      <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col justify-center transition-colors">
                        <div className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-2">本月预计收入</div>
                        <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">¥8,200.00</div>
                        <div className="flex items-center text-sm text-green-500 font-medium">
                          <span className="material-symbols-outlined text-[16px]">trending_up</span>
                          +15% 较上月
                        </div>
                      </div>
                      <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col justify-center transition-colors">
                        <div className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-2">总收入</div>
                        <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">¥45,800.00</div>
                        <div className="text-sm text-gray-400 dark:text-gray-500">来自 24 个已完成项目</div>
                      </div>
                    </div>

                    <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden transition-colors">
                      <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                        <div className="text-lg font-bold text-gray-900 dark:text-white">近期交易记录</div>
                        <button className="text-sm text-primary dark:text-blue-400 font-medium hover:underline">下载账单</button>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider">
                              <th className="p-4 font-medium">日期</th>
                              <th className="p-4 font-medium">项目名称</th>
                              <th className="p-4 font-medium">类型</th>
                              <th className="p-4 font-medium">金额</th>
                              <th className="p-4 font-medium">状态</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100 dark:divide-gray-800 text-sm">
                            {[
                              { date: '2026-03-20', name: '企业官网重构', type: '项目尾款', amount: '+¥3,000.00', status: '已到账' },
                              { date: '2026-03-15', name: '提现至银行卡', type: '提现', amount: '-¥5,000.00', status: '处理中' },
                              { date: '2026-03-10', name: '移动端App UI设计', type: '项目首款', amount: '+¥2,500.00', status: '已到账' },
                              { date: '2026-03-05', name: '品牌Logo设计', type: '全款', amount: '+¥1,200.00', status: '已到账' },
                            ].map((tx, i) => (
                              <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                <td className="p-4 text-gray-500 dark:text-gray-400">{tx.date}</td>
                                <td className="p-4 font-medium text-gray-900 dark:text-gray-200">{tx.name}</td>
                                <td className="p-4 text-gray-500 dark:text-gray-400">{tx.type}</td>
                                <td className={`p-4 font-bold ${tx.amount.startsWith('+') ? 'text-green-600 dark:text-green-400' : 'text-gray-900 dark:text-gray-200'}`}>{tx.amount}</td>
                                <td className="p-4">
                                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${tx.status === '已到账' ? 'bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400' : 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400'}`}>
                                    {tx.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {activeMenu === 'settings' && (
                  <div className="max-w-3xl space-y-6">
                    <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden animate-in fade-in duration-300 transition-colors">
                      <div className="p-6 border-b border-gray-100 dark:border-gray-800">
                        <div className="text-lg font-bold text-gray-900 dark:text-white">基本信息</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">更新您的个人资料和对外展示信息</div>
                      </div>
                      <div className="p-6 space-y-6">
                        <div className="flex items-center gap-6">
                          <img src={user.avatar} alt={user.name} className="w-20 h-20 rounded-full border-4 border-gray-50 dark:border-gray-800 object-cover" />
                          <div>
                            <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors mb-2">更换头像</button>
                            <div className="text-xs text-gray-500 dark:text-gray-400">支持 JPG, GIF 或 PNG 格式。最大 2MB。</div>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">姓名</label>
                            <input type="text" defaultValue={user.name} className="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-gray-900 dark:text-white" />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">职业头衔</label>
                            <input type="text" defaultValue={user.title} className="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-gray-900 dark:text-white" />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">个人简介</label>
                          <textarea rows={4} className="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-gray-900 dark:text-white resize-none" defaultValue="在这里写下关于你的介绍..."></textarea>
                        </div>
                      </div>
                      <div className="p-6 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-800 flex justify-end transition-colors">
                        <button 
                          onClick={handleSaveProfile}
                          disabled={isSavingProfile}
                          className="bg-primary text-white px-6 py-2 rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-70 flex items-center gap-2"
                        >
                          {isSavingProfile ? (
                            <><span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span> 保存中...</>
                          ) : profileSaved ? (
                            <><span className="material-symbols-outlined text-[18px]">check</span> 已保存</>
                          ) : (
                            '保存更改'
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden animate-in fade-in duration-300 delay-100 transition-colors">
                      <div className="p-6 border-b border-gray-100 dark:border-gray-800">
                        <div className="text-lg font-bold text-gray-900 dark:text-white">账号安全</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">管理您的密码和安全设置</div>
                      </div>
                      <div className="p-6 space-y-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">登录邮箱</label>
                          <input type="email" defaultValue="alex.wu@example.com" disabled className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400 outline-none" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">新密码</label>
                          <input 
                            type="password" 
                            placeholder="••••••••" 
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500" 
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">确认新密码</label>
                          <input 
                            type="password" 
                            placeholder="••••••••" 
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500" 
                          />
                          {passwordError && <div className="text-red-500 text-xs mt-1">{passwordError}</div>}
                        </div>
                      </div>
                      <div className="p-6 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-800 flex justify-end transition-colors">
                        <button 
                          onClick={handleUpdatePassword}
                          disabled={isUpdatingPassword}
                          className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 px-6 py-2 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-70 flex items-center gap-2"
                        >
                          {isUpdatingPassword ? (
                            <><span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span> 更新中...</>
                          ) : passwordUpdated ? (
                            <><span className="material-symbols-outlined text-green-500 text-[18px]">check</span> 已更新</>
                          ) : (
                            '更新密码'
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
