// app/checkout/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ShoppingCart, CreditCard, Wallet, MapPin, Clock,
  CheckCircle, ChevronLeft, ChevronRight, Trash2, Plus,
  Minus, Shield, Lock, Truck, ArrowRight, Home, User,
  Phone, Edit2, AlertCircle, Package
} from 'lucide-react';

const CheckoutPage = () => {
  const router = useRouter();
  const [step, setStep] = useState(1); // 1: اطلاعات ارسال، 2: روش پرداخت، 3: تأیید نهایی
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isLoading, setIsLoading] = useState(false);
  const [deliveryTime, setDeliveryTime] = useState('30-45');

  // اطلاعات کاربر
  const [userInfo, setUserInfo] = useState({
    name: 'علی محمدی',
    phone: '09123456789',
    email: 'ali@gmail.com',
    address: 'تهران، خیابان ولیعصر، پلاک ۱۲۳',
    note: ''
  });

  // سبد خرید
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'پیتزا مخلوط ویژه', price: 125000, quantity: 1, imageColor: 'bg-gradient-to-br from-red-100 to-red-200' },
    { id: 2, name: 'برگر ویژه با سیب زمینی', price: 98000, quantity: 2, imageColor: 'bg-gradient-to-br from-amber-100 to-amber-200' },
    { id: 3, name: 'سالاد سزار', price: 65000, quantity: 1, imageColor: 'bg-gradient-to-br from-green-100 to-green-200' },
    { id: 4, name: 'نوشابه خانواده', price: 35000, quantity: 1, imageColor: 'bg-gradient-to-br from-blue-100 to-blue-200' },
  ]);

  // آدرس‌ها
  const addresses = [
    { id: 1, title: 'آدرس پیش‌فرض', address: userInfo.address, isDefault: true },
    { id: 2, title: 'آدرس محل کار', address: 'تهران، میدان ونک، برج نگین، طبقه ۸', isDefault: false },
  ];

  // روش‌های پرداخت
  const paymentMethods = [
    { id: 'card', title: 'پرداخت آنلاین', icon: CreditCard, description: 'پرداخت امن با درگاه بانکی' },
    { id: 'wallet', title: 'کیف پول', icon: Wallet, description: 'موجودی: ۵۰,۰۰۰ تومان' },
    { id: 'cash', title: 'پرداخت در محل', icon: Wallet, description: 'پرداخت نقدی هنگام تحویل' },
  ];

  // زمان‌های تحویل
  const deliveryTimes = [
    { id: '30-45', label: '۳۰-۴۵ دقیقه', description: 'سریع‌ترین زمان' },
    { id: '45-60', label: '۴۵-۶۰ دقیقه', description: 'زمان معمولی' },
    { id: '60-90', label: '۶۰-۹۰ دقیقه', description: 'زمان عادی' },
  ];

  // محاسبه قیمت‌ها
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 200000 ? 0 : 15000;
  const discount = subtotal > 150000 ? 20000 : 0;
  const total = subtotal + deliveryFee - discount;

  const handleQuantityChange = (id: number, change: number) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    );
  };

  const handleRemoveItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const handleNextStep = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      setIsLoading(true);
      // شبیه‌سازی پرداخت
      setTimeout(() => {
        setIsLoading(false);
        router.push('/checkout/success');
      }, 2000);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* هدر */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="container max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <ChevronLeft size={20} />
              </Link>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-500 rounded-full flex items-center justify-center">
                  <ShoppingCart size={20} />
                </div>
                <div>
                  <h1 className="text-xl font-bold">تکمیل خرید</h1>
                  <p className="text-white/70 text-sm">مرحله {step} از ۳</p>
                </div>
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-2">
              {[1, 2, 3].map((stepNum) => (
                <div key={stepNum} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    stepNum === step
                      ? 'bg-red-500 text-white'
                      : stepNum < step
                      ? 'bg-green-500 text-white'
                      : 'bg-white/20 text-white/70'
                  }`}>
                    {stepNum < step ? <CheckCircle size={16} /> : stepNum}
                  </div>
                  {stepNum < 3 && (
                    <div className={`w-12 h-1 mx-2 ${
                      stepNum < step ? 'bg-green-500' : 'bg-white/20'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* نوار پیشرفت - موبایل */}
      <div className="md:hidden bg-white shadow-sm">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">مرحله {step} از ۳</span>
            <span className="text-sm font-medium text-gray-900">
              {step === 1 && 'اطلاعات ارسال'}
              {step === 2 && 'روش پرداخت'}
              {step === 3 && 'تأیید نهایی'}
            </span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-red-500 to-red-600 transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          
          {/* محتوای اصلی */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
              
              {/* مرحله ۱: اطلاعات ارسال */}
              {step === 1 && (
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-50 rounded-xl flex items-center justify-center">
                      <User className="text-blue-600" size={24} />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">اطلاعات ارسال</h2>
                      <p className="text-gray-600 text-sm">لطفا اطلاعات تماس و آدرس خود را وارد کنید</p>
                    </div>
                  </div>

                  {/* اطلاعات کاربر */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="border border-gray-300 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <User size={18} className="text-gray-500" />
                          <span className="font-medium text-gray-900">نام و نام خانوادگی</span>
                        </div>
                        <button className="text-red-600 hover:text-red-700 text-sm">
                          <Edit2 size={16} />
                        </button>
                      </div>
                      <p className="text-gray-800">{userInfo.name}</p>
                    </div>
                    
                    <div className="border border-gray-300 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <Phone size={18} className="text-gray-500" />
                        <span className="font-medium text-gray-900">شماره تماس</span>
                      </div>
                      <p className="text-gray-800">{userInfo.phone}</p>
                    </div>
                  </div>

                  {/* انتخاب آدرس */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-gray-900 flex items-center gap-2">
                        <MapPin size={20} className="text-red-600" />
                        انتخاب آدرس تحویل
                      </h3>
                      <button className="text-sm text-red-600 hover:text-red-700 font-medium">
                        + افزودن آدرس جدید
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {addresses.map((address) => (
                        <div
                          key={address.id}
                          className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                            userInfo.address === address.address
                              ? 'border-red-500 bg-red-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                          onClick={() => setUserInfo({...userInfo, address: address.address})}
                        >
                          <div className="flex justify-between items-start mb-3">
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-gray-900">{address.title}</span>
                              {address.isDefault && (
                                <span className="px-2 py-1 bg-red-100 text-red-600 text-xs rounded-full">
                                  پیش‌فرض
                                </span>
                              )}
                            </div>
                            {userInfo.address === address.address && (
                              <CheckCircle className="text-green-500" size={20} />
                            )}
                          </div>
                          <p className="text-gray-700 text-sm leading-relaxed">{address.address}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* زمان تحویل */}
                  <div className="mb-6">
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <Clock size={20} className="text-red-600" />
                      زمان تحویل سفارش
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {deliveryTimes.map((time) => (
                        <button
                          key={time.id}
                          onClick={() => setDeliveryTime(time.id)}
                          className={`p-4 rounded-xl border-2 text-right transition-all ${
                            deliveryTime === time.id
                              ? 'border-red-500 bg-red-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="font-medium text-gray-900 mb-1">{time.label}</div>
                          <div className="text-sm text-gray-600">{time.description}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* یادداشت سفارش */}
                  <div>
                    <h3 className="font-bold text-gray-900 mb-4">یادداشت برای سفارش (اختیاری)</h3>
                    <textarea
                      value={userInfo.note}
                      onChange={(e) => setUserInfo({...userInfo, note: e.target.value})}
                      placeholder="مثلاً: درب منزل را بزنید"
                      className="w-full border border-gray-300 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-300 focus:border-transparent min-h-[100px] resize-none"
                    />
                  </div>
                </div>
              )}

              {/* مرحله ۲: روش پرداخت */}
              {step === 2 && (
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-green-50 rounded-xl flex items-center justify-center">
                      <CreditCard className="text-green-600" size={24} />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">روش پرداخت</h2>
                      <p className="text-gray-600 text-sm">لطفا روش پرداخت خود را انتخاب کنید</p>
                    </div>
                  </div>

                  {/* روش‌های پرداخت */}
                  <div className="space-y-4 mb-6">
                    {paymentMethods.map((method) => (
                      <div
                        key={method.id}
                        className={`border-2 rounded-xl p-5 cursor-pointer transition-all ${
                          paymentMethod === method.id
                            ? 'border-red-500 bg-red-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                        onClick={() => setPaymentMethod(method.id)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                              paymentMethod === method.id ? 'bg-red-100' : 'bg-gray-100'
                            }`}>
                              <method.icon className={paymentMethod === method.id ? 'text-red-600' : 'text-gray-600'} size={20} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900">{method.title}</div>
                              <div className="text-sm text-gray-600">{method.description}</div>
                            </div>
                          </div>
                          {paymentMethod === method.id && (
                            <CheckCircle className="text-green-500" size={20} />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* اطلاعات کارت (اگر پرداخت آنلاین انتخاب شده) */}
                  {paymentMethod === 'card' && (
                    <div className="border border-gray-300 rounded-xl p-5 mb-6">
                      <h3 className="font-bold text-gray-900 mb-4">اطلاعات کارت بانکی</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            شماره کارت
                          </label>
                          <input
                            type="text"
                            placeholder="۱۲۳۴ ۵۶۷۸ ۹۰۱۲ ۳۴۵۶"
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-300 focus:border-transparent"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              تاریخ انقضا
                            </label>
                            <input
                              type="text"
                              placeholder="MM/YY"
                              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-300 focus:border-transparent"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              CVV2
                            </label>
                            <input
                              type="text"
                              placeholder="۱۲۳"
                              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-300 focus:border-transparent"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* اطمینان پرداخت */}
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-5">
                    <div className="flex items-start gap-3">
                      <Shield className="text-green-600 mt-1" size={20} />
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">پرداخت امن و مطمئن</h4>
                        <ul className="space-y-2 text-sm text-gray-700">
                          <li className="flex items-center gap-2">
                            <CheckCircle size={16} className="text-green-500" />
                            <span>اطلاعات شما به صورت رمزنگاری شده منتقل می‌شود</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle size={16} className="text-green-500" />
                            <span>پرداخت شما تحت حفاظت سیستم‌های امنیتی بانکی است</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle size={16} className="text-green-500" />
                            <span>در صورت بروز مشکل، مبلغ به حساب شما بازگردانده می‌شود</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* مرحله ۳: تأیید نهایی */}
              {step === 3 && (
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-50 rounded-xl flex items-center justify-center">
                      <CheckCircle className="text-purple-600" size={24} />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">تأیید نهایی سفارش</h2>
                      <p className="text-gray-600 text-sm">لطفا اطلاعات سفارش خود را بررسی و تأیید کنید</p>
                    </div>
                  </div>

                  {/* خلاصه سفارش */}
                  <div className="border border-gray-300 rounded-xl p-5 mb-6">
                    <h3 className="font-bold text-gray-900 mb-4">خلاصه سفارش</h3>
                    
                    {/* آیتم‌های سفارش */}
                    <div className="space-y-4 mb-6">
                      {cartItems.map((item) => (
                        <div key={item.id} className="flex items-center justify-between pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                          <div className="flex items-center gap-3">
                            <div className={`w-16 h-16 rounded-lg ${item.imageColor}`}></div>
                            <div>
                              <div className="font-medium text-gray-900">{item.name}</div>
                              <div className="flex items-center gap-4 mt-2">
                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() => handleQuantityChange(item.id, -1)}
                                    className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100"
                                  >
                                    <Minus size={14} />
                                  </button>
                                  <span className="w-8 text-center font-medium">{item.quantity}</span>
                                  <button
                                    onClick={() => handleQuantityChange(item.id, 1)}
                                    className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100"
                                  >
                                    <Plus size={14} />
                                  </button>
                                </div>
                                <button
                                  onClick={() => handleRemoveItem(item.id)}
                                  className="text-red-600 hover:text-red-700"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </div>
                          </div>
                          <div className="text-left">
                            <div className="font-bold text-gray-900">
                              {(item.price * item.quantity).toLocaleString()} تومان
                            </div>
                            <div className="text-sm text-gray-600">{item.price.toLocaleString()} تومان</div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* اطلاعات ارسال */}
                    <div className="bg-gray-50 rounded-lg p-4 mb-4">
                      <div className="flex items-start gap-3">
                        <MapPin className="text-red-600 mt-1" size={18} />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 mb-1">آدرس تحویل</div>
                          <div className="text-sm text-gray-700">{userInfo.address}</div>
                          {userInfo.note && (
                            <div className="mt-2 text-sm text-gray-600">
                              <span className="font-medium">یادداشت:</span> {userInfo.note}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* زمان تحویل */}
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center gap-3">
                        <Clock className="text-red-600" size={18} />
                        <div>
                          <div className="font-medium text-gray-900">زمان تحویل</div>
                          <div className="text-sm text-gray-700">
                            {deliveryTimes.find(t => t.id === deliveryTime)?.label}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* تأیید نهایی */}
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-5">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="text-blue-600 mt-1" size={20} />
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">آخرین تأیید</h4>
                        <p className="text-sm text-gray-700 mb-4">
                          با کلیک روی دکمه "پرداخت و ثبت سفارش"، شما موافقت می‌کنید که سفارش خود را ثبت کرده‌اید 
                          و مبلغ {total.toLocaleString()} تومان از حساب شما کسر خواهد شد.
                        </p>
                        <div className="flex items-center gap-2">
                          <input type="checkbox" id="confirm" className="w-4 h-4 text-red-600 rounded" />
                          <label htmlFor="confirm" className="text-sm text-gray-700">
                            با <Link href="/terms" className="text-red-600 hover:text-red-700">قوانین و شرایط</Link> موافقم
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* دکمه‌های ناوبری */}
              <div className="border-t border-gray-200 p-6">
                <div className="flex flex-col md:flex-row justify-between gap-4">
                  <button
                    onClick={handlePrevStep}
                    disabled={step === 1}
                    className={`px-6 py-3 rounded-lg font-medium transition-all ${
                      step === 1
                        ? 'border border-gray-300 text-gray-400 cursor-not-allowed'
                        : 'border border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <ChevronRight size={18} />
                      <span>مرحله قبل</span>
                    </div>
                  </button>
                  
                  <button
                    onClick={handleNextStep}
                    disabled={isLoading}
                    className={`px-8 py-3 rounded-lg font-medium transition-all ${
                      isLoading
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white shadow-lg hover:shadow-xl'
                    }`}
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>در حال پردازش...</span>
                      </div>
                    ) : step === 3 ? (
                      <div className="flex items-center justify-center gap-2">
                        <Lock size={18} />
                        <span>پرداخت و ثبت سفارش</span>
                        <ArrowRight size={18} />
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-2">
                        <span>ادامه</span>
                        <ChevronLeft size={18} />
                      </div>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* سایدبار خلاصه سفارش */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 sticky top-6">
              <h3 className="font-bold text-gray-900 text-lg mb-6">خلاصه سفارش</h3>
              
              {/* آیتم‌های سبد خرید */}
              <div className="space-y-4 mb-6 max-h-80 overflow-y-auto">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 pb-4 border-b border-gray-100 last:border-0">
                    <div className={`w-12 h-12 rounded-lg ${item.imageColor}`}></div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 text-sm">{item.name}</div>
                      <div className="flex items-center justify-between mt-1">
                        <div className="text-sm text-gray-600">{item.quantity} × {item.price.toLocaleString()}</div>
                        <div className="font-medium text-gray-900">
                          {(item.price * item.quantity).toLocaleString()} تومان
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* جزئیات قیمت */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-700">
                  <span>جمع کل</span>
                  <span>{subtotal.toLocaleString()} تومان</span>
                </div>
                
                <div className="flex justify-between text-gray-700">
                  <span>هزینه ارسال</span>
                  <span>{deliveryFee === 0 ? 'رایگان' : `${deliveryFee.toLocaleString()} تومان`}</span>
                </div>
                
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>تخفیف</span>
                    <span>-{discount.toLocaleString()} تومان</span>
                  </div>
                )}
                
                {deliveryFee > 0 && (
                  <div className="text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Package size={14} />
                      <span>ارسال رایگان برای سفارش‌های بالای ۲۰۰,۰۰۰ تومان</span>
                    </div>
                  </div>
                )}
              </div>
              
              {/* جمع نهایی */}
              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-900 text-lg">مبلغ قابل پرداخت</span>
                  <span className="font-bold text-gray-900 text-xl">{total.toLocaleString()} تومان</span>
                </div>
              </div>
              
              {/* اطلاعات اضافی */}
              <div className="space-y-4">
                <div className="flex items-start gap-2">
                  <Truck size={18} className="text-gray-400 mt-0.5" />
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">زمان تحویل:</span>{' '}
                    {deliveryTimes.find(t => t.id === deliveryTime)?.label}
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <Shield size={18} className="text-gray-400 mt-0.5" />
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">پرداخت امن:</span>{' '}
                    اطلاعات شما کاملاً محفوظ می‌ماند
                  </div>
                </div>
              </div>
              
              {/* کوپن تخفیف */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="کد تخفیف"
                    className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-300 focus:border-transparent"
                  />
                  <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium text-sm transition-colors">
                    اعمال
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;