import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Skill } from '../types';
import { useStore } from '../store/useStore';

interface SkillCardProps {
  skill: Skill;
}

const SkillCard: React.FC<SkillCardProps> = ({ skill }) => {
  const { savedSkills, toggleSavedSkill } = useStore();
  const navigate = useNavigate();
  const isFavorite = savedSkills.some(s => s.id === skill.id);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSavedSkill(skill);
  };

  const handleCardClick = () => {
    navigate(`/skill/${skill.id}`);
  };

  return (
    <div 
      onClick={handleCardClick}
      className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300 group cursor-pointer flex flex-col"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={skill.image}
          alt={skill.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <button 
          onClick={toggleFavorite}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 shadow-sm ${
            isFavorite ? 'text-red-500' : 'text-gray-400 dark:text-gray-500 hover:text-red-400'
          }`}
        >
          <span 
            className={`material-symbols-outlined text-[18px] transition-all duration-300 ${
              isFavorite ? 'scale-110' : ''
            }`}
            style={{ fontVariationSettings: isFavorite ? "'FILL' 1" : "'FILL' 0" }}
          >
            favorite
          </span>
        </button>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-3">
          <img src={skill.avatar} alt={skill.author} className="w-6 h-6 rounded-full" referrerPolicy="no-referrer" />
          <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{skill.author}</span>
          <div className="ml-auto flex items-center gap-1 text-amber-500">
            <span className="material-symbols-outlined text-[14px] fill-current">star</span>
            <span className="text-xs font-bold">{skill.rating}</span>
            <span className="text-xs text-gray-400 dark:text-gray-500 font-normal">({skill.reviews})</span>
          </div>
        </div>
        <div className="font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-primary dark:group-hover:text-primary transition-colors">
          {skill.title}
        </div>
        <div className="flex flex-wrap gap-1 mb-4 mt-auto">
          {skill.tags.map(tag => (
            <span key={tag} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded text-[10px] font-medium uppercase tracking-wider">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
          <span className="font-bold text-gray-900 dark:text-white">{skill.price}</span>
          <button className="text-primary text-sm font-medium hover:underline">查看详情</button>
        </div>
      </div>
    </div>
  );
};

export default SkillCard;
