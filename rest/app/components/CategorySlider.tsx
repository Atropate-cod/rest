'use client';

import { Pizza, Sandwich, Coffee, Salad, Cake, Utensils, Hamburger, Soup } from 'lucide-react';
import { Category } from '../types';

interface CategorySliderProps {
  activeCategory: number;
  onCategoryChange: (categoryId: number) => void;
}

const CategorySlider: React.FC<CategorySliderProps> = ({ activeCategory, onCategoryChange }) => {
  const categories: Category[] = [
    { id: 1, name: 'پیتزا', icon: <Pizza size={24} />, count: 24 },
    { id: 2, name: 'ساندویچ', icon: <Sandwich size={24} />, count: 18 },
    { id: 3, name: 'نوشیدنی', icon: <Coffee size={24} />, count: 32 },
    { id: 4, name: 'سالاد', icon: <Salad size={24} />, count: 12 },
    { id: 5, name: 'دسر', icon: <Cake size={24} />, count: 15 },
    { id: 6, name: 'غذاهای ایرانی', icon: <Utensils size={24} />, count: 28 },
    { id: 7, name: 'برگر', icon: <Hamburger size={24} />, count: 21 },
    { id: 8, name: 'سوپ', icon: <Soup size={24} />, count: 10 },
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="text-center mb-6">
          <h2 className="section-title text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            دسته‌بندی غذاها
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm">
            دسته مورد نظر خود را انتخاب کنید
          </p>
        </div>

        <div className="relative">
          {/* اسلایدر دسته‌بندی‌ها */}
          <div className="flex overflow-x-auto pb-4 scrollbar-hide gap-3">
            {/* دکمه همه محصولات */}
            <button
              onClick={() => onCategoryChange(0)}
              className={`flex flex-col items-center justify-center p-4 rounded-xl min-w-[110px] transition-all border ${activeCategory === 0
                  ? 'bg-red-600 text-white border-red-600 shadow-md'
                  : 'bg-white text-gray-800 border-gray-200 hover:border-red-300'
                }`}
            >
              <div className={`mb-2 p-2 rounded-full ${activeCategory === 0 ? 'bg-white/20' : 'bg-red-50'
                }`}>
                <div className={activeCategory === 0 ? 'text-white' : 'text-red-600'}>
                  <Utensils size={20} />
                </div>
              </div>
              <span className="font-medium text-sm">همه</span>
              <span className={`text-xs mt-1 ${activeCategory === 0 ? 'text-white/90' : 'text-gray-500'
                }`}>
                154 مورد
              </span>
            </button>

            {/* دسته‌بندی‌ها */}
            {categories.map((category: Category) => (
              <button
                key={category.id}
                onClick={() => onCategoryChange(category.id)}
                className={`flex flex-col items-center justify-center p-4 rounded-xl min-w-[110px] transition-all border ${activeCategory === category.id
                    ? 'bg-red-600 text-white border-red-600 shadow-md'
                    : 'bg-white text-gray-800 border-gray-200 hover:border-red-300'
                  }`}
              >
                <div className={`mb-2 p-2 rounded-full ${activeCategory === category.id ? 'bg-white/20' : 'bg-red-50'
                  }`}>
                  <div className={activeCategory === category.id ? 'text-white' : 'text-red-600'}>
                    {category.icon}
                  </div>
                </div>
                <span className="font-medium text-sm">{category.name}</span>
                <span className={`text-xs mt-1 ${activeCategory === category.id ? 'text-white/90' : 'text-gray-500'
                  }`}>
                  {category.count} مورد
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategorySlider;