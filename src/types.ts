export interface Skill {
  id: string | number;
  title: string;
  author: string;
  rating: number;
  reviews: number;
  price: string;
  tags: string[];
  image: string;
  avatar: string;
  categoryId: string;
}

export interface StatData {
  label: string;
  value: string;
  change: string;
  positive: boolean;
}

export interface User {
  id: string;
  name: string;
  title: string;
  avatar: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface Project {
  id: number | string;
  title: string;
  client: string;
  status: '进行中' | '待审核' | '已完成';
  progress: number;
  deadline: string;
}

export interface Activity {
  id: number | string;
  type: 'message' | 'payment' | 'review' | 'system';
  content: string;
  time: string;
  icon: string;
  color: string;
}
