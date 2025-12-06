export type Language = 'en' | 'ru';

export interface Tour {
  id: string;
  title: { en: string; ru: string };
  price: number;
  image: string;
  description: { en: string; ru: string };
  duration: string;
  rating: number;
  location: string; // e.g., 'Bali', 'Japan'
  tags?: string[];
  discount?: number;
}

export interface Destination {
  id: string;
  name: { en: string; ru: string };
  image: string;
  tourCount: number;
  region: 'Europe' | 'Asia' | 'Americas' | 'Africa';
}

export interface BlogPost {
  id: string;
  title: { en: string; ru: string };
  excerpt: { en: string; ru: string };
  content?: { en: string; ru: string };
  category: { en: string; ru: string };
  image: string;
  date: string;
  author: string;
}

export interface Review {
  id: string;
  user: string;
  avatar: string;
  rating: number;
  text: { en: string; ru: string };
  tourName: { en: string; ru: string };
}

export interface Translations {
  [key: string]: {
    en: string;
    ru: string;
  };
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  tier: 'Bronze' | 'Silver' | 'Gold';
}

export interface CartItem extends Tour {
  quantity: number;
}
