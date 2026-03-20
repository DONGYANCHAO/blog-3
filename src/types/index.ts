export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  cover: string;
  category: string;
  tags: string[];
  author: string;
  publishDate: string;
  readTime: number;
  views: number;
}

export interface Category {
  name: string;
  count: number;
}

export interface Tag {
  name: string;
  count: number;
}

export type Theme = 'light' | 'dark';

export interface FilterState {
  searchQuery: string;
  selectedCategory: string | null;
  selectedTag: string | null;
}

export interface Comment {
  id: string;
  articleId: string;
  nickname: string;
  email?: string;
  content: string;
  createdAt: string;
}

export interface LikeState {
  [articleId: string]: boolean;
}

export interface ShareOption {
  name: string;
  icon: string;
  action: (url: string, title: string) => void;
}
