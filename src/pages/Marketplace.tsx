import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';
import SkillCard from '../components/SkillCard';
import AuthModal from '../components/AuthModal';
import ThemeToggle from '../components/ThemeToggle';
import { fetchSkills, fetchCategories } from '../services/api';
import { Skill, Category } from '../types';
import { useStore } from '../store/useStore';

export default function Marketplace() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [skills, setSkills] = useState<Skill[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [priceFilters, setPriceFilters] = useState<string[]>([]);
  const [activeSort, setActiveSort] = useState('latest');

  const { user, openAuthModal } = useStore();

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const [skillsData, categoriesData] = await Promise.all([
          fetchSkills(activeCategory, searchQuery || undefined, activeSort === 'latest' ? undefined : activeSort),
          fetchCategories()
        ]);
        setSkills(skillsData);
        setCategories(categoriesData);
      } catch (error) {
        console.error("Failed to load marketplace data", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, [activeCategory, activeSort]);

  const handlePriceFilterChange = (range: string) => {
    setPriceFilters(prev => 
      prev.includes(range) 
        ? prev.filter(r => r !== range)
        : [...prev, range]
    );
  };

  // 提取价格数字的辅助函数
  const extractPrice = (priceStr: string) => {
    const match = priceStr.match(/\d+/);
    return match ? parseInt(match[0], 10) : 0;
  };

  const filteredSkills = skills.filter(skill => {
    // 1. 分类过滤
    const matchesCategory = activeCategory === 'all' || skill.categoryId === activeCategory;

    // 2. 搜索过滤
    const matchesSearch = skill.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          skill.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          skill.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    // 3. 价格过滤
    let matchesPrice = true;
    if (priceFilters.length > 0) {
      const price = extractPrice(skill.price);
      matchesPrice = priceFilters.some(range => {
        if (range === '0-100') return price >= 0 && price <= 100;
        if (range === '100-500') return price > 100 && price <= 500;
        if (range === '500+') return price > 500;
        return false;
      });
    }
    
    return matchesCategory && matchesSearch && matchesPrice;
  }).sort((a, b) => {
    if (activeSort === 'highest_rated') {
      return b.rating - a.rating;
    }
    if (activeSort === 'popular') {
      return b.reviews - a.reviews;
    }
    // 'latest' default (using ID as a proxy for latest)
    return Number(b.id) - Number(a.id);
  });

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen text-gray-800 dark:text-gray-100 font-display flex flex-col md:flex-row transition-colors duration-300">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex-shrink-0 md:h-screen md:sticky md:top-0 overflow-y-auto transition-colors duration-300">
        <div className="p-6">
          <Logo className="mb-8" />

          <div className="mb-8">
            <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">分类</div>
            {isLoading ? (
              <div className="space-y-2">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className="h-8 bg-gray-100 rounded animate-pulse"></div>
                ))}
              </div>
            ) : (
              <ul className="space-y-1">
                {categories.map(category => (
                  <li key={category.id}>
                    <button
                      onClick={() => setActiveCategory(category.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        activeCategory === category.id
                          ? 'bg-primary-10 text-primary dark:bg-primary-900/30 dark:text-blue-400'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[20px]">{category.icon}</span>
                      {category.name}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <div className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4">价格区间</div>
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="rounded border-gray-300 dark:border-gray-600 text-primary focus:ring-primary dark:bg-gray-700" 
                  checked={priceFilters.includes('0-100')}
                  onChange={() => handlePriceFilterChange('0-100')}
                />
                ¥0 - ¥100
              </label>
              <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="rounded border-gray-300 dark:border-gray-600 text-primary focus:ring-primary dark:bg-gray-700" 
                  checked={priceFilters.includes('100-500')}
                  onChange={() => handlePriceFilterChange('100-500')}
                />
                ¥100 - ¥500
              </label>
              <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="rounded border-gray-300 dark:border-gray-600 text-primary focus:ring-primary dark:bg-gray-700" 
                  checked={priceFilters.includes('500+')}
                  onChange={() => handlePriceFilterChange('500+')}
                />
                ¥500以上
              </label>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        {/* Header */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">探索技能</h1>
            <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">发现顶尖人才，助力项目成功</div>
          </div>

          <div className="flex items-center gap-4 w-full sm:w-auto">
            <ThemeToggle />
            <div className="relative flex-1 sm:w-64">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[20px]">search</span>
              <input
                type="text"
                placeholder="搜索技能、服务或专家..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
              />
            </div>
            {user ? (
              <>
                <Link to="/dashboard" className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">
                  <span className="material-symbols-outlined text-[20px]">notifications</span>
                </Link>
                <Link to="/dashboard" className="hidden sm:block w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm">
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </Link>
              </>
            ) : (
              <button onClick={() => openAuthModal('login')} className="bg-primary text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-blue-700 transition-all shadow-md whitespace-nowrap">
                登录 / 注册
              </button>
            )}
          </div>
        </header>

        {/* Filters/Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button className="px-4 py-1.5 rounded-full bg-white border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]">tune</span>
            筛选
          </button>
          <button 
            onClick={() => setActiveSort('latest')}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              activeSort === 'latest' 
                ? 'bg-primary text-white shadow-md' 
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            最新发布
          </button>
          <button 
            onClick={() => setActiveSort('highest_rated')}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              activeSort === 'highest_rated' 
                ? 'bg-primary text-white shadow-md' 
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            最高评价
          </button>
          <button 
            onClick={() => setActiveSort('popular')}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              activeSort === 'popular' 
                ? 'bg-primary text-white shadow-md' 
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            热门推荐
          </button>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : filteredSkills.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredSkills.map(skill => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 text-gray-500 dark:text-gray-400">
            <span className="material-symbols-outlined text-4xl mb-2 text-gray-300 dark:text-gray-600">search_off</span>
            <div>没有找到符合条件的技能</div>
          </div>
        )}
      </main>

      <AuthModal />
    </div>
  );
}
