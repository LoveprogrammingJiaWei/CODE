import { Skill, Category, StatData, Project, Activity } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// 获取认证 headers（如果用户已登录）
const getAuthHeaders = () => {
  const token = localStorage.getItem('auth_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// 通用 fetch 封装，处理错误和认证
async function apiFetch<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: '请求失败' }));
    throw new Error(error.error || `HTTP ${response.status}`);
  }

  return response.json();
}

// ==================== Skills ====================

export const fetchSkills = async (category?: string, search?: string, sort?: string): Promise<Skill[]> => {
  const params = new URLSearchParams();
  if (category && category !== 'all') params.append('category', category);
  if (search) params.append('search', search);
  if (sort) params.append('sort', sort);

  const queryString = params.toString();
  return apiFetch<Skill[]>(`/skills${queryString ? `?${queryString}` : ''}`);
};

export const fetchSkillById = async (id: string): Promise<Skill | undefined> => {
  return apiFetch<Skill>(`/skills/${id}`);
};

export const createSkill = async (data: {
  title: string;
  categoryId: string;
  price: string;
  description?: string;
  tags?: string[];
}): Promise<Skill> => {
  return apiFetch<Skill>('/skills', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

// ==================== Categories ====================

export const fetchCategories = async (): Promise<Category[]> => {
  return apiFetch<Category[]>('/categories');
};

// ==================== Dashboard ====================

export const fetchDashboardStats = async (): Promise<StatData[]> => {
  return apiFetch<StatData[]>('/dashboard/stats');
};

export const fetchProjects = async (): Promise<Project[]> => {
  return apiFetch<Project[]>('/projects');
};

export const fetchActivities = async (): Promise<Activity[]> => {
  return apiFetch<Activity[]>('/activities');
};
