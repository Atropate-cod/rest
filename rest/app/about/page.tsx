// app/about/page.tsx
'use client';

import {
  Users, Award, Clock, Heart, Star, TrendingUp,
  Shield, Truck, Coffee, CheckCircle
} from 'lucide-react';

const AboutPage = () => {
  const stats = [
    { icon: Users, value: '۱۰,۰۰۰+', label: 'مشتری راضی' },
    { icon: Award, value: '۵۰+', label: 'جایزه کسب شده' },
    { icon: Clock, value: '۳۰ دقیقه', label: 'میانگین تحویل' },
    { icon: Coffee, value: '۱۰۰+', label: 'محصول متنوع' },
  ];

  const team = [
    { name: 'علی محمدی', role: 'مدیر عامل', image: 'ع', color: 'bg-red-100 text-red-800' },
    { name: 'مریم احمدی', role: 'سرآشپز', image: 'م', color: 'bg-blue-100 text-blue-800' },
    { name: 'رضا کریمی', role: 'مدیر فنی', image: 'ر', color: 'bg-green-100 text-green-800' },
    { name: 'سارا نظری', role: 'مدیر بازاریابی', image: 'س', color: 'bg-purple-100 text-purple-800' },
  ];

  const values = [
    {
      icon: Heart,
      title: 'کیفیت بالا',
      description: 'استفاده از بهترین مواد اولیه و تازه'
    },
    {
      icon: Shield,
      title: 'امنیت غذایی',
      description: 'رعایت تمام استانداردهای بهداشتی'
    },
    {
      icon: Truck,
      title: 'تحویل سریع',
      description: 'ارسال سفارش در کوتاه‌ترین زمان'
    },
    {
      icon: Star,
      title: 'رضایت مشتری',
      description: 'اولویت اول ما رضایت شماست'
    }
  ];

  const timeline = [
    { year: '۱۴۰۰', title: 'تأسیس', description: 'شروع فعالیت با ۲ نفر' },
    { year: '۱۴۰۱', title: 'رشد', description: 'رسیدن به ۱۰۰ مشتری ثابت' },
    { year: '۱۴۰۲', title: 'توسعه', description: 'افتتاح شعبه دوم و اپ موبایل' },
    { year: '۱۴۰۳', title: 'پیشرو', description: 'برترین رستوران آنلاین شهر' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* هدر مخصوص صفحه */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="container max-w-7xl mx-auto px-4 py-12">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-3">درباره رستوران آنلاین</h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              ما داستان عشق به غذا و سرویس‌دهی عالی را می‌نویسیم
            </p>
          </div>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto px-4 py-12">
        
        {/* آمار */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-br from-red-100 to-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="text-red-600" size={28} />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* داستان ما */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden mb-16">
          <div className="p-8 md:p-12">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="lg:w-1/2">
                <div className="bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl h-80 md:h-96 flex items-center justify-center">
                  <div className="text-center">
                    <Coffee size={48} className="text-gray-500 mx-auto mb-4" />
                    <p className="text-gray-600">تصویر رستوران ما</p>
                  </div>
                </div>
              </div>
              
              <div className="lg:w-1/2">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">داستان ما</h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    رستوران آنلاین در سال ۱۴۰۰ با یک ایده ساده شروع به کار کرد: 
                    <strong className="text-red-600"> "سفارش غذای خوشمزه و سالم در کمترین زمان ممکن"</strong>
                  </p>
                  <p>
                    ما معتقدیم که غذای خوب می‌تواند روز افراد را بسازد. به همین دلیل تیمی از بهترین 
                    آشپزها و متخصصان تغذیه را گرد هم آوردیم تا غذایی ارائه دهیم که هم خوشمزه باشد 
                    و هم برای سلامتی مفید.
                  </p>
                  <p>
                    امروز با افتخار به یکی از محبوب‌ترین رستوران‌های آنلاین شهر تبدیل شده‌ایم و 
                    هر روز در حال بهبود خدمات و گسترش تنوع غذایی هستیم.
                  </p>
                </div>
                
                <div className="mt-8 p-6 bg-gradient-to-r from-red-50 to-red-100 border border-red-200 rounded-xl">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="text-red-600 mt-0.5" size={20} />
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">ماموریت ما</h4>
                      <p className="text-gray-700">
                        ارائه بهترین تجربه سفارش غذا با بالاترین کیفیت، سریع‌ترین تحویل و دوست‌ترین پشتیبانی
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ارزش‌های ما */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">ارزش‌های ما</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow">
                <div className="w-14 h-14 bg-gradient-to-br from-red-100 to-red-50 rounded-xl flex items-center justify-center mb-4">
                  <value.icon className="text-red-600" size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* تیم ما */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">تیم ما</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow">
                <div className="p-6">
                  <div className={`w-20 h-20 ${member.color} rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold`}>
                    {member.image}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 text-center mb-2">{member.name}</h3>
                  <p className="text-red-600 text-center font-medium mb-4">{member.role}</p>
                  <p className="text-gray-600 text-center text-sm">
                    با بیش از ۵ سال تجربه در صنعت غذا
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* خط زمانی */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">مسیر موفقیت</h2>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-red-500 to-red-600 hidden md:block"></div>
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div 
                  key={index} 
                  className={`flex flex-col md:flex-row items-center gap-6 ${
                    index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-red-600 rounded-full border-4 border-white shadow-lg hidden md:block"></div>
                  
                  <div className={`md:w-5/12 ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                      <div className="text-2xl font-bold text-red-600 mb-2">{item.year}</div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                  
                  <div className="md:w-2/12 text-center">
                    <div className="inline-block bg-red-600 text-white px-4 py-2 rounded-full font-bold">
                      {item.year}
                    </div>
                  </div>
                  
                  <div className="md:w-5/12 hidden md:block"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* پیام پایانی */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-2xl p-8 md:p-12 mt-16">
          <div className="max-w-3xl mx-auto text-center">
            <TrendingUp size={48} className="mx-auto mb-6 text-red-400" />
            <h2 className="text-3xl font-bold mb-6">به خانواده ما بپیوندید</h2>
            <p className="text-xl text-white/90 mb-8">
              هر روز در حال بهبود و ارائه خدمات بهتر به مشتریان عزیزمان هستیم. 
              تجربه‌ای متفاوت از سفارش غذای آنلاین را با ما تجربه کنید.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;