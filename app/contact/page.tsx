// app/contact/page.tsx
'use client';

import { useState } from 'react';
import {
  Phone, Mail, MapPin, Clock, MessageSquare, Send,
  CheckCircle, HeadphonesIcon as Support
} from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'تلفن تماس',
      details: ['۰۲۱-۱۲۳۴۵۶۷۸', '۰۹۱۲۳۴۵۶۷۸۹'],
      description: 'پاسخگوی شما در ۲۴ ساعت شبانه‌روز'
    },
    {
      icon: Mail,
      title: 'ایمیل',
      details: ['info@restaurant.com', 'support@restaurant.com'],
      description: 'ظرف ۲۴ ساعت پاسخ داده می‌شود'
    },
    {
      icon: MapPin,
      title: 'آدرس',
      details: ['تهران، خیابان ولیعصر، پلاک ۱۲۳', 'طبقه دوم، واحد ۴'],
      description: 'ساعات بازدید: ۱۰ صبح تا ۱۰ شب'
    },
    {
      icon: Clock,
      title: 'ساعات کاری',
      details: ['هر روز هفته: ۱۰:۰۰ - ۲۳:۰۰', 'جمعه‌ها: ۱۲:۰۰ - ۰۰:۰۰'],
      description: 'پذیرش سفارش آنلاین ۲۴ ساعته'
    }
  ];

  const faqs = [
    {
      question: 'سفارش من چه زمانی تحویل داده می‌شود؟',
      answer: 'زمان تحویل بستگی به موقعیت مکانی شما دارد. معمولاً بین ۳۰ تا ۶۰ دقیقه'
    },
    {
      question: 'چگونه می‌توانم سفارشم را پیگیری کنم؟',
      answer: 'از طریق پنل کاربری یا شماره پیگیری که پس از سفارش دریافت می‌کنید'
    },
    {
      question: 'آیا امکان پرداخت در محل وجود دارد؟',
      answer: 'بله، علاوه بر پرداخت آنلاین، امکان پرداخت نقدی در محل نیز فراهم است'
    },
    {
      question: 'سفارش‌ها در چه محدوده‌ای ارسال می‌شوند؟',
      answer: 'سفارش‌ها در محدوده شهر تهران و حومه ارسال می‌شوند'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* هدر مخصوص صفحه */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="container max-w-7xl mx-auto px-4 py-12">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-3">تماس با ما</h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              ما اینجا هستیم تا به سوالات شما پاسخ دهیم. تیم پشتیبانی ما آماده کمک به شماست.
            </p>
          </div>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* سایدبار اطلاعات تماس */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 sticky top-6">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-red-100 to-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Support size={32} className="text-red-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">پشتیبانی آنلاین</h2>
                <p className="text-gray-600">
                  تیم پشتیبانی ما همواره آماده پاسخگویی به شماست
                </p>
              </div>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-100 to-red-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <info.icon className="text-red-600" size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">{info.title}</h3>
                      <div className="space-y-1">
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-gray-700">{detail}</p>
                        ))}
                      </div>
                      <p className="text-sm text-gray-500 mt-2">{info.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* نقشه */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="font-bold text-gray-900 mb-4">موقعیت ما روی نقشه</h3>
                <div className="bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl h-48 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin size={32} className="text-gray-500 mx-auto mb-2" />
                    <p className="text-gray-600">تهران، خیابان ولیعصر</p>
                    <p className="text-gray-500 text-sm">برای مشاهده دقیق‌تر کلیک کنید</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* فرم تماس */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
              <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white p-6">
                <div className="flex items-center gap-3">
                  <MessageSquare size={24} />
                  <div>
                    <h2 className="text-xl font-bold">ارسال پیام</h2>
                    <p className="text-white/70 text-sm">پیام خود را برای ما ارسال کنید</p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="text-green-600" size={36} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">پیام شما ارسال شد!</h3>
                    <p className="text-gray-600 mb-6 max-w-md mx-auto">
                      با تشکر از تماس شما. تیم پشتیبانی ما در اسرع وقت با شما تماس خواهد گرفت.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
                    >
                      ارسال پیام جدید
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          نام و نام خانوادگی *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-300 focus:border-transparent"
                          placeholder="مثال: علی محمدی"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          شماره تماس *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-300 focus:border-transparent"
                          placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        آدرس ایمیل *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-300 focus:border-transparent"
                        placeholder="example@gmail.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        موضوع *
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-300 focus:border-transparent"
                      >
                        <option value="">انتخاب موضوع</option>
                        <option value="complaint">شکایت و انتقاد</option>
                        <option value="suggestion">پیشنهاد</option>
                        <option value="question">سوال</option>
                        <option value="cooperation">همکاری</option>
                        <option value="other">موضوع دیگر</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        پیام شما *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-300 focus:border-transparent resize-none"
                        placeholder="پیام خود را اینجا بنویسید..."
                      />
                    </div>

                    <div className="flex items-center gap-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white font-medium rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl ${
                          isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                        }`}
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            <span>در حال ارسال...</span>
                          </>
                        ) : (
                          <>
                            <Send size={18} />
                            <span>ارسال پیام</span>
                          </>
                        )}
                      </button>

                      <p className="text-sm text-gray-500">
                        فیلدهای علامت‌دار (*) اجباری هستند
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* سوالات متداول */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 mt-8">
              <div className="border-b border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <MessageSquare size={24} className="text-red-600" />
                  سوالات متداول
                </h2>
                <p className="text-gray-600 mt-1">پاسخ سوالات پرتکرار شما</p>
              </div>

              <div className="p-6">
                <div className="space-y-4">
                  {faqs.map((faq, index) => (
                    <div key={index} className="border border-gray-200 rounded-xl p-5 hover:border-gray-300 transition-colors">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-red-600 font-bold text-sm">؟</span>
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900 mb-2">{faq.question}</h3>
                          <p className="text-gray-700">{faq.answer}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;