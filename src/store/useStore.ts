import { create } from 'zustand';
import { User, Skill } from '../types';

interface AppState {
  user: User | null;
  isSidebarOpen: boolean;
  isAuthModalOpen: boolean;
  authMode: 'login' | 'register';
  theme: 'light' | 'dark';
  savedSkills: Skill[];
  login: (user: User) => void;
  logout: () => void;
  toggleSidebar: () => void;
  openAuthModal: (mode?: 'login' | 'register') => void;
  closeAuthModal: () => void;
  toggleTheme: () => void;
  toggleSavedSkill: (skill: Skill) => void;
}

export const useStore = create<AppState>((set) => {
  const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
  const initialTheme = savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  if (initialTheme === 'dark') {
    document.documentElement.classList.add('dark');
  }

  return {
    user: null, // 默认未登录
    isSidebarOpen: false,
    isAuthModalOpen: false,
    authMode: 'login',
    theme: initialTheme,
    savedSkills: [],
    login: (user) => set({ user }),
    logout: () => set({ user: null }),
    toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
    openAuthModal: (mode = 'login') => set({ isAuthModalOpen: true, authMode: mode }),
    closeAuthModal: () => set({ isAuthModalOpen: false }),
    toggleTheme: () => set((state) => {
      const newTheme = state.theme === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', newTheme);
      if (newTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return { theme: newTheme };
    }),
    toggleSavedSkill: (skill) => set((state) => {
      const isSaved = state.savedSkills.some(s => s.id === skill.id);
      if (isSaved) {
        return { savedSkills: state.savedSkills.filter(s => s.id !== skill.id) };
      } else {
        return { savedSkills: [...state.savedSkills, skill] };
      }
    }),
  };
});
