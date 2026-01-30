'use client';

import { ShoppingCart, Star } from 'lucide-react';
import { useState } from 'react';
import { Product, Cart } from '../types';

// همه محصولات
const allProducts: Product[] = [
  {
    id: 1,
    name: 'پیتزا مخلوط ویژه',
    description: 'پیتزا با سس مخصوص، قارچ، فلفل دلمه‌ای، زیتون و پنیر موزارلا',
    price: 125000,
    imageColor: 'bg-gradient-to-br from-red-50 to-red-100',
    rating: 4.8,
    category: 'پیتزا',
  },
  {
    id: 2,
    name: 'برگر کلاسیک',
    description: 'برگر گوشت گوساله با پنیر چدار، کاهو، گوجه و سس مخصوص',
    price: 85000,
    imageColor: 'bg-gradient-to-br from-amber-50 to-amber-100',
    rating: 4.5,
    category: 'برگر',
  },
  {
    id: 3,
    name: 'سالاد سزار',
    description: 'سالاد سبزیجات تازه با سس سزار مخصوص و نان کروتون',
    price: 65000,
    imageColor: 'bg-gradient-to-br from-green-50 to-green-100',
    rating: 4.3,
    category: 'سالاد',
  },
  {
    id: 4,
    name: 'لازانیا',
    description: 'لازانیا با گوشت چرخ کرده، سس بشامل و پنیر پارمزان',
    price: 110000,
    imageColor: 'bg-gradient-to-br from-orange-50 to-orange-100',
    rating: 4.7,
    category: 'غذاهای ایتالیایی',
  },
  {
    id: 5,
    name: 'استیک',
    description: 'استیک گوشت گوساله با سس قارچ و سیب زمینی فرانسوی',
    price: 185000,
    imageColor: 'bg-gradient-to-br from-rose-50 to-rose-100',
    rating: 4.9,
    category: 'غذاهای اصلی',
  },
  {
    id: 6,
    name: 'کاپوچینو',
    description: 'کاپوچینو با شیر پرچرب و پودر کاکائو',
    price: 45000,
    imageColor: 'bg-gradient-to-br from-stone-50 to-stone-100',
    rating: 4.4,
    category: 'نوشیدنی',
  },
  {
    id: 7,
    name: 'پیتزا پپرونی',
    description: 'پیتزا با پپرونی تند و پنیر موزارلا',
    price: 135000,
    imageColor: 'bg-gradient-to-br from-red-50 to-red-100',
    rating: 4.7,
    category: 'پیتزا',
  },
  {
    id: 8,
    name: 'ساندویچ مرغ',
    description: 'ساندویچ مرغ گریل شده با سبزیجات تازه',
    price: 75000,
    imageColor: 'bg-gradient-to-br from-amber-50 to-amber-100',
    rating: 4.4,
    category: 'ساندویچ',
  },
  {
    id: 9,
    name: 'قهوه اسپرسو',
    description: 'قهوه اسپرسو تازه آسیاب شده',
    price: 35000,
    imageColor: 'bg-gradient-to-br from-stone-50 to-stone-100',
    rating: 4.6,
    category: 'نوشیدنی',
  },
];

// نگاشت دسته‌بندی‌ها
const categoryMap: { [key: number]: string } = {
  1: 'پیتزا',
  2: 'ساندویچ',
  3: 'نوشیدنی',
  4: 'سالاد',
  5: 'دسر',
  6: 'غذاهای ایرانی',
  7: 'برگر',
  8: 'سوپ',
};

interface ProductGridProps {
  activeCategory: number;
}

const ProductGrid: React.FC<ProductGridProps> = ({ activeCategory }) => {
  const [cart, setCart] = useState<Cart>({});

  // فیلتر محصولات بر اساس دسته‌بندی فعال
  const filteredProducts = activeCategory === 0 
    ? allProducts 
    : allProducts.filter(product => product.category === categoryMap[activeCategory]);

  const addToCart = (productId: number): void => {
    setCart(prev => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1
    }));
    alert('محصول به سبد خرید اضافه شد!');
  };

  return (
    <section className="section">
      <div className="container">
        <div className="text-center mb-10">
          <h2 className="section-title">
            {activeCategory === 0 ? 'محصولات محبوب' : `محصولات ${categoryMap[activeCategory]}`}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm">
            {activeCategory === 0 
              ? 'بهترین و پرفروش‌ترین محصولات ما را امتحان کنید' 
              : `منتخبی از بهترین ${categoryMap[activeCategory]}‌ها`}
          </p>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 text-5xl mb-4">🍽️</div>
            <p className="text-gray-500">محصولی در این دسته‌بندی یافت نشد.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product: Product) => (
                <div key={product.id} className="card h-full">
                  {/* تصویر محصول */}
                  <div className={`h-48 ${product.imageColor} relative`}>
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-xs font-semibold px-3 py-1 rounded-full">
                      {product.category}
                    </div>
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm flex items-center text-sm px-3 py-1 rounded-full">
                      <Star size={14} className="text-yellow-500 fill-yellow-500 ml-1" />
                      <span className="font-semibold">{product.rating}</span>
                    </div>
                  </div>

                  {/* اطلاعات محصول */}
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-lg font-bold text-gray-900">{product.name}</h3>
                      <span className="text-xl font-bold text-red-600">
                        {product.price.toLocaleString()} تومان
                      </span>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-5 line-clamp-2">
                      {product.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => addToCart(product.id)}
                        className="bg-red-600 hover:bg-red-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors text-sm flex items-center"
                      >
                        <ShoppingCart size={16} className="ml-1.5" />
                        افزودن به سبد
                      </button>
                      
                      {cart[product.id] > 0 && (
                        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                          {cart[product.id]} عدد
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* دکمه مشاهده همه محصولات */}
            <div className="text-center mt-10">
              <button className="border border-red-600 text-red-600 hover:bg-red-50 font-medium py-3 px-8 rounded-lg transition-colors">
                مشاهده همه محصولات
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;