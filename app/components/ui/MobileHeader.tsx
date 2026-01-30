'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  User, Home, Menu, X, ShoppingBag, MapPin, 
  CreditCard, Bell, Settings, Shield, LogOut
} from 'lucide-react';

interface MobileHeaderProps {
  userData: any;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const MobileHeader = ({ userData, activeTab, setActiveTab }: MobileHeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'orders', icon: ShoppingBag, label: 'سفارش‌های من' },
    { id: 'profile', icon: User, label: 'اطلاعات حساب' },
    { id: 'address', icon: MapPin, label: 'آدرس‌ها' },
    { id: 'payment', icon: CreditCard, label: 'روش‌های پرداخت' },
    { id: 'notifications', icon: Bell, label: 'اعلان‌ها' },
    { id: 'security', icon: Shield, label: 'امنیت' },
    { id: 'settings', icon: Settings, label: 'تنظیمات' },
  ];

  const handleLogout = () => {
    if (confirm('آیا می‌خواهید از حساب کاربری خارج شوید؟')) {
      // لاجیک خروج
      console.log('User logged out');
      window.location.href = '/auth';
    }
  };

  return (
    <div className="lg:hidden">
      <div className="bg-white shadow-md sticky top-0 z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg hover:bg-gray-100"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-gray-900 to-gray-700 rounded-full flex items-center justify-center">
                {userData.avatar ? (
                  <img 
                    src={userData.avatar} 
                    alt={userData.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <User className="text-white" size={20} />
                )}
              </div>
              <div>
                <h1 className="font-bold text-gray-900 text-sm">حساب کاربری</h1>
                <p className="text-xs text-gray-600 truncate max-w-[120px]">{userData.name}</p>
              </div>
            </div>
          </div>
          
          <Link 
            href="/" 
            className="p-2 hover:bg-gray-100 rounded-lg"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <Home size={20} className="text-gray-700" />
          </Link>
        </div>
      </div>
      
      {/* منوی موبایل */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-200 z-40">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-gray-900 to-gray-700 rounded-full flex items-center justify-center">
                {userData.avatar ? (
                  <img 
                    src={userData.avatar} 
                    alt={userData.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <User className="text-white" size={24} />
                )}
              </div>
              <div>
                <h2 className="font-bold text-gray-900">{userData.name}</h2>
                <p className="text-xs text-gray-600">{userData.email}</p>
              </div>
            </div>
          </div>
          
          <div className="max-h-[60vh] overflow-y-auto">
            <nav className="p-2 space-y-1">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between p-3 rounded-lg ${
                    activeTab === item.id 
                      ? 'bg-gray-900 text-white' 
                      : 'hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <item.icon size={18} />
                    <span className="font-medium text-sm">{item.label}</span>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${
                    activeTab === item.id ? 'bg-white' : 'bg-gray-300'
                  }`} />
                </button>
              ))}
              
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-red-50 text-red-600"
              >
                <div className="flex items-center gap-3">
                  <LogOut size={18} />
                  <span className="font-medium text-sm">خروج از حساب</span>
                </div>
              </button>
            </nav>
            
            <div className="p-4 border-t border-gray-200">
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-lg font-bold text-gray-900">{userData.totalOrders}</div>
                  <div className="text-xs text-gray-600">سفارش‌ها</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-lg font-bold text-gray-900">{userData.rating}</div>
                  <div className="text-xs text-gray-600">امتیاز</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileHeader;