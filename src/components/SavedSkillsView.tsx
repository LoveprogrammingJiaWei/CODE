import React from 'react';
import { useStore } from '../store/useStore';
import SkillCard from './SkillCard';

export default function SavedSkillsView() {
  const { savedSkills } = useStore();

  return (
    <div className="p-6 md:p-8 animate-in fade-in duration-300">
      <div className="mb-8">
        <div className="text-2xl font-bold text-gray-900 dark:text-white">我的收藏</div>
        <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">管理您保存的技能和服务</div>
      </div>

      {savedSkills.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {savedSkills.map(skill => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-64 text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
          <span className="material-symbols-outlined text-4xl mb-2 text-gray-300 dark:text-gray-600">favorite_border</span>
          <div>您还没有收藏任何技能</div>
        </div>
      )}
    </div>
  );
}
