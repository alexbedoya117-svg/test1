export enum ProjectCategory {
  GRAPHIC = '平面设计',
  MEDIA = '媒体设计',
  BRAND = '品牌设计'
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  longDescription?: string;
  imageUrl: string;
  date: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface Skill {
  name: string;
  level: number; // 1-10
  category: 'design' | 'tech' | 'soft';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}