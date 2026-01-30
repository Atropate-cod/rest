export interface MenuItem {
  id: number;
  title: string;
  link: string;
}

export interface Category {
  id: number;
  name: string;
  icon: React.ReactNode;
  count: number;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  detailedDescription?: string; // توضیحات کامل
  price: number;
  imageColor: string;
  rating: number;
  icon?: React.ReactNode;
  category: string;
  preparationTime?: number; // زمان آماده‌سازی
  calories?: number; // کالری
  ingredients?: string[]; // مواد اولیه
  spiceLevel?: 'مild' | 'medium' | 'spicy'; // سطح تندی
  servingSize?: string; // اندازه سرویس
}

export interface Cart {
  [productId: number]: number;
}

