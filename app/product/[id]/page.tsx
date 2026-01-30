'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
  Star, ShoppingCart, Heart, Share2, ArrowRight,
  Minus, Plus, Clock, Shield, Truck, Check
} from 'lucide-react';
import { Product } from '../../types';
import { useCart } from '../../components/CartContext';
import AddToCartModal from '../../components/AddToCartModal';

// محصولات نمونه (در واقع باید از API بیاید)
const sampleProducts: Product[] = [
  {
    id: 1,
    name: 'پیتزا مخلوط ویژه',
    description: 'پیتزا با سس مخصوص، قارچ، فلفل دلمه‌ای، زیتون و پنیر موزارلا. این پیتزا با مواد اولیه تازه و مرغوب تهیه شده است. مناسب برای 2-3 نفر.',
    price: 125000,
    imageColor: 'bg-gradient-to-br from-red-50 to-red-100',
    rating: 4.8,
    category: 'پیتزا',
  },
  {
    id: 2,
    name: 'برگر کلاسیک',
    description: 'برگر گوشت گوساله با پنیر چدار، کاهو، گوجه و سس مخصوص. گوشت گوساله تازه با نان برگر ترد.',
    price: 85000,
    imageColor: 'bg-gradient-to-br from-amber-50 to-amber-100',
    rating: 4.5,
    category: 'برگر',
  },
  // ... محصولات دیگر
];

const ProductDetailPage = () => {
  const params = useParams();
  const router = useRouter();
  const productId = parseInt(params.id as string);
  
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState('متوسط');
  const [selectedOption, setSelectedOption] = useState('معمولی');
  
  const { addToCart } = useCart();

  useEffect(() => {
    // در واقعیت از API می‌آید
    const foundProduct = sampleProducts.find(p => p.id === productId);
    setProduct(foundProduct || null);
  }, [productId]);

  const handleAddToCart = () => {
    if (product) {
      // اضافه کردن با تعداد انتخاب شده
      for (let i = 0; i < quantity; i++) {
        addToCart(product);
      }
      setModalOpen(true);
    }
  };

  const increaseQuantity = () => {
    setQuantity(prev => prev + 1);
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container py-20">
          <div className="text-center">
            <div className="text-5xl mb-4">😕</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">محصول یافت نشد</h2>
            <p className="text-gray-600 mb-6">متأسفیم، محصول مورد نظر موجود نیست</p>
            <button
              onClick={() => router.push('/')}
              className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-6 rounded-lg"
            >
              بازگشت به صفحه اصلی
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-gray-200">
          <div className="container py-3">
            <div className="flex items-center text-sm text-gray-600">
              <button 
                onClick={() => router.push('/')}
                className="hover:text-red-600"
              >
                صفحه اصلی
              </button>
              <ArrowRight size={16} className="mx-2" />
              <button 
                onClick={() => router.push('/#products')}
                className="hover:text-red-600"
              >
                محصولات
              </button>
              <ArrowRight size={16} className="mx-2" />
              <span className="text-gray-900 font-medium">{product.category}</span>
              <ArrowRight size={16} className="mx-2" />
              <span className="text-red-600 font-medium">{product.name}</span>
            </div>
          </div>
        </div>

        <div className="container py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* بخش تصویر محصول */}
            <div className="space-y-4">
              {/* تصویر اصلی */}
              <div className={`h-96 ${product.imageColor} rounded-2xl shadow-lg overflow-hidden relative`}>
                <div className="absolute top-4 right-4">
                  <button
                    onClick={() => setIsFavorite(!isFavorite)}
                    className={`p-2 rounded-full ${
                      isFavorite 
                        ? 'bg-red-100 text-red-600' 
                        : 'bg-white/90 text-gray-600'
                    }`}
                  >
                    <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
                  </button>
                </div>
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold">
                  {product.category}
                </div>
              </div>

              {/* تصاویر کوچک (نمونه) */}
              <div className="grid grid-cols-4 gap-3">
                {[1, 2, 3, 4].map((item) => (
                  <div 
                    key={item}
                    className={`h-24 ${product.imageColor} rounded-lg cursor-pointer hover:opacity-80 transition-opacity`}
                  />
                ))}
              </div>

              {/* ویژگی‌های محصول */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
                <div className="bg-white p-4 rounded-xl border border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Truck size={20} className="text-green-600" />
                    </div>
                    <div>
                      <div className="font-medium">تحویل سریع</div>
                      <div className="text-sm text-gray-500">۳۰-۴۵ دقیقه</div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-4 rounded-xl border border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Shield size={20} className="text-blue-600" />
                    </div>
                    <div>
                      <div className="font-medium">تضمین کیفیت</div>
                      <div className="text-sm text-gray-500">تازه و باکیفیت</div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-4 rounded-xl border border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <Clock size={20} className="text-purple-600" />
                    </div>
                    <div>
                      <div className="font-medium">آماده‌سازی</div>
                      <div className="text-sm text-gray-500">۱۵-۲۰ دقیقه</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* بخش اطلاعات محصول */}
            <div className="space-y-6">
              {/* عنوان و امتیاز */}
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                  {product.name}
                </h1>
                
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i}
                        size={20}
                        className={`${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-500 fill-yellow-500'
                            : 'text-gray-300'
                        } ml-1`}
                      />
                    ))}
                    <span className="mr-2 font-medium">{product.rating}</span>
                  </div>
                  <span className="text-gray-500">({Math.floor(Math.random() * 100) + 50} نظر)</span>
                </div>

                <p className="text-gray-600 text-lg leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* قیمت */}
              <div className="bg-white p-6 rounded-xl border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-2xl md:text-3xl font-bold text-red-600">
                      {product.price.toLocaleString()} تومان
                    </div>
                    <div className="text-sm text-gray-500">قیمت واحد</div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-xl font-bold text-gray-900">
                      {(product.price * quantity).toLocaleString()} تومان
                    </div>
                    <div className="text-sm text-gray-500">قیمت کل</div>
                  </div>
                </div>

                {/* سایز (برای غذاهای خاص) */}
                <div className="mb-6">
                  <div className="font-medium mb-3">سایز:</div>
                  <div className="flex gap-3">
                    {['کوچک', 'متوسط', 'بزرگ'].map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`flex-1 py-3 rounded-lg border transition-all ${
                          selectedSize === size
                            ? 'border-red-600 bg-red-50 text-red-600 font-medium'
                            : 'border-gray-300 hover:border-red-300'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* گزینه‌های اضافی */}
                <div className="mb-6">
                  <div className="font-medium mb-3">گزینه‌ها:</div>
                  <div className="grid grid-cols-2 gap-3">
                    {['معمولی', 'فوق العاده', 'بدون پنیر', 'تند'].map((option) => (
                      <button
                        key={option}
                        onClick={() => setSelectedOption(option)}
                        className={`py-2.5 rounded-lg border transition-all flex items-center justify-center gap-2 ${
                          selectedOption === option
                            ? 'border-red-600 bg-red-50 text-red-600 font-medium'
                            : 'border-gray-300 hover:border-red-300'
                        }`}
                      >
                        {selectedOption === option && <Check size={16} />}
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                {/* تعداد و دکمه خرید */}
                <div className="flex items-center gap-4">
                  {/* انتخاب تعداد */}
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={decreaseQuantity}
                      className="w-12 h-12 flex items-center justify-center hover:bg-gray-100 rounded-r-lg"
                    >
                      <Minus size={20} />
                    </button>
                    <div className="w-12 h-12 flex items-center justify-center font-bold text-lg">
                      {quantity}
                    </div>
                    <button
                      onClick={increaseQuantity}
                      className="w-12 h-12 flex items-center justify-center hover:bg-gray-100 rounded-l-lg"
                    >
                      <Plus size={20} />
                    </button>
                  </div>

                  {/* دکمه افزودن به سبد */}
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-3"
                  >
                    <ShoppingCart size={20} />
                    افزودن به سبد خرید
                  </button>
                </div>
              </div>

              {/* اطلاعات اضافی */}
              <div className="bg-white p-6 rounded-xl border border-gray-200 space-y-4">
                <div className="font-medium text-lg mb-3">اطلاعات بیشتر</div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      <Check size={16} className="text-gray-600" />
                    </div>
                    <div>
                      <div className="font-medium">مواد اولیه</div>
                      <div className="text-sm text-gray-500">تازه و باکیفیت</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      <Check size={16} className="text-gray-600" />
                    </div>
                    <div>
                      <div className="font-medium">مناسب برای</div>
                      <div className="text-sm text-gray-500">۲-۳ نفر</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      <Check size={16} className="text-gray-600" />
                    </div>
                    <div>
                      <div className="font-medium">زمان آماده‌سازی</div>
                      <div className="text-sm text-gray-500">۱۵-۲۰ دقیقه</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      <Check size={16} className="text-gray-600" />
                    </div>
                    <div>
                      <div className="font-medium">کالری</div>
                      <div className="text-sm text-gray-500">حدود ۸۰۰ کالری</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* دکمه اشتراک‌گذاری */}
              <div className="flex items-center gap-3">
                <button className="flex-1 border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
                  <Share2 size={18} />
                  اشتراک‌گذاری
                </button>
                <button className="flex-1 border border-red-600 text-red-600 hover:bg-red-50 font-medium py-3 rounded-lg transition-colors">
                  افزودن به علاقه‌مندی‌ها
                </button>
              </div>
            </div>
          </div>

          {/* محصولات مشابه */}
          <div className="mt-16">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">محصولات مشابه</h2>
              <button 
                onClick={() => router.push('/#products')}
                className="text-red-600 hover:text-red-700 font-medium flex items-center gap-1"
              >
                مشاهده همه
                <ArrowRight size={16} />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {sampleProducts.slice(0, 4).map((similarProduct) => (
                <div 
                  key={similarProduct.id}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => router.push(`/product/${similarProduct.id}`)}
                >
                  <div className={`h-40 ${similarProduct.imageColor} relative`}>
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-xs font-semibold px-2 py-1 rounded-full">
                      {similarProduct.category}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 mb-2 line-clamp-1">
                      {similarProduct.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Star size={14} className="text-yellow-500 fill-yellow-500 ml-1" />
                        <span className="font-medium">{similarProduct.rating}</span>
                      </div>
                      <span className="text-lg font-bold text-red-600">
                        {similarProduct.price.toLocaleString()} تومان
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modal برای افزودن به سبد خرید */}
      <AddToCartModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        product={product}
      />
    </>
  );
};

export default ProductDetailPage;