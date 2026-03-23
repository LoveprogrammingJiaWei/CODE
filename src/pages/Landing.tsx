import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';
import AuthModal from '../components/AuthModal';
import { useStore } from '../store/useStore';
import { useTypewriter } from '../hooks/useTypewriter';
import FadeIn from '../components/FadeIn';
import ThemeToggle from '../components/ThemeToggle';

export default function Landing() {
  const { user, openAuthModal } = useStore();
  const typewriterText = useTypewriter(['自由职业者', '顶尖设计师', '全栈开发者', '产品经理', '营销专家']);

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen text-gray-800 dark:text-gray-100 font-display selection:bg-primary-20 transition-colors duration-300">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md z-50 border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Logo />
            <div className="hidden md:flex space-x-8">
              <a href="#features" className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors text-sm font-medium">功能特性</a>
              <a href="#how-it-works" className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors text-sm font-medium">运作方式</a>
              <a href="#testimonials" className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors text-sm font-medium">用户评价</a>
            </div>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              {user ? (
                <Link to="/dashboard" className="bg-primary text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-blue-700 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                  进入控制台
                </Link>
              ) : (
                <>
                  <button onClick={() => openAuthModal('login')} className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors">登录</button>
                  <button onClick={() => openAuthModal('register')} className="bg-primary text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-blue-700 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                    免费开始
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 bg-primary-10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <FadeIn delay={0.1}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-10 text-primary text-sm font-medium mb-8">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              全新技能交易平台上线
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 leading-tight">
              将你的技能转化为 <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">持续的收入流</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="text-2xl md:text-4xl font-bold mb-10 text-gray-800 dark:text-gray-100">
              连接全球顶尖 <span className="text-primary">{typewriterText}</span>
              <span className="animate-pulse text-primary font-light">|</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              无论你是设计师、程序员、翻译还是咨询师，在这里都能找到需要你专业技能的客户。打破全职束缚，开启自由职业新篇章。
            </div>
          </FadeIn>

          <FadeIn delay={0.5}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/marketplace" className="w-full sm:w-auto bg-primary text-white px-8 py-3.5 rounded-full text-base font-medium hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center gap-2">
                浏览技能市场
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
              {user ? (
                <Link to="/dashboard" className="w-full sm:w-auto bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border border-gray-200 dark:border-gray-700 px-8 py-3.5 rounded-full text-base font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm flex items-center justify-center gap-2">
                  进入控制台
                </Link>
              ) : (
                <button onClick={() => openAuthModal('register')} className="w-full sm:w-auto bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border border-gray-200 dark:border-gray-700 px-8 py-3.5 rounded-full text-base font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm flex items-center justify-center gap-2">
                  发布我的技能
                </button>
              )}
            </div>
          </FadeIn>

          {/* Stats */}
          <FadeIn delay={0.6}>
            <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-gray-200 dark:border-gray-800 pt-10">
              <div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">10k+</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">活跃自由职业者</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">50k+</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">成功完成项目</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">98%</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">客户满意度</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">¥2M+</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">累计交易额</div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <div className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">为什么选择我们？</div>
              <div className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">我们致力于打造最公平、高效、透明的技能交易环境，让才华得到应有的回报。</div>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-10">
            {/* Feature 1 */}
            <FadeIn delay={0.1}>
              <div className="bg-background-light dark:bg-gray-800 p-8 rounded-2xl hover:shadow-lg transition-shadow h-full">
                <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 text-primary rounded-xl flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-3xl">verified_user</span>
                </div>
                <div className="text-xl font-bold mb-3 text-gray-900 dark:text-white">资金安全保障</div>
                <div className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  采用平台托管模式，客户先付款到平台，项目验收合格后资金才会打入你的账户，彻底告别拖欠尾款。
                </div>
              </div>
            </FadeIn>
            {/* Feature 2 */}
            <FadeIn delay={0.2}>
              <div className="bg-background-light dark:bg-gray-800 p-8 rounded-2xl hover:shadow-lg transition-shadow h-full">
                <div className="w-14 h-14 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-xl flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-3xl">smart_toy</span>
                </div>
                <div className="text-xl font-bold mb-3 text-gray-900 dark:text-white">AI 智能匹配</div>
                <div className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  基于先进的 AI 算法，精准分析你的技能标签与客户需求，为你推送最匹配的高质量项目，减少无效沟通。
                </div>
              </div>
            </FadeIn>
            {/* Feature 3 */}
            <FadeIn delay={0.3}>
              <div className="bg-background-light dark:bg-gray-800 p-8 rounded-2xl hover:shadow-lg transition-shadow h-full">
                <div className="w-14 h-14 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-xl flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-3xl">trending_up</span>
                </div>
                <div className="text-xl font-bold mb-3 text-gray-900 dark:text-white">个人品牌成长</div>
                <div className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  完善的评价体系和等级制度，帮助你积累良好口碑。优质服务者将获得平台流量倾斜，打造个人专属品牌。
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <div className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">运作方式</div>
              <div className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">只需简单三步，即可开启你的自由职业之旅或找到心仪的专家。</div>
            </div>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-10 relative">
            <div className="hidden md:block absolute top-12 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-gray-200 dark:from-gray-700 via-primary-20 to-gray-200 dark:to-gray-700"></div>
            <FadeIn delay={0.1}>
              <div className="relative text-center">
                <div className="w-24 h-24 mx-auto bg-white dark:bg-gray-900 rounded-full flex items-center justify-center shadow-md border-4 border-gray-50 dark:border-gray-800 mb-6 relative z-10">
                  <span className="material-symbols-outlined text-4xl text-primary">person_add</span>
                </div>
                <div className="text-xl font-bold mb-3 text-gray-900 dark:text-white">1. 创建个人档案</div>
                <div className="text-gray-600 dark:text-gray-400">注册账号并完善你的技能标签、作品集和过往经历，让客户更好地了解你。</div>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="relative text-center">
                <div className="w-24 h-24 mx-auto bg-white dark:bg-gray-900 rounded-full flex items-center justify-center shadow-md border-4 border-gray-50 dark:border-gray-800 mb-6 relative z-10">
                  <span className="material-symbols-outlined text-4xl text-primary">search</span>
                </div>
                <div className="text-xl font-bold mb-3 text-gray-900 dark:text-white">2. 发现或发布项目</div>
                <div className="text-gray-600 dark:text-gray-400">浏览市场上的优质项目并投递，或者发布你的专属技能服务等待客户购买。</div>
              </div>
            </FadeIn>
            <FadeIn delay={0.5}>
              <div className="relative text-center">
                <div className="w-24 h-24 mx-auto bg-white dark:bg-gray-900 rounded-full flex items-center justify-center shadow-md border-4 border-gray-50 dark:border-gray-800 mb-6 relative z-10">
                  <span className="material-symbols-outlined text-4xl text-primary">payments</span>
                </div>
                <div className="text-xl font-bold mb-3 text-gray-900 dark:text-white">3. 安全交易与交付</div>
                <div className="text-gray-600 dark:text-gray-400">通过平台托管资金，按节点交付工作成果。验收完成后，收益安全入账。</div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <div className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">用户评价</div>
              <div className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">听听那些已经在平台上取得成功的自由职业者和企业客户怎么说。</div>
            </div>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Sarah Chen', role: '独立设计师', avatar: 'https://i.pravatar.cc/150?u=sarah', quote: '自从加入这个平台，我再也不用为寻找客户发愁了。高质量的项目源源不断，而且资金托管机制让我非常有安全感。' },
              { name: 'David Wang', role: 'TechCorp 研发总监', avatar: 'https://i.pravatar.cc/150?u=david', quote: '我们在这里找到了非常优秀的全栈工程师，帮助我们按时完成了核心产品的重构。人才质量远超预期，强烈推荐！' },
              { name: 'Emily Liu', role: '自由撰稿人', avatar: 'https://i.pravatar.cc/150?u=emily', quote: '平台的 AI 匹配非常精准，我收到的邀请几乎都是我擅长且感兴趣的领域。现在的收入比全职时翻了一倍。' }
            ].map((t, i) => (
              <React.Fragment key={i}>
                <FadeIn delay={i * 0.2}>
                  <div className="bg-background-light dark:bg-gray-800 p-8 rounded-2xl border border-gray-100 dark:border-gray-700 h-full">
                    <div className="flex text-amber-400 mb-4">
                      {[1,2,3,4,5].map(star => <span key={star} className="material-symbols-outlined text-[20px]">star</span>)}
                    </div>
                    <div className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">"{t.quote}"</div>
                    <div className="flex items-center gap-4 mt-auto">
                      <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                      <div>
                        <div className="font-bold text-gray-900 dark:text-white text-sm">{t.name}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">{t.role}</div>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <FadeIn direction="none">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center text-white">
            <div className="text-3xl md:text-5xl font-bold mb-6">准备好开启自由职业之旅了吗？</div>
            <div className="text-blue-100 text-lg mb-10">加入数以万计的专业人士，今天就开始用你的技能变现。</div>
            {user ? (
              <Link to="/dashboard" className="inline-block bg-white text-primary px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-50 transition-all shadow-xl transform hover:-translate-y-1">
                进入控制台
              </Link>
            ) : (
              <button onClick={() => openAuthModal('register')} className="inline-block bg-white text-primary px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-50 transition-all shadow-xl transform hover:-translate-y-1">
                立即注册账号
              </button>
            )}
          </div>
        </FadeIn>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Logo dark className="mb-4" />
            <div className="text-sm">连接全球顶尖人才与优质项目，让技能创造更大价值。</div>
          </div>
          <div>
            <div className="text-white font-bold mb-4">平台</div>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">浏览技能</a></li>
              <li><a href="#" className="hover:text-white transition-colors">发布需求</a></li>
              <li><a href="#" className="hover:text-white transition-colors">服务协议</a></li>
            </ul>
          </div>
          <div>
            <div className="text-white font-bold mb-4">资源</div>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">帮助中心</a></li>
              <li><a href="#" className="hover:text-white transition-colors">自由职业指南</a></li>
              <li><a href="#" className="hover:text-white transition-colors">博客</a></li>
            </ul>
          </div>
          <div>
            <div className="text-white font-bold mb-4">联系我们</div>
            <ul className="space-y-2 text-sm">
              <li>support@skillplatform.com</li>
              <li>400-123-4567</li>
              <li className="flex gap-4 mt-4">
                <a href="#" className="hover:text-white transition-colors"><span className="material-symbols-outlined">share</span></a>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-gray-800 text-sm text-center">
          &copy; 2024 SkillPlatform. All rights reserved.
        </div>
      </footer>

      <AuthModal />
    </div>
  );
}
