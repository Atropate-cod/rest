'use client';

import { useState, useRef, useEffect } from 'react';
import { ShoppingCart, Menu, User, Search, X } from 'lucide-react';
import { MenuItem, Product } from '../types';
import CartSidebar from './CartSidebar';
import { useCart } from './CartContext';
import Link from 'next/link';

// لیست محصولات برای سرچ (در واقع باید از API بیاید)
const searchProducts: Product[] = [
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
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);

  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // استفاده از CartContext
  const { cartItems, totalItems, updateQuantity, removeFromCart } = useCart();

  // منوهای اصلی سایت
  const menuItems: MenuItem[] = [
    { id: 1, title: 'صفحه اصلی', link: '/' },
    { id: 2, title: 'منو', link: '/menu' },
    { id: 3, title: 'درباره ما', link: '/about' },
    { id: 4, title: 'تماس با ما', link: '/contact' },
    { id: 5, title: 'سبد خرید', link: '/cart' },
  ];

  // منوی کاربری
  const userMenuItems: MenuItem[] = [
    { id: 1, title: 'پروفایل کاربری', link: '/dashboard' },
    { id: 2, title: 'سفارش‌های من', link: '/dashboard' },
    { id: 3, title: 'پیگیری سفارش', link: '/track-order' },
    { id: 4, title: 'علاقه‌مندی‌ها', link: '/wishlist' },
    { id: 5, title: 'تنظیمات حساب', link: '/dashboard' },
  ];

  // بستن سرچ با کلیک بیرون
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        closeSearch();
      }
    };

    if (isSearchOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isSearchOpen]);

  // باز کردن پاپ‌آپ سرچ
  const openSearch = () => {
    setIsSearchOpen(true);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  };

  // بستن سرچ
  const closeSearch = () => {
    setIsSearchOpen(false);
    setSearchQuery('');
    setSearchResults([]);
  };

  // جستجوی محصولات
  const handleSearch = (query: string) => {
    setSearchQuery(query);

    if (query.trim().length === 0) {
      setSearchResults([]);
      return;
    }

    const filtered = searchProducts.filter(product =>
      product.name.includes(query) ||
      product.description.includes(query) ||
      product.category.includes(query)
    );

    setSearchResults(filtered);
  };

  // پاک کردن سرچ
  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
    inputRef.current?.focus();
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="container py-3">
          <div className="flex items-center justify-between">

            {/* بخش راست: لوگو و اسم فروشگاه */}
            <div className="flex items-center space-x-4 space-x-reverse">
              {/* لوگو */}
              <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-red-600 to-red-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">ر</span>
                </div>
                <span className="text-lg font-bold text-gray-900 hover:text-red-600 transition-colors hidden sm:block">
                  رستوران آنلاین
                </span>
              </Link>

              {/* آیکون منو برای موبایل */}
              <button
                className="md:hidden p-1"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <Menu size={22} className="text-gray-700" />
              </button>
            </div>

            {/* بخش وسط: منو */}
            <div className="hidden md:flex items-center space-x-6 space-x-reverse">
              {menuItems.map((item: MenuItem) => (
                <Link
                  key={item.id}
                  href={item.link}
                  className="text-gray-700 hover:text-red-600 font-medium transition-colors text-sm relative group"
                >
                  {item.title}
                  <span className="absolute bottom-0 right-0 w-0 h-0.5 bg-red-600 group-hover:w-full transition-all duration-300"></span>
                </Link>
              ))}
            </div>

            {/* بخش چپ: سرچ + سبد خرید + دکمه‌های کاربر */}
            <div className="flex items-center space-x-3 space-x-reverse">
              {/* آیکون سرچ برای دسکتاپ */}
              <div className="relative" ref={searchRef}>
                <button
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                  onClick={openSearch}
                >
                  <Search size={22} className="text-gray-600" />
                </button>

                {/* پاپ‌آپ سرچ برای دسکتاپ */}
                {isSearchOpen && (
                  <div className="fixed md:absolute md:top-full md:left-auto md:right-0 md:mt-2 inset-0 md:inset-auto bg-white md:rounded-xl md:shadow-2xl md:border md:border-gray-200 md:w-96 md:max-h-96 md:overflow-hidden z-50">
                    {/* سرچ موبایل (Full Screen) */}
                    <div className="md:hidden h-screen flex flex-col">
                      <div className="container py-4">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="font-bold text-lg">جستجوی غذا</h3>
                          <button
                            onClick={closeSearch}
                            className="p-2 rounded-full hover:bg-gray-100"
                          >
                            <X size={24} />
                          </button>
                        </div>

                        <div className="relative">
                          <input
                            ref={inputRef}
                            type="text"
                            placeholder="نام غذا را تایپ کنید..."
                            value={searchQuery}
                            onChange={(e) => handleSearch(e.target.value)}
                            className="w-full bg-gray-100 rounded-lg px-4 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-red-300 text-base"
                            autoFocus
                          />
                          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />

                          {searchQuery && (
                            <button
                              onClick={clearSearch}
                              className="absolute left-12 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                              <X size={18} />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* نتایج سرچ موبایل */}
                      <div className="flex-1 overflow-y-auto border-t border-gray-200">
                        {searchResults.length === 0 && searchQuery ? (
                          <div className="p-8 text-center">
                            <div className="text-gray-400 text-4xl mb-3">🔍</div>
                            <p className="text-gray-600">محصولی یافت نشد</p>
                            <p className="text-gray-400 text-sm mt-1">نام دیگری را امتحان کنید</p>
                          </div>
                        ) : searchResults.length > 0 ? (
                          <div>
                            {searchResults.map((product) => (
                              <Link
                                key={product.id}
                                href={`/product/${product.id}`}
                                className="flex items-center gap-3 p-4 hover:bg-gray-50 border-b border-gray-100"
                                onClick={closeSearch}
                              >
                                <div className={`w-14 h-14 ${product.imageColor} rounded-lg flex-shrink-0`}></div>
                                <div className="flex-1 min-w-0">
                                  <div className="font-medium text-gray-900 truncate">{product.name}</div>
                                  <div className="text-sm text-gray-500 truncate">{product.description}</div>
                                  <div className="flex items-center justify-between mt-1">
                                    <span className="text-red-600 font-bold">{product.price.toLocaleString()} تومان</span>
                                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                                      {product.category}
                                    </span>
                                  </div>
                                </div>
                              </Link>
                            ))}

                            <div className="p-3 border-t border-gray-100 bg-gray-50">
                              <div className="text-center text-sm text-gray-600">
                                {searchResults.length} محصول یافت شد
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="p-6">
                            <h4 className="font-medium text-gray-700 mb-3">پیشنهادات جستجو</h4>
                            <div className="flex flex-wrap gap-2">
                              {['پیتزا', 'برگر', 'سالاد', 'نوشیدنی', 'ساندویچ', 'دسر'].map((tag) => (
                                <button
                                  key={tag}
                                  onClick={() => handleSearch(tag)}
                                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg text-sm transition-colors"
                                >
                                  {tag}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* سرچ دسکتاپ (Popup) */}
                    <div className="hidden md:block">
                      <div className="p-4 border-b border-gray-200">
                        <div className="relative">
                          <input
                            ref={inputRef}
                            type="text"
                            placeholder="جستجوی غذا..."
                            value={searchQuery}
                            onChange={(e) => handleSearch(e.target.value)}
                            className="w-full bg-gray-100 rounded-lg px-4 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-red-300 text-sm"
                            autoFocus
                          />
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />

                          {searchQuery && (
                            <button
                              onClick={clearSearch}
                              className="absolute left-10 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                              <X size={16} />
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="max-h-80 overflow-y-auto">
                        {searchResults.length === 0 ? (
                          <div className="p-8 text-center">
                            {searchQuery ? (
                              <>
                                <div className="text-gray-400 text-3xl mb-2">🔍</div>
                                <p className="text-gray-600">محصولی یافت نشد</p>
                                <p className="text-gray-400 text-xs mt-1">نام دیگری را امتحان کنید</p>
                              </>
                            ) : (
                              <>
                                <div className="text-gray-400 text-3xl mb-2">🔎</div>
                                <p className="text-gray-600">نام غذا را جستجو کنید</p>
                                <div className="flex flex-wrap gap-1.5 justify-center mt-3">
                                  {['پیتزا', 'برگر', 'سالاد'].map((tag) => (
                                    <button
                                      key={tag}
                                      onClick={() => handleSearch(tag)}
                                      className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-2.5 py-1 rounded text-xs transition-colors"
                                    >
                                      {tag}
                                    </button>
                                  ))}
                                </div>
                              </>
                            )}
                          </div>
                        ) : (
                          <>
                            {searchResults.map((product) => (
                              <Link
                                key={product.id}
                                href={`/product/${product.id}`}
                                className="flex items-center gap-3 p-3 hover:bg-gray-50 border-b border-gray-100 last:border-b-0 transition-colors"
                                onClick={closeSearch}
                              >
                                <div className={`w-10 h-10 ${product.imageColor} rounded-lg flex-shrink-0`}></div>
                                <div className="flex-1 min-w-0">
                                  <div className="font-medium text-gray-900 truncate text-sm">{product.name}</div>
                                  <div className="text-xs text-gray-500 truncate">{product.description}</div>
                                </div>
                                <div className="text-left">
                                  <div className="font-bold text-red-600 text-sm">{product.price.toLocaleString()} تومان</div>
                                  <div className="text-xs text-gray-500">{product.category}</div>
                                </div>
                              </Link>
                            ))}

                            <div className="p-3 border-t border-gray-100 bg-gray-50">
                              <div className="text-center text-xs text-gray-600">
                                {searchResults.length} محصول یافت شد
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* دکمه سبد خرید */}
              <div className="relative">
                <button
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors relative group"
                  onClick={() => setIsCartOpen(true)}
                >
                  <ShoppingCart size={22} className="text-gray-600" />
                  {totalItems > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                      {totalItems}
                    </span>
                  )}
                  
                  {/* Tooltip */}
                  <span className="absolute top-full right-0 mt-2 hidden group-hover:block bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                    مشاهده سبد خرید
                  </span>
                </button>
              </div>

              {/* دکمه‌های ورود/ثبت‌نام */}
              <div className="hidden md:flex items-center">
                <Link
                  href="/auth/login"
                  className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white font-medium py-2 px-5 rounded-lg transition-all duration-200 shadow-sm hover:shadow flex items-center gap-2"
                >
                  <User size={16} />
                  <span>ورود / ثبت‌نام</span>
                </Link>
              </div>

              {/* آیکون کاربر برای موبایل */}
              <Link href="/auth/login" className="md:hidden p-2 bg-red-600 text-white rounded-lg">
                <User size={18} />
              </Link>
            </div>
          </div>

          {/* منوی موبایل */}
          {isMenuOpen && (
            <div className="md:hidden mt-3 pb-3 border-t border-gray-200 pt-3">
              <div className="flex flex-col space-y-3">
                {/* سرچ در منوی موبایل */}
                <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2">
                  <Search size={18} className="text-gray-500 ml-2" />
                  <button
                    onClick={openSearch}
                    className="bg-transparent w-full text-right outline-none text-gray-500 text-sm"
                  >
                    جستجو در منو...
                  </button>
                </div>

                {menuItems.map((item: MenuItem) => (
                  <Link
                    key={item.id}
                    href={item.link}
                    className="flex items-center justify-between text-gray-800 hover:text-red-600 font-medium py-2 transition-colors border-b border-gray-100 last:border-b-0 text-sm group"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span>{item.title}</span>
                    {item.title === 'سبد خرید' && totalItems > 0 && (
                      <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full">
                        {totalItems}
                      </span>
                    )}
                  </Link>
                ))}

                {/* منوی کاربری در موبایل */}
                <div className="pt-2 border-t border-gray-200">
                  <h4 className="text-xs text-gray-500 mb-2 font-medium">حساب کاربری</h4>
                  {userMenuItems.slice(0, 3).map((item) => (
                    <Link
                      key={item.id}
                      href={item.link}
                      className="block text-gray-600 hover:text-red-600 py-1.5 text-sm"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>

                {/* دکمه ورود/ثبت‌نام در موبایل */}
                <Link
                  href="/auth"
                  className="bg-red-600 hover:bg-red-700 text-white font-medium py-2.5 rounded-lg transition-colors text-sm mt-2 text-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  ورود / ثبت‌نام
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* سایدبار سبد خرید */}
      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
      />
    </>
  );
};

export default Header;