import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchSkillById } from '../services/api';
import { Skill } from '../types';
import { useStore } from '../store/useStore';
import ThemeToggle from '../components/ThemeToggle';
import Logo from '../components/Logo';

export default function SkillDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [skill, setSkill] = useState<Skill | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { savedSkills, toggleSavedSkill, user, openAuthModal } = useStore();

  useEffect(() => {
    const loadSkill = async () => {
      if (!id) return;
      setIsLoading(true);
      try {
        const data = await fetchSkillById(id);
        if (data) {
          setSkill(data);
        }
      } catch (error) {
        console.error("Failed to load skill", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadSkill();
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background-light dark:bg-background-dark flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!skill) {
    return (
      <div className="min-h-screen bg-background-light dark:bg-background-dark flex flex-col items-center justify-center">
        <div className="text-2xl font-bold text-gray-900 dark:text-white mb-4">找不到该技能</div>
        <button onClick={() => navigate('/marketplace')} className="text-primary hover:underline">返回市场</button>
      </div>
    );
  }

  const isFavorite = savedSkills.some(s => s.id === skill.id);

  const handleContact = () => {
    if (!user) {
      openAuthModal('login');
      return;
    }
    // In a real app, this would open a chat or send a message
    alert(`准备联系 ${skill.author}...`);
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-gray-800 dark:text-gray-100 font-display flex flex-col transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Logo />
            <button 
              onClick={() => navigate(-1)}
              className="hidden sm:flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">arrow_back</span>
              返回
            </button>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            {user ? (
              <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2">
                <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full border-2 border-primary/20" referrerPolicy="no-referrer" />
              </button>
            ) : (
              <button 
                onClick={() => openAuthModal('login')}
                className="text-sm font-bold text-gray-700 dark:text-gray-200 hover:text-primary dark:hover:text-primary transition-colors"
              >
                登录
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
          
          {/* Left Column: Image & Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Hero Image */}
            <div className="relative rounded-3xl overflow-hidden aspect-video bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <img 
                src={skill.image} 
                alt={skill.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button 
                onClick={() => toggleSavedSkill(skill)}
                className={`absolute top-4 right-4 w-12 h-12 rounded-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-md flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg ${
                  isFavorite ? 'text-red-500' : 'text-gray-400 dark:text-gray-500 hover:text-red-400'
                }`}
              >
                <span 
                  className={`material-symbols-outlined text-[24px] transition-all duration-300 ${isFavorite ? 'scale-110' : ''}`}
                  style={{ fontVariationSettings: isFavorite ? "'FILL' 1" : "'FILL' 0" }}
                >
                  favorite
                </span>
              </button>
            </div>

            {/* Title & Tags */}
            <div>
              <div className="flex flex-wrap gap-2 mb-4">
                {skill.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-primary/10 text-primary dark:bg-blue-900/30 dark:text-blue-400 rounded-full text-xs font-bold uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
                {skill.title}
              </div>
              <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400 border-b border-gray-100 dark:border-gray-800 pb-6">
                <div className="flex items-center gap-1 text-amber-500">
                  <span className="material-symbols-outlined text-[20px] fill-current">star</span>
                  <span className="font-bold text-gray-900 dark:text-white text-base">{skill.rating}</span>
                  <span className="text-gray-400">({skill.reviews} 条评价)</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[18px]">shopping_cart</span>
                  <span>150+ 次购买</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-6">
              <div className="text-xl font-bold text-gray-900 dark:text-white">服务详情</div>
              <div className="text-gray-600 dark:text-gray-300 leading-relaxed space-y-4">
                <div>作为一名拥有 5 年以上经验的高级专家，我将为您提供最专业的服务。我的服务涵盖了从初步构思到最终交付的全流程。</div>
                <div>在这个服务中，您将获得：</div>
                <ul className="list-disc pl-5 space-y-2">
                  <li>高质量的定制化交付物</li>
                  <li>无限次的小幅修改直到您满意</li>
                  <li>详细的源文件和相关文档</li>
                  <li>24/7 的优先沟通支持</li>
                </ul>
                <div>如果您有任何特殊需求，欢迎随时与我沟通，我们可以根据您的具体情况定制专属方案。</div>
              </div>
            </div>
          </div>

          {/* Right Column: Pricing & Author */}
          <div className="space-y-6">
            {/* Pricing Card */}
            <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 md:p-8 border border-gray-200 dark:border-gray-800 shadow-xl sticky top-28">
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{skill.price}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400 mb-6">标准交付时间：3-5 个工作日</div>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300">
                  <span className="material-symbols-outlined text-green-500 text-[20px]">check_circle</span>
                  包含源文件
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300">
                  <span className="material-symbols-outlined text-green-500 text-[20px]">check_circle</span>
                  3 次免费修改
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300">
                  <span className="material-symbols-outlined text-green-500 text-[20px]">check_circle</span>
                  商业使用授权
                </div>
              </div>

              <button 
                onClick={handleContact}
                className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-primary/40 flex items-center justify-center gap-2 mb-4"
              >
                <span className="material-symbols-outlined">chat</span>
                联系服务商
              </button>
              <button className="w-full bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white py-4 rounded-2xl font-bold hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors border border-gray-200 dark:border-gray-700">
                直接购买
              </button>
            </div>

            {/* Author Info */}
            <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <img src={skill.avatar} alt={skill.author} className="w-16 h-16 rounded-full object-cover" referrerPolicy="no-referrer" />
                <div>
                  <div className="font-bold text-gray-900 dark:text-white text-lg">{skill.author}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">资深自由职业者</div>
                </div>
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                专注于提供高质量的专业服务，拥有丰富的行业经验和众多成功案例。致力于帮助客户实现业务目标。
              </div>
              <button className="w-full py-2 text-sm font-medium text-primary dark:text-blue-400 border border-primary/20 dark:border-blue-500/30 rounded-xl hover:bg-primary/5 dark:hover:bg-blue-500/10 transition-colors">
                查看个人主页
              </button>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
