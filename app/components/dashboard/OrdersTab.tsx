'use client';

import { useState } from 'react';
import { 
  ShoppingBag, Calendar, DollarSign, CheckCircle, 
  Clock, XCircle, Truck, Search, Filter, Eye,
  Repeat, MessageSquare, Package, ChevronDown, Star
} from 'lucide-react';

interface OrdersTabProps {
  userData: any;
}

const OrdersTab = ({ userData }: OrdersTabProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const orders = [
    {
      id: 'ORD-001',
      date: '۱۴۰۲/۱۲/۱۵ - ۱۸:۳۰',
      items: [
        { name: 'پیتزا مخلوط ویژه', quantity: 1, price: 125000 },
        { name: 'کوکا کولا قوطی', quantity: 2, price: 40000 },
        { name: 'سالاد سزار', quantity: 1, price: 65000 }
      ],
      total: 185000,
      status: 'delivered',
      statusText: 'تحویل شده',
      statusColor: 'bg-green-100 text-green-800',
      statusIcon: <CheckCircle className="text-green-600" size={16} />,
      paymentMethod: 'آنلاین',
      deliveryAddress: 'تهران، خیابان ولیعصر',
      deliveryTime: '۴۵ دقیقه',
      rating: 5,
      review: 'عالی بود، ممنون!'
    },
    // ... بقیه سفارشات
  ];

  const formatPrice = (price: number) => {
    return price.toLocaleString('fa-IR') + ' تومان';
  };

  const getFilteredOrders = () => {
    return orders.filter(order => {
      const matchesSearch = 
        order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.items.some(item => item.name.includes(searchTerm));
      
      const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  };

  const getOrderStats = () => {
    const total = orders.length;
    const delivered = orders.filter(o => o.status === 'delivered').length;
    const preparing = orders.filter(o => o.status === 'preparing').length;
    const canceled = orders.filter(o => o.status === 'canceled').length;
    
    return { total, delivered, preparing, canceled };
  };

  const stats = getOrderStats();

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">تاریخچه سفارش‌ها</h2>
          <p className="text-gray-600 text-sm mt-1">مشاهده و پیگیری تمام سفارش‌های شما</p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="جستجوی سفارش..."
              className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-red-300"
            />
          </div>
          
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-300"
          >
            <option value="all">همه وضعیت‌ها</option>
            <option value="delivered">تحویل شده</option>
            <option value="preparing">در حال آماده‌سازی</option>
            <option value="on_the_way">در راه</option>
            <option value="canceled">لغو شده</option>
          </select>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-300"
          >
            <option value="newest">جدیدترین</option>
            <option value="oldest">قدیمی‌ترین</option>
            <option value="highest_price">بیشترین مبلغ</option>
            <option value="lowest_price">کمترین مبلغ</option>
          </select>
        </div>
      </div>

      {/* آمار سفارشات */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
              <div className="text-sm text-gray-600">کل سفارش‌ها</div>
            </div>
            <ShoppingBag className="text-blue-600" size={20} />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-green-50 to-green-100 border border-green-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-gray-900">{stats.delivered}</div>
              <div className="text-sm text-gray-600">تحویل شده</div>
            </div>
            <CheckCircle className="text-green-600" size={20} />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 border border-yellow-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-gray-900">{stats.preparing}</div>
              <div className="text-sm text-gray-600">در حال آماده‌سازی</div>
            </div>
            <Clock className="text-yellow-600" size={20} />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-red-50 to-red-100 border border-red-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-gray-900">{stats.canceled}</div>
              <div className="text-sm text-gray-600">لغو شده</div>
            </div>
            <XCircle className="text-red-600" size={20} />
          </div>
        </div>
      </div>

      {/* سفارشات موبایل */}
      <div className="lg:hidden space-y-4">
        {getFilteredOrders().map((order) => (
          <OrderCardMobile key={order.id} order={order} formatPrice={formatPrice} />
        ))}
      </div>

      {/* جدول سفارشات دسکتاپ */}
      <div className="hidden lg:block overflow-x-auto rounded-lg border border-gray-200">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="py-3 px-4 text-right text-sm font-medium text-gray-700">شماره سفارش</th>
              <th className="py-3 px-4 text-right text-sm font-medium text-gray-700">محصولات</th>
              <th className="py-3 px-4 text-right text-sm font-medium text-gray-700">مبلغ</th>
              <th className="py-3 px-4 text-right text-sm font-medium text-gray-700">وضعیت</th>
              <th className="py-3 px-4 text-right text-sm font-medium text-gray-700">تاریخ</th>
              <th className="py-3 px-4 text-right text-sm font-medium text-gray-700">عملیات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {getFilteredOrders().map((order) => (
              <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-4 px-4">
                  <div className="font-medium text-gray-900">{order.id}</div>
                  <div className="text-xs text-gray-500 mt-1">{order.paymentMethod}</div>
                </td>
                <td className="py-4 px-4">
                  <div className="text-gray-700 text-sm max-w-xs">
                    {order.items.slice(0, 2).map(item => item.name).join('، ')}
                    {order.items.length > 2 && (
                      <span className="text-gray-500"> +{order.items.length - 2} مورد دیگر</span>
                    )}
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    <DollarSign size={14} className="text-gray-400" />
                    <span className="font-medium text-gray-900">{formatPrice(order.total)}</span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm ${order.statusColor}`}>
                    {order.statusIcon}
                    {order.statusText}
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="text-gray-700">{order.date}</div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => console.log('مشاهده سفارش:', order.id)}
                      className="text-blue-600 hover:text-blue-700 text-sm font-medium px-3 py-1 hover:bg-blue-50 rounded-lg transition-colors flex items-center gap-1"
                    >
                      <Eye size={14} />
                      مشاهده
                    </button>
                    
                    {order.status === 'delivered' && (
                      <button 
                        onClick={() => console.log('تکرار سفارش:', order.id)}
                        className="text-green-600 hover:text-green-700 text-sm font-medium px-3 py-1 hover:bg-green-50 rounded-lg transition-colors flex items-center gap-1"
                      >
                        <Repeat size={14} />
                        تکرار
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// کامپوننت کارت سفارش موبایل
const OrderCardMobile = ({ order, formatPrice }: any) => (
  <div className="border border-gray-200 rounded-xl p-4 hover:border-gray-300 transition-colors">
    <div className="flex justify-between items-start mb-3">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className={`text-xs px-2 py-1 rounded-full ${order.statusColor}`}>
            {order.statusText}
          </span>
          <span className="text-xs text-gray-500">{order.id}</span>
        </div>
        <div className="text-sm text-gray-600 flex items-center gap-2">
          <Calendar size={12} />
          {order.date}
        </div>
      </div>
      <div className="text-right">
        <div className="font-bold text-gray-900">{formatPrice(order.total)}</div>
        <div className="text-xs text-gray-500 mt-1">{order.paymentMethod}</div>
      </div>
    </div>
    
    <div className="mb-3">
      <div className="text-sm text-gray-700 line-clamp-1">
        {order.items.slice(0, 2).map((item: any) => item.name).join('، ')}
        {order.items.length > 2 && (
          <span className="text-gray-500"> +{order.items.length - 2} مورد دیگر</span>
        )}
      </div>
    </div>
    
    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
      <div className="flex gap-2">
        <button 
          onClick={() => console.log('مشاهده سفارش:', order.id)}
          className="text-blue-600 hover:text-blue-700 text-sm font-medium px-3 py-1 hover:bg-blue-50 rounded-lg"
        >
          جزئیات
        </button>
        
        {order.status === 'delivered' && (
          <button 
            onClick={() => console.log('تکرار سفارش:', order.id)}
            className="text-green-600 hover:text-green-700 text-sm font-medium px-3 py-1 hover:bg-green-50 rounded-lg"
          >
            تکرار
          </button>
        )}
      </div>
      
      {order.rating && (
        <div className="flex items-center gap-1">
          <Star size={12} className="text-yellow-500 fill-yellow-500" />
          <span className="text-xs">{order.rating}</span>
        </div>
      )}
    </div>
  </div>
);

export default OrdersTab;