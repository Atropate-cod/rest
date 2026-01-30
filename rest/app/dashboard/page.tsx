'use client';

import { useState } from 'react';
import Link from 'next/link';
import Sidebar from '@/app/components/dashboard/Sidebar';
import MobileHeader from '@/app/components/ui/MobileHeader';
import OrdersTab from '@/app/components/dashboard/OrdersTab';
import ProfileTab from '@/app/components/dashboard/ProfileTab';
import AddressTab from '@/app/components/dashboard/AddressTab';
import PaymentTab from '@/app/components/dashboard/PaymentTab';

const DashboardPage = () => {
  const [activeTab, setActiveTab] = useState('orders');
  const [userData, setUserData] = useState({
    id: 1,
    name: 'علی محمدی',
    email: 'ali@gmail.com',
    phone: '09123456789',
    avatar: '', // به جای null خالی بذار
    address: 'تهران، خیابان ولیعصر، پلاک ۱۲۳',
    joinDate: '۱۴۰۲/۰۵/۱۵',
    emailVerified: true,
    phoneVerified: true,
    totalOrders: 8,
    rating: 4.8
  });

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'orders':
        return <OrdersTab userData={userData} />;
      case 'profile':
        return <ProfileTab userData={userData} setUserData={setUserData} />;
      case 'address':
        return <AddressTab />;
      case 'payment':
        return <PaymentTab />;
      default:
        return <OrdersTab userData={userData} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <MobileHeader 
        userData={userData} 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div className="container max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <Sidebar 
            userData={userData} 
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />

          <div className="lg:w-3/4">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
              <div className="lg:hidden border-b border-gray-200">
                <div className="flex overflow-x-auto px-4">
                  {['orders', 'profile', 'address', 'payment'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-shrink-0 px-4 py-3 border-b-2 text-sm font-medium ${
                        activeTab === tab 
                          ? 'border-red-600 text-red-600' 
                          : 'border-transparent text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      {tab === 'orders' && 'سفارش‌ها'}
                      {tab === 'profile' && 'پروفایل'}
                      {tab === 'address' && 'آدرس‌ها'}
                      {tab === 'payment' && 'پرداخت'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 lg:p-6">
                {renderActiveTab()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;