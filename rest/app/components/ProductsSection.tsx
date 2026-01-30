'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Pizza, Sandwich, Coffee, Salad, Cake, Utensils, 
  Hamburger, Soup, ShoppingCart, Star 
} from 'lucide-react';
import { Product } from '../types';
import { useCart } from './CartContext';
import AddToCartModal from './AddToCartModal';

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
  {
    id: 10,
    name: 'چیز برگر',
    description: 'برگر با پنیر چدار اضافه و سس مخصوص',
    price: 95000,
    imageColor: 'bg-gradient-to-br from-amber-50 to-amber-100',
    rating: 4.6,
    category: 'برگر',
  },
  {
    id: 11,
    name: 'ماکارونی',
    description: 'ماکارونی با سس گوجه و پنیر پارمزان',
    price: 78000,
    imageColor: 'bg-gradient-to-br from-orange-50 to-orange-100',
    rating: 4.4,
    category: 'غذاهای ایتالیایی',
  },
  {
    id: 12,
    name: 'چای ماسالا',
    description: 'چای هندی با ادویه‌جات مخصوص',
    price: 30000,
    imageColor: 'bg-gradient-to-br from-stone-50 to-stone-100',
    rating: 4.3,
    category: 'نوشیدنی',
  },
];

// دسته‌بندی‌ها
const categories = [
  { id: 0, name: 'همه', icon: <Utensils size={24} />, count: allProducts.length },
  { id: 1, name: 'پیتزا', icon: <Pizza size={24} />, count: allProducts.filter(p => p.category === 'پیتزا').length },
  { id: 2, name: 'ساندویچ', icon: <Sandwich size={24} />, count: allProducts.filter(p => p.category === 'ساندویچ').length },
  { id: 3, name: 'نوشیدنی', icon: <Coffee size={24} />, count: allProducts.filter(p => p.category === 'نوشیدنی').length },
  { id: 4, name: 'سالاد', icon: <Salad size={24} />, count: allProducts.filter(p => p.category === 'سالاد').length },
  { id: 5, name: 'دسر', icon: <Cake size={24} />, count: allProducts.filter(p => p.category === 'دسر').length },
  { id: 6, name: 'غذاهای ایرانی', icon: <Utensils size={24} />, count: allProducts.filter(p => p.category === 'غذاهای ایرانی').length },
  { id: 7, name: 'برگر', icon: <Hamburger size={24} />, count: allProducts.filter(p => p.category === 'برگر').length },
  { id: 8, name: 'سوپ', icon: <Soup size={24} />, count: allProducts.filter(p => p.category === 'سوپ').length },
];

const ProductsSection = () => {
  const [activeCategory, setActiveCategory] = useState<number>(0);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  const { addToCart, cartItems } = useCart();

  // فیلتر محصولات
  const filteredProducts = activeCategory === 0 
    ? allProducts 
    : allProducts.filter(product => product.category === categories[activeCategory]?.name);

  // تابع handleAddToCart
  const handleAddToCart = (product: Product, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setSelectedProduct(product);
    setModalOpen(true);
  };

  // تابع برای گرفتن تعداد آیتم در سبد
  const getCartItemCount = (productId: number) => {
    const item = cartItems.find(item => item.product.id === productId);
    return item ? item.quantity : 0;
  };

  // کامپوننت داخلی ProductCard
  const ProductCard = ({ product }: { product: Product }) => {
    const cartCount = getCartItemCount(product.id);
    
    return (
      <Link 
        href={`/product/${product.id}`}
        className="card h-full block hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
      >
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
            <h3 className="text-lg font-bold text-gray-900 hover:text-red-600 transition-colors">
              {product.name}
            </h3>
            <span className="text-xl font-bold text-red-600">
              {product.price.toLocaleString()} تومان
            </span>
          </div>
          
          <p className="text-gray-600 text-sm mb-5 line-clamp-2">
            {product.description}
          </p>

          <div className="flex items-center justify-between">
            <button
              onClick={(e) => handleAddToCart(product, e)}
              className="bg-red-600 hover:bg-red-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors text-sm flex items-center"
            >
              <ShoppingCart size={16} className="ml-1.5" />
              افزودن به سبد
            </button>
            
            {cartCount > 0 && (
              <div 
                className="flex items-center gap-2"
                onClick={(e) => e.preventDefault()}
              >
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {cartCount} عدد در سبد
                </span>
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    addToCart(product);
                  }}
                  className="text-xs text-red-600 hover:text-red-700"
                >
                  +
                </button>
              </div>
            )}
          </div>
        </div>
      </Link>
    );
  };

  return (
    <>
      <section className="py-8 md:py-12">
        <div className="container">
          {/* بخش دسته‌بندی‌ها */}
          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-1 md:mb-2">
              منو رستوران
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-xs md:text-sm">
              دسته مورد نظر خود را انتخاب کنید
            </p>
          </div>

          {/* اسلایدر دسته‌بندی‌ها */}
          <div className="mb-6 md:mb-8">
            <div className="flex overflow-x-auto pb-4 scrollbar-hide gap-3">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl min-w-[110px] transition-all border ${
                    activeCategory === category.id
                      ? 'bg-red-600 text-white border-red-600 shadow-md'
                      : 'bg-white text-gray-800 border-gray-200 hover:border-red-300'
                  }`}
                >
                  <div className={`mb-2 p-2 rounded-full ${
                    activeCategory === category.id ? 'bg-white/20' : 'bg-red-50'
                  }`}>
                    <div className={activeCategory === category.id ? 'text-white' : 'text-red-600'}>
                      {category.icon}
                    </div>
                  </div>
                  <span className="font-medium text-sm">{category.name}</span>
                  <span className={`text-xs mt-1 ${
                    activeCategory === category.id ? 'text-white/90' : 'text-gray-500'
                  }`}>
                    {category.count} مورد
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* عنوان بخش محصولات */}
          <div className="text-center mb-6 md:mb-8">
            <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-1 md:mb-2">
              {activeCategory === 0 ? 'محصولات محبوب' : `محصولات ${categories[activeCategory]?.name || ''}`}
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto text-xs md:text-sm">
              {activeCategory === 0 
                ? 'بهترین و پرفروش‌ترین محصولات ما را امتحان کنید' 
                : `منتخبی از بهترین ${categories[activeCategory]?.name || ''}‌ها`}
            </p>
          </div>

          {/* نمایش محصولات */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 text-5xl mb-4">🍽️</div>
              <p className="text-gray-500">محصولی در این دسته‌بندی یافت نشد.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product: Product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* دکمه مشاهده همه محصولات */}
              <div className="text-center mt-10">
                <Link 
                  href="/products"
                  className="border border-red-600 text-red-600 hover:bg-red-50 font-medium py-3 px-8 rounded-lg transition-colors text-sm inline-block"
                >
                  مشاهده همه محصولات ({allProducts.length})
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Modal برای افزودن به سبد خرید */}
      <AddToCartModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        product={selectedProduct}
      />
    </>
  );
};

export default ProductsSection;