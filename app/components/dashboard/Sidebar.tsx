'use client';

import { 
  User, ShoppingBag, MapPin, CreditCard, LogOut, 
  Home, Star, ChevronLeft, Settings, Bell, Shield
} from 'lucide-react';
import Link from 'next/link';

interface UserData {
  name: string;
  email: string;
  joinDate: string;
  totalOrders: number;
  rating: number;
  avatar:string;
  emailVerified: boolean;
  phoneVerified: boolean;
}

interface SidebarProps {
  userData: UserData;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar = ({ userData, activeTab, setActiveTab }: SidebarProps) => {
  const handleLogout = () => {
    if (confirm('آیا می‌خواهید از حساب کاربری خارج شوید؟')) {
      // لاجیک خروج
      console.log('User logged out');
      // در اینجا باید session رو پاک کنیم و به صفحه ورود هدایت کنیم
      window.location.href = '/auth';
    }
  };

  const menuItems = [
    { id: 'orders', icon: ShoppingBag, label: 'سفارش‌های من', count: userData.totalOrders },
    { id: 'profile', icon: User, label: 'اطلاعات حساب' },
    { id: 'address', icon: MapPin, label: 'آدرس‌ها' },
    { id: 'payment', icon: CreditCard, label: 'روش‌های پرداخت' },
    { id: 'notifications', icon: Bell, label: 'اعلان‌ها' },
    { id: 'security', icon: Shield, label: 'امنیت' },
    { id: 'settings', icon: Settings, label: 'تنظیمات' },
  ];

  return (
    <div className="hidden lg:block lg:w-1/4">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 sticky top-6">
        <div className="text-center mb-8">
          <div className="relative w-20 h-20 bg-gradient-to-br from-gray-900 to-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            {userData.avatar ? (
              <img 
                src={userData.avatar} 
                alt={userData.name}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <User className="text-white" size={28} />
            )}
            <button className="absolute -bottom-1 -right-1 w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center hover:bg-red-700 transition-colors">
              <EditIcon size={14} />
            </button>
          </div>
          
          <h2 className="text-lg font-bold text-gray-900">{userData.name}</h2>
          <p className="text-gray-600 text-sm mt-1">{userData.email}</p>
          
          <div className="flex items-center justify-center gap-2 mt-2">
            <Star className="text-yellow-500" size={14} />
            <span className="text-xs text-gray-600">
              {userData.rating} امتیاز • عضویت از {userData.joinDate}
            </span>
          </div>
          
          <div className="flex items-center justify-center gap-2 mt-3">
            {userData.emailVerified && (
              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full flex items-center gap-1">
                <CheckIcon size={10} />
                ایمیل تایید شده
              </span>
            )}
            {userData.phoneVerified && (
              <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full flex items-center gap-1">
                <CheckIcon size={10} />
                شماره تایید شده
              </span>
            )}
          </div>
        </div>

        <nav className="space-y-1 mb-8">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200 ${
                activeTab === item.id 
                  ? 'bg-gray-900 text-white shadow-md transform scale-[1.02]' 
                  : 'hover:bg-gray-100 text-gray-700 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.count && (
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    activeTab === item.id 
                      ? 'bg-white/20' 
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {item.count}
                  </span>
                )}
                <ChevronLeft size={16} className={activeTab === item.id ? 'text-white/70' : 'text-gray-400'} />
              </div>
            </button>
          ))}
        </nav>
        
        <div className="space-y-3 pt-6 border-t border-gray-200">
          <Link 
            href="/" 
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 text-gray-700 hover:text-gray-900 transition-colors"
          >
            <Home size={18} />
            <span className="font-medium">بازگشت به سایت</span>
          </Link>
          
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-50 text-red-600 hover:text-red-700 transition-colors"
          >
            <LogOut size={18} />
            <span className="font-medium">خروج از حساب</span>
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-lg font-bold text-gray-900">{userData.totalOrders}</div>
              <div className="text-xs text-gray-600">کل سفارش‌ها</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-lg font-bold text-gray-900">{userData.rating}</div>
              <div className="text-xs text-gray-600">امتیاز شما</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// آیکون‌های کمکی
const EditIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const CheckIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default Sidebar;