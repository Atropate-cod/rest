'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, ArrowRight, Home, CheckCircle, Lock, Key } from 'lucide-react';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [step, setStep] = useState(1); // 1: وارد کردن ایمیل، 2: نمایش موفقیت
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // شبیه‌سازی ارسال ایمیل
    setTimeout(() => {
      setIsLoading(false);
      setStep(2);
    }, 1500);
  };

  const handleBackToLogin = () => {
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-white flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        
        {/* هدر */}
        <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white p-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Key size={28} />
            <h1 className="text-2xl font-bold">بازیابی رمز عبور</h1>
          </div>
          <p className="text-white/90 text-sm">
            لینک بازیابی رمز عبور به ایمیل شما ارسال خواهد شد
          </p>
        </div>

        {/* محتوا */}
        <div className="p-6">
          {step === 1 ? (
            <>
              {/* راهنما */}
              <div className="mb-6 text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lock className="text-red-600" size={28} />
                </div>
                <h2 className="text-lg font-semibold text-gray-800 mb-2">
                  رمز عبور خود را فراموش کرده‌اید؟
                </h2>
                <p className="text-gray-600 text-sm">
                  ایمیل خود را وارد کنید. لینک بازیابی رمز عبور برای شما ارسال خواهد شد.
                </p>
              </div>

              {/* فرم */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    آدرس ایمیل
                  </label>
                  <div className="relative">
                    <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="example@gmail.com"
                      className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 pr-12 focus:outline-none focus:ring-1 focus:ring-red-300 focus:border-red-400 text-sm"
                      required
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    ایمیل باید همان آدرسی باشد که با آن ثبت‌نام کرده‌اید
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full bg-gradient-to-r from-red-500 to-orange-500 text-white font-medium py-3 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2 ${
                    isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:from-red-600 hover:to-orange-600'
                  }`}
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>در حال ارسال...</span>
                    </>
                  ) : (
                    <>
                      <span>ارسال لینک بازیابی</span>
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </form>

              {/* لینک‌های راهنما */}
              <div className="space-y-3 mt-6 pt-4 border-t border-gray-200">
                <button
                  onClick={handleBackToLogin}
                  className="w-full text-center text-red-500 hover:text-red-600 font-medium py-2 text-sm"
                >
                  بازگشت به صفحه ورود
                </button>
                
                <Link 
                  href="/" 
                  className="flex items-center justify-center gap-2 text-gray-500 hover:text-gray-700 text-sm"
                >
                  <Home size={16} />
                  <span>بازگشت به صفحه اصلی</span>
                </Link>
              </div>
            </>
          ) : (
            /* مرحله موفقیت */
            <div className="text-center py-4">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="text-green-600" size={36} />
              </div>
              
              <h2 className="text-xl font-bold text-gray-800 mb-3">
                ایمیل بازیابی ارسال شد!
              </h2>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-gray-700 text-sm">
                  <span className="font-semibold text-blue-600">{email}</span>
                </p>
                <p className="text-gray-600 text-sm mt-2">
                  لینک بازیابی رمز عبور به ایمیل بالا ارسال شد.
                </p>
              </div>
              
              <div className="space-y-3">
                <p className="text-gray-600 text-sm">
                  لطفاً صندوق ورودی ایمیل خود را بررسی کنید.
                </p>
                
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-right">
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600">•</span>
                      <span>لینک بازیابی فقط ۱ ساعت معتبر است</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600">•</span>
                      <span>اگر ایمیلی دریافت نکرده‌اید، پوشه اسپم را بررسی کنید</span>
                    </li>
                  </ul>
                </div>
                
                <div className="space-y-3 mt-6">
                  <button
                    onClick={() => {
                      setStep(1);
                      setEmail('');
                    }}
                    className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 rounded-lg transition-colors"
                  >
                    ارسال مجدد لینک
                  </button>
                  
                  <button
                    onClick={handleBackToLogin}
                    className="w-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-medium py-3 rounded-lg transition-all"
                  >
                    بازگشت به صفحه ورود
                  </button>
                  
                  <Link 
                    href="/" 
                    className="flex items-center justify-center gap-2 text-gray-500 hover:text-gray-700 text-sm mt-4"
                  >
                    <Home size={16} />
                    <span>بازگشت به صفحه اصلی</span>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
        
        {/* نکات امنیتی */}
        <div className="bg-gray-50 p-4 border-t border-gray-200">
          <div className="flex items-start gap-2">
            <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-red-600 text-xs font-bold">!</span>
            </div>
            <div className="text-right">
              <h4 className="text-xs font-medium text-gray-700 mb-1">نکات امنیتی</h4>
              <p className="text-xs text-gray-600">
                هرگز لینک بازیابی رمز عبور را با دیگران به اشتراک نگذارید. تیم پشتیبانی هرگز از شما درخواست رمز عبور نخواهد کرد.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;