'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  BarChart3, Package, Users, DollarSign, ShoppingBag, TrendingUp,
  AlertCircle, CheckCircle, Clock, XCircle, MoreVertical, Search,
  Filter, Download, Eye, Edit, Trash2, Home, Settings, LogOut,
  ChevronDown, Calendar, Star, Truck, CreditCard, Bell, Plus,
  UserPlus, PackagePlus, RefreshCw, MessageSquare, Phone, Mail,
  MapPin, Percent, Tag, Layers, BarChart, PieChart, TrendingDown,
  X, Save, Send, User, Mail as MailIcon, Smartphone, Check, XCircle as XIcon
} from 'lucide-react';

// انواع TypeScript
type Customer = {
  id: number;
  customerId: string;
  name: string;
  email: string;
  phone: string;
  joinDate: string;
  orders: number;
  totalSpent: string;
  lastOrder: string;
  status: string;
};

type Order = {
  id: number;
  orderId: string;
  customer: string;
  customerId: string;
  amount: number;
  status: string;
  phone: string;
  date: string;
  time: string;
  items: number;
  payment: string;
  delivery: string;
};

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  sales: number;
  revenue: string;
  status: string;
  rating: number;
};

const AdminDashboard = () => {
  // Stateهای اصلی
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrders, setSelectedOrders] = useState<number[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<number[]>([]);
  const [selectedCustomers, setSelectedCustomers] = useState<number[]>([]);

  // Stateهای مودال‌ها
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [showAddCustomerModal, setShowAddCustomerModal] = useState(false);
  const [selectedMessageCustomer, setSelectedMessageCustomer] = useState<Customer | null>(null);
  const [messageText, setMessageText] = useState('');
  
  // Stateهای منوها
  const [showMoreMenu, setShowMoreMenu] = useState<number | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('newest');
  const [orderFilter, setOrderFilter] = useState<string>('all');
  const [productFilter, setProductFilter] = useState<string>('all');

  // Refs برای مدیریت کلیک خارج از منو
  const menuRef = useRef<HTMLDivElement>(null);

  // داده‌های نمونه
  const stats = [
    { 
      id: 1, 
      title: 'درآمد امروز', 
      value: '۲,۵۴۰,۰۰۰', 
      change: '+۱۲%', 
      icon: DollarSign, 
      color: 'text-green-600', 
      bgColor: 'bg-green-100',
      trend: 'up'
    },
    { 
      id: 2, 
      title: 'سفارشات جدید', 
      value: '۴۸', 
      change: '+۸%', 
      icon: ShoppingBag, 
      color: 'text-blue-600', 
      bgColor: 'bg-blue-100',
      trend: 'up'
    },
    { 
      id: 3, 
      title: 'کاربران جدید', 
      value: '۲۳', 
      change: '+۱۵%', 
      icon: Users, 
      color: 'text-purple-600', 
      bgColor: 'bg-purple-100',
      trend: 'up'
    },
    { 
      id: 4, 
      title: 'محصولات', 
      value: '۱۸۶', 
      change: '+۵%', 
      icon: Package, 
      color: 'text-orange-600', 
      bgColor: 'bg-orange-100',
      trend: 'up'
    },
  ];

  const [orders, setOrders] = useState<Order[]>([
    { id: 1001, orderId: 'ORD-1001', customer: 'علی محمدی', customerId: 'CUS-001', amount: 185000, status: 'تحویل شده', phone: '09123456789', date: '۱۴۰۲/۱۲/۱۵', time: '۱۸:۳۰', items: 3, payment: 'آنلاین', delivery: 'پیک' },
    { id: 1002, orderId: 'ORD-1002', customer: 'مریم احمدی', customerId: 'CUS-002', amount: 98000, status: 'در حال آماده‌سازی', phone: '09123456789', date: '۱۴۰۲/۱۲/۱۵', time: '۱۷:۴۵', items: 2, payment: 'نقدی', delivery: 'پیک' },
    { id: 1003, orderId: 'ORD-1003', customer: 'رضا کریمی', customerId: 'CUS-003', amount: 245000, status: 'در راه', phone: '09123456789', date: '۱۴۰۲/۱۲/۱۵', time: '۱۶:۲۰', items: 5, payment: 'آنلاین', delivery: 'پیک' },
    { id: 1004, orderId: 'ORD-1004', customer: 'سارا نظری', customerId: 'CUS-004', amount: 65000, status: 'لغو شده', phone: '09123456789', date: '۱۴۰۲/۱۲/۱۴', time: '۲۱:۱۵', items: 1, payment: 'نقدی', delivery: 'پیک' },
    { id: 1005, orderId: 'ORD-1005', customer: 'محمد حسینی', customerId: 'CUS-005', amount: 320000, status: 'تحویل شده', phone: '09123456789', date: '۱۴۰۲/۱۲/۱۴', time: '۱۴:۰۵', items: 4, payment: 'آنلاین', delivery: 'پیک' },
    { id: 1006, orderId: 'ORD-1006', customer: 'فاطمه محمودی', customerId: 'CUS-006', amount: 189000, status: 'در راه', phone: '09123456789', date: '۱۴۰۲/۱۲/۱۴', time: '۱۳:۳۰', items: 3, payment: 'نقدی', delivery: 'پیک' },
    { id: 1007, orderId: 'ORD-1007', customer: 'امیر رضایی', customerId: 'CUS-007', amount: 75000, status: 'در حال آماده‌سازی', phone: '09123456789', date: '۱۴۰۲/۱۲/۱۴', time: '۱۲:۱۵', items: 2, payment: 'آنلاین', delivery: 'پیک' },
    { id: 1008, orderId: 'ORD-1008', customer: 'نازنین جعفری', customerId: 'CUS-008', amount: 420000, status: 'تحویل شده', phone: '09123456789', date: '۱۴۰۲/۱۲/۱۳', time: '۱۹:۴۵', items: 6, payment: 'آنلاین', delivery: 'پیک' },
  ]);

  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: 'پیتزا مخلوط ویژه', category: 'پیتزا', price: 125000, stock: 42, sales: 142, revenue: '۱۷,۷۵۰,۰۰۰', status: 'فعال', rating: 4.8 },
    { id: 2, name: 'برگر ویژه', category: 'فست فود', price: 98000, stock: 28, sales: 98, revenue: '۹,۶۰۴,۰۰۰', status: 'فعال', rating: 4.5 },
    { id: 3, name: 'سالاد سزار', category: 'سالاد', price: 65000, stock: 15, sales: 76, revenue: '۴,۹۴۰,۰۰۰', status: 'فعال', rating: 4.7 },
    { id: 4, name: 'ساندویچ مرغ', category: 'ساندویچ', price: 65000, stock: 36, sales: 65, revenue: '۴,۲۲۵,۰۰۰', status: 'فعال', rating: 4.3 },
    { id: 5, name: 'نوشابه خانواده', category: 'نوشیدنی', price: 35000, stock: 120, sales: 210, revenue: '۷,۳۵۰,۰۰۰', status: 'فعال', rating: 4.9 },
    { id: 6, name: 'پیتزا قارچ', category: 'پیتزا', price: 115000, stock: 18, sales: 58, revenue: '۶,۶۷۰,۰۰۰', status: 'فعال', rating: 4.6 },
    { id: 7, name: 'سیب زمینی سرخ کرده', category: 'پیش غذا', price: 45000, stock: 65, sales: 89, revenue: '۴,۰۰۵,۰۰۰', status: 'فعال', rating: 4.4 },
    { id: 8, name: 'کوکا کولا قوطی', category: 'نوشیدنی', price: 20000, stock: 200, sales: 320, revenue: '۶,۴۰۰,۰۰۰', status: 'فعال', rating: 4.8 },
  ]);

  const [customers, setCustomers] = useState<Customer[]>([
    { id: 1, customerId: 'CUS-001', name: 'علی محمدی', email: 'ali@gmail.com', phone: '09123456789', joinDate: '۱۴۰۲/۰۵/۱۵', orders: 12, totalSpent: '۲,۴۵۰,۰۰۰', lastOrder: '۱۴۰۲/۱۲/۱۵', status: 'فعال' },
    { id: 2, customerId: 'CUS-002', name: 'مریم احمدی', email: 'maryam@gmail.com', phone: '09129876543', joinDate: '۱۴۰۲/۰۶/۲۰', orders: 8, totalSpent: '۱,۸۲۰,۰۰۰', lastOrder: '۱۴۰۲/۱۲/۱۵', status: 'فعال' },
    { id: 3, customerId: 'CUS-003', name: 'رضا کریمی', email: 'reza@gmail.com', phone: '09361234567', joinDate: '۱۴۰۲/۰۷/۱۰', orders: 5, totalSpent: '۱,۲۵۰,۰۰۰', lastOrder: '۱۴۰۲/۱۲/۱۵', status: 'فعال' },
    { id: 4, customerId: 'CUS-004', name: 'سارا نظری', email: 'sara@gmail.com', phone: '09107654321', joinDate: '۱۴۰۲/۰۸/۰۵', orders: 3, totalSpent: '۲۱۰,۰۰۰', lastOrder: '۱۴۰۲/۱۲/۱۴', status: 'فعال' },
    { id: 5, customerId: 'CUS-005', name: 'محمد حسینی', email: 'mohammad@gmail.com', phone: '09351234567', joinDate: '۱۴۰۲/۰۹/۱۲', orders: 15, totalSpent: '۳,۸۵۰,۰۰۰', lastOrder: '۱۴۰۲/۱۲/۱۴', status: 'فعال' },
    { id: 6, customerId: 'CUS-006', name: 'فاطمه محمودی', email: 'fatemeh@gmail.com', phone: '09198765432', joinDate: '۱۴۰۲/۱۰/۰۳', orders: 7, totalSpent: '۱,۵۶۰,۰۰۰', lastOrder: '۱۴۰۲/۱۲/۱۴', status: 'فعال' },
    { id: 7, customerId: 'CUS-007', name: 'امیر رضایی', email: 'amir@gmail.com', phone: '09378901234', joinDate: '۱۴۰۲/۱۱/۱۸', orders: 4, totalSpent: '۳۱۵,۰۰۰', lastOrder: '۱۴۰۲/۱۲/۱۴', status: 'فعال' },
    { id: 8, customerId: 'CUS-008', name: 'نازنین جعفری', email: 'nazanin@gmail.com', phone: '09151234567', joinDate: '۱۴۰۲/۱۲/۰۱', orders: 9, totalSpent: '۲,۹۸۰,۰۰۰', lastOrder: '۱۴۰۲/۱۲/۱۳', status: 'فعال' },
  ]);

  const categories = [
    { name: 'پیتزا', count: 24, revenue: '۲۵,۴۰۰,۰۰۰', color: 'bg-red-100 text-red-800' },
    { name: 'ساندویچ', count: 18, revenue: '۱۴,۲۰۰,۰۰۰', color: 'bg-blue-100 text-blue-800' },
    { name: 'نوشیدنی', count: 32, revenue: '۱۸,۹۰۰,۰۰۰', color: 'bg-green-100 text-green-800' },
    { name: 'سالاد', count: 12, revenue: '۷,۸۰۰,۰۰۰', color: 'bg-purple-100 text-purple-800' },
    { name: 'دسر', count: 15, revenue: '۹,۵۰۰,۰۰۰', color: 'bg-yellow-100 text-yellow-800' },
    { name: 'پیش غذا', count: 22, revenue: '۱۲,۳۰۰,۰۰۰', color: 'bg-indigo-100 text-indigo-800' },
  ];

  // فیلتر و جستجوی مشتریان
  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = 
      customer.name.includes(searchTerm) ||
      customer.email.includes(searchTerm) ||
      customer.phone.includes(searchTerm) ||
      customer.customerId.includes(searchTerm);
    
    const matchesStatus = filterStatus === 'all' || customer.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  // مرتب‌سازی مشتریان
  const sortedCustomers = [...filteredCustomers].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.joinDate).getTime() - new Date(a.joinDate).getTime();
      case 'most_orders':
        return b.orders - a.orders;
      case 'highest_spent':
        return parseInt(b.totalSpent.replace(/,/g, '')) - parseInt(a.totalSpent.replace(/,/g, ''));
      default:
        return 0;
    }
  });

  // فیلتر سفارشات
  const filteredOrders = orders.filter(order => {
    if (orderFilter === 'all') return true;
    return order.status === orderFilter;
  });

  // فیلتر محصولات
  const filteredProducts = products.filter(product => {
    if (productFilter === 'all') return true;
    return product.status === productFilter;
  });

  // توابع کمکی
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'تحویل شده':
      case 'فعال':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'در حال آماده‌سازی':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'در راه':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'لغو شده':
      case 'غیرفعال':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'تحویل شده':
      case 'فعال':
        return <CheckCircle size={14} className="text-green-600" />;
      case 'در حال آماده‌سازی':
        return <Clock size={14} className="text-yellow-600" />;
      case 'در راه':
        return <Truck size={14} className="text-blue-600" />;
      case 'لغو شده':
      case 'غیرفعال':
        return <XCircle size={14} className="text-red-600" />;
      default:
        return null;
    }
  };

  // کنترل‌کننده‌های مشتریان
  const handleEditCustomer = (customer: Customer) => {
    setEditingCustomer(customer);
  };

  const handleSaveCustomer = (customerData: any) => {
    if (editingCustomer) {
      // ویرایش مشتری موجود
      const updatedCustomers = customers.map(c => 
        c.id === editingCustomer.id 
          ? { ...c, ...customerData }
          : c
      );
      setCustomers(updatedCustomers);
      alert('مشتری با موفقیت ویرایش شد!');
    } else {
      // افزودن مشتری جدید
      const newCustomer: Customer = {
        id: customers.length + 1,
        customerId: `CUS-00${customers.length + 1}`,
        name: customerData.name,
        email: customerData.email,
        phone: customerData.phone,
        status: customerData.status,
        joinDate: '۱۴۰۲/۱۲/۱۶',
        orders: 0,
        totalSpent: '۰',
        lastOrder: '-'
      };
      setCustomers([...customers, newCustomer]);
      alert('مشتری جدید با موفقیت افزوده شد!');
    }
    setEditingCustomer(null);
    setShowAddCustomerModal(false);
  };

  const handleSendMessage = (message: string) => {
    if (selectedMessageCustomer) {
      console.log('ارسال پیام:', {
        to: selectedMessageCustomer.phone,
        customer: selectedMessageCustomer.name,
        message
      });
      alert(`پیام به ${selectedMessageCustomer.name} ارسال شد!`);
      setSelectedMessageCustomer(null);
      setMessageText('');
    }
  };

  const handleDeleteCustomer = (customerId: number) => {
    if (confirm('آیا از حذف این مشتری مطمئن هستید؟')) {
      const updatedCustomers = customers.filter(c => c.id !== customerId);
      setCustomers(updatedCustomers);
      setSelectedCustomers(selectedCustomers.filter(id => id !== customerId));
      alert('مشتری با موفقیت حذف شد!');
    }
  };

  const handleSelectAllCustomers = (checked: boolean) => {
    if (checked) {
      setSelectedCustomers(customers.map(customer => customer.id));
    } else {
      setSelectedCustomers([]);
    }
  };

  const handleSelectAllOrders = (checked: boolean) => {
    if (checked) {
      setSelectedOrders(orders.map(order => order.id));
    } else {
      setSelectedOrders([]);
    }
  };

  const handleSelectAllProducts = (checked: boolean) => {
    if (checked) {
      setSelectedProducts(products.map(product => product.id));
    } else {
      setSelectedProducts([]);
    }
  };

  // کنترل‌کننده‌های سفارشات
  const handleUpdateOrderStatus = (orderId: number, newStatus: string) => {
    const updatedOrders = orders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    );
    setOrders(updatedOrders);
    alert(`وضعیت سفارش به "${newStatus}" تغییر یافت!`);
  };

  const handleDeleteOrder = (orderId: number) => {
    if (confirm('آیا از حذف این سفارش مطمئن هستید؟')) {
      const updatedOrders = orders.filter(o => o.id !== orderId);
      setOrders(updatedOrders);
      setSelectedOrders(selectedOrders.filter(id => id !== orderId));
      alert('سفارش با موفقیت حذف شد!');
    }
  };

  // کنترل‌کننده‌های محصولات
  const handleDeleteProduct = (productId: number) => {
    if (confirm('آیا از حذف این محصول مطمئن هستید؟')) {
      const updatedProducts = products.filter(p => p.id !== productId);
      setProducts(updatedProducts);
      setSelectedProducts(selectedProducts.filter(id => id !== productId));
      alert('محصول با موفقیت حذف شد!');
    }
  };

  const handleUpdateProductStock = (productId: number, newStock: number) => {
    const updatedProducts = products.map(product =>
      product.id === productId ? { ...product, stock: newStock } : product
    );
    setProducts(updatedProducts);
    alert(`موجودی محصول به ${newStock} عدد به‌روزرسانی شد!`);
  };

  // مدیریت کلیک خارج از منو
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMoreMenu(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // کامپوننت مودال مشتری
  const CustomerModal = ({ customer, onClose, onSave }: {
    customer: Customer | null;
    onClose: () => void;
    onSave: (customerData: any) => void;
  }) => {
    const [formData, setFormData] = useState({
      name: customer?.name || '',
      email: customer?.email || '',
      phone: customer?.phone || '',
      status: customer?.status || 'فعال',
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onSave(formData);
    };

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl w-full max-w-md">
          <div className="border-b p-4 flex items-center justify-between">
            <h3 className="font-bold text-gray-900">
              {customer ? 'ویرایش مشتری' : 'افزودن مشتری جدید'}
            </h3>
            <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
              <XIcon size={20} className="text-gray-500" />
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                نام و نام خانوادگی
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-300 focus:border-red-400"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ایمیل
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-300 focus:border-red-400"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                شماره موبایل
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-300 focus:border-red-400"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                وضعیت
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-300 focus:border-red-400"
              >
                <option value="فعال">فعال</option>
                <option value="غیرفعال">غیرفعال</option>
                <option value="مسدود">مسدود</option>
              </select>
            </div>
            
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center justify-center gap-2"
              >
                <Save size={16} />
                {customer ? 'ذخیره تغییرات' : 'افزودن مشتری'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  // کامپوننت مودال پیام
  const MessageModal = ({ customer, onClose, onSend }: {
    customer: Customer;
    onClose: () => void;
    onSend: (message: string) => void;
  }) => {
    const [message, setMessage] = useState('');

    const handleSendSMS = () => {
      if (message.trim()) {
        onSend(message);
      } else {
        alert('لطفا متن پیام را وارد کنید!');
      }
    };

    const handleSendEmail = () => {
      if (message.trim()) {
        onSend(message);
      } else {
        alert('لطفا متن پیام را وارد کنید!');
      }
    };

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl w-full max-w-md">
          <div className="border-b p-4 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-gray-900">ارسال پیام به مشتری</h3>
              <p className="text-sm text-gray-600">{customer.name} - {customer.phone}</p>
            </div>
            <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
              <XIcon size={20} className="text-gray-500" />
            </button>
          </div>
          
          <div className="p-6">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                متن پیام
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-red-300 focus:border-red-400 resize-none"
                placeholder="متن پیام خود را وارد کنید..."
              />
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={handleSendSMS}
                className="flex-1 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
              >
                <MessageSquare size={16} />
                ارسال پیامک
              </button>
              
              <button
                onClick={handleSendEmail}
                className="flex-1 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-2"
              >
                <MailIcon size={16} />
                ارسال ایمیل
              </button>
            </div>
            
            <button
              onClick={onClose}
              className="w-full mt-3 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              انصراف
            </button>
          </div>
        </div>
      </div>
    );
  };

  // کامپوننت منوی عملیات
  const MoreMenu = ({ customerId, onClose, onEdit, onMessage, onDelete }: {
    customerId: number;
    onClose: () => void;
    onEdit: () => void;
    onMessage: () => void;
    onDelete: () => void;
  }) => {
    return (
      <div ref={menuRef} className="absolute left-4 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-[140px]">
        <button
          onClick={() => {
            onEdit();
            onClose();
          }}
          className="w-full text-right px-4 py-2.5 hover:bg-gray-50 flex items-center justify-between text-sm text-gray-700"
        >
          ویرایش
          <Edit size={14} className="text-gray-500" />
        </button>
        
        <button
          onClick={() => {
            onMessage();
            onClose();
          }}
          className="w-full text-right px-4 py-2.5 hover:bg-gray-50 flex items-center justify-between text-sm text-gray-700"
        >
          ارسال پیام
          <MessageSquare size={14} className="text-gray-500" />
        </button>
        
        <button
          onClick={() => {
            if (confirm('آیا از حذف این مشتری مطمئن هستید؟')) {
              onDelete();
            }
            onClose();
          }}
          className="w-full text-right px-4 py-2.5 hover:bg-red-50 flex items-center justify-between text-sm text-red-600"
        >
          حذف
          <Trash2 size={14} className="text-red-500" />
        </button>
      </div>
    );
  };

  // کامپوننت نمای کلی
  const renderOverview = () => (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat) => (
          <div key={stat.id} className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                <stat.icon className={stat.color} size={20} />
              </div>
              <div className={`text-sm font-medium px-2 py-1 rounded-full flex items-center gap-1 ${
                stat.trend === 'up' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {stat.trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {stat.change}
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-600 mt-1">{stat.title}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <div className="border-b border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag size={20} className="text-red-600" />
                  <h2 className="font-bold text-gray-900">سفارشات اخیر</h2>
                  <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
                    {orders.length} سفارش
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Link 
                    href="/admin/orders" 
                    className="text-sm text-red-600 hover:text-red-700 font-medium"
                  >
                    مشاهده همه
                  </Link>
                </div>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="py-3 px-4 text-right text-xs font-medium text-gray-700">شماره سفارش</th>
                    <th className="py-3 px-4 text-right text-xs font-medium text-gray-700">مشتری</th>
                    <th className="py-3 px-4 text-right text-xs font-medium text-gray-700">مبلغ</th>
                    <th className="py-3 px-4 text-right text-xs font-medium text-gray-700">وضعیت</th>
                    <th className="py-3 px-4 text-right text-xs font-medium text-gray-700">تاریخ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {orders.slice(0, 5).map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-medium text-gray-900 text-sm">{order.orderId}</div>
                        <div className="text-xs text-gray-500">{order.items} مورد</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-sm text-gray-900">{order.customer}</div>
                        <div className="text-xs text-gray-500">{order.customerId}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-medium text-gray-900">{order.amount.toLocaleString()} تومان</div>
                        <div className="text-xs text-gray-500">{order.payment}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs border ${getStatusColor(order.status)}`}>
                            {getStatusIcon(order.status)}
                            {order.status}
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-sm text-gray-600">
                          <div>{order.date}</div>
                          <div className="text-xs text-gray-500">{order.time}</div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl mt-6">
            <div className="border-b border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp size={20} className="text-red-600" />
                  <h2 className="font-bold text-gray-900">محصولات پرفروش</h2>
                </div>
                <select className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-300">
                  <option>این هفته</option>
                  <option>این ماه</option>
                  <option>امسال</option>
                </select>
              </div>
            </div>
            
            <div className="p-4">
              <div className="space-y-4">
                {products.slice(0, 5).map((product) => (
                  <div key={product.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-red-100 to-red-50 rounded-lg flex items-center justify-center">
                        <Package size={18} className="text-red-600" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{product.name}</div>
                        <div className="flex items-center gap-3 mt-1">
                          <div className="text-xs text-gray-600">{product.category}</div>
                          <div className="flex items-center gap-1">
                            <Star size={12} className="text-yellow-500 fill-yellow-500" />
                            <span className="text-xs">{product.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-left">
                      <div className="font-bold text-gray-900">{product.revenue} تومان</div>
                      <div className="text-xs text-gray-500">{product.sales} فروش</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl">
            <div className="border-b border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Layers size={20} className="text-red-600" />
                  <h3 className="font-bold text-gray-900">دسته‌بندی محصولات</h3>
                </div>
                <PieChart size={18} className="text-gray-500" />
              </div>
            </div>
            
            <div className="p-4 space-y-3">
              {categories.map((category, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${category.color.split(' ')[0]}`}></div>
                    <div>
                      <div className="font-medium text-gray-900 text-sm">{category.name}</div>
                      <div className="text-xs text-gray-500">{category.count} محصول</div>
                    </div>
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-gray-900 text-sm">{category.revenue}</div>
                    <div className="text-xs text-gray-500">درآمد</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl">
            <div className="border-b border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users size={20} className="text-red-600" />
                  <h3 className="font-bold text-gray-900">مشتریان فعال</h3>
                </div>
                <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full">
                  {customers.slice(0, 3).length} نفر
                </span>
              </div>
            </div>
            
            <div className="p-4 space-y-4">
              {customers.slice(0, 3).map((customer) => (
                <div key={customer.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center">
                      <Users size={16} className="text-gray-600" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900 text-sm">{customer.name}</div>
                      <div className="text-xs text-gray-500">{customer.orders} سفارش</div>
                    </div>
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-gray-900 text-sm">{customer.totalSpent}</div>
                    <div className="text-xs text-gray-500">هزینه کل</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl">
            <div className="border-b border-gray-200 p-4">
              <div className="flex items-center gap-2">
                <AlertCircle size={20} className="text-red-600" />
                <h3 className="font-bold text-gray-900">اعلان‌ها</h3>
              </div>
            </div>
            
            <div className="p-4 space-y-3">
              <div className="flex items-start gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <AlertCircle size={16} className="text-blue-600 mt-0.5" />
                <div>
                  <div className="font-medium text-gray-900 text-sm">۳ سفارش در انتظار تایید</div>
                  <div className="text-xs text-gray-600 mt-1">لطفا سفارشات جدید را بررسی کنید</div>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <AlertCircle size={16} className="text-yellow-600 mt-0.5" />
                <div>
                  <div className="font-medium text-gray-900 text-sm">موجودی ۲ محصول رو به اتمام</div>
                  <div className="text-xs text-gray-600 mt-1">لطفا موجودی را بررسی کنید</div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                <AlertCircle size={16} className="text-green-600 mt-0.5" />
                <div>
                  <div className="font-medium text-gray-900 text-sm">۵ بازخورد جدید</div>
                  <div className="text-xs text-gray-600 mt-1">لطفا نظرات را بررسی کنید</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  // کامپوننت سفارشات
  const renderOrders = () => (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      <div className="border-b border-gray-200 p-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShoppingBag size={24} className="text-red-600" />
            <div>
              <h2 className="text-xl font-bold text-gray-900">مدیریت سفارشات</h2>
              <p className="text-gray-600 text-sm">تعداد کل سفارشات: {orders.length}</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="جستجوی سفارش..."
                className="w-full sm:w-64 bg-gray-50 border border-gray-300 rounded-lg px-4 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-red-300"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex gap-2">
              <select
                value={orderFilter}
                onChange={(e) => setOrderFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-300"
              >
                <option value="all">همه وضعیت‌ها</option>
                <option value="تحویل شده">تحویل شده</option>
                <option value="در حال آماده‌سازی">در حال آماده‌سازی</option>
                <option value="در راه">در راه</option>
                <option value="لغو شده">لغو شده</option>
              </select>
              
              <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm flex items-center gap-2">
                <Download size={16} />
                خروجی
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="py-3 px-4">
                <input
                  type="checkbox"
                  checked={selectedOrders.length === orders.length}
                  onChange={(e) => handleSelectAllOrders(e.target.checked)}
                  className="rounded border-gray-300 text-red-600 focus:ring-red-500"
                />
              </th>
              <th className="py-3 px-4 text-right text-xs font-medium text-gray-700">شماره سفارش</th>
              <th className="py-3 px-4 text-right text-xs font-medium text-gray-700">مشتری</th>
              <th className="py-3 px-4 text-right text-xs font-medium text-gray-700">تعداد</th>
              <th className="py-3 px-4 text-right text-xs font-medium text-gray-700">مبلغ</th>
              <th className="py-3 px-4 text-right text-xs font-medium text-gray-700">پرداخت</th>
              <th className="py-3 px-4 text-right text-xs font-medium text-gray-700">وضعیت</th>
              <th className="py-3 px-4 text-right text-xs font-medium text-gray-700">تاریخ</th>
              <th className="py-3 px-4 text-right text-xs font-medium text-gray-700">عملیات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredOrders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-3 px-4">
                  <input
                    type="checkbox"
                    checked={selectedOrders.includes(order.id)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedOrders([...selectedOrders, order.id]);
                      } else {
                        setSelectedOrders(selectedOrders.filter(id => id !== order.id));
                      }
                    }}
                    className="rounded border-gray-300 text-red-600 focus:ring-red-500"
                  />
                </td>
                <td className="py-3 px-4">
                  <div className="font-medium text-gray-900">{order.orderId}</div>
                  <div className="text-xs text-gray-500 mt-1">{order.customerId}</div>
                </td>
                <td className="py-3 px-4">
                  <div className="text-sm text-gray-900">{order.customer}</div>
                  <div className="text-xs text-gray-500">{order.phone}</div>
                </td>
                <td className="py-3 px-4">
                  <div className="text-sm text-gray-900">{order.items} مورد</div>
                </td>
                <td className="py-3 px-4">
                  <div className="font-medium text-gray-900">{order.amount.toLocaleString()} تومان</div>
                </td>
                <td className="py-3 px-4">
                  <div className={`text-xs px-2 py-1 rounded-full ${
                    order.payment === 'آنلاین' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {order.payment}
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs border ${getStatusColor(order.status)}`}>
                      {getStatusIcon(order.status)}
                      {order.status}
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="text-sm text-gray-600">
                    <div>{order.date}</div>
                    <div className="text-xs text-gray-500">{order.time}</div>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1">
                    <button className="p-1.5 hover:bg-blue-50 rounded text-blue-600" title="مشاهده">
                      <Eye size={16} />
                    </button>
                    <button 
                      className="p-1.5 hover:bg-green-50 rounded text-green-600" 
                      title="ویرایش وضعیت"
                      onClick={() => {
                        const newStatus = prompt('وضعیت جدید را وارد کنید:', order.status);
                        if (newStatus) {
                          handleUpdateOrderStatus(order.id, newStatus);
                        }
                      }}
                    >
                      <Edit size={16} />
                    </button>
                    <button 
                      className="p-1.5 hover:bg-red-50 rounded text-red-600" 
                      title="حذف"
                      onClick={() => handleDeleteOrder(order.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="border-t border-gray-200 p-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="text-sm text-gray-600">
            نمایش ۱-{filteredOrders.length} از {orders.length} سفارش
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              قبلی
            </button>
            <button className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-sm">
              ۱
            </button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              ۲
            </button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              ۳
            </button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              بعدی
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // کامپوننت محصولات
  const renderProducts = () => (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      <div className="border-b border-gray-200 p-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Package size={24} className="text-red-600" />
            <div>
              <h2 className="text-xl font-bold text-gray-900">مدیریت محصولات</h2>
              <p className="text-gray-600 text-sm">تعداد کل محصولات: {products.length}</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm flex items-center gap-2">
              <PackagePlus size={16} />
              افزودن محصول
            </button>
            
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="جستجوی محصول..."
                  className="w-full sm:w-64 bg-gray-50 border border-gray-300 rounded-lg px-4 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-red-300"
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <select
                value={productFilter}
                onChange={(e) => setProductFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-300"
              >
                <option value="all">همه وضعیت‌ها</option>
                <option value="فعال">فعال</option>
                <option value="ناموجود">ناموجود</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredProducts.map((product) => (
          <div key={product.id} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
            <div className="bg-gradient-to-r from-gray-50 to-white p-4 border-b">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 ${getStatusColor(product.status).split(' ')[0]} rounded-lg flex items-center justify-center`}>
                    <Package size={14} className={product.status === 'فعال' ? 'text-green-600' : 'text-gray-600'} />
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(product.status)}`}>
                    {product.status}
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={selectedProducts.includes(product.id)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedProducts([...selectedProducts, product.id]);
                    } else {
                      setSelectedProducts(selectedProducts.filter(id => id !== product.id));
                    }
                  }}
                  className="rounded border-gray-300 text-red-600 focus:ring-red-500"
                />
              </div>
              
              <h3 className="font-bold text-gray-900 text-sm line-clamp-1">{product.name}</h3>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-gray-600">{product.category}</span>
                <div className="flex items-center gap-1">
                  <Star size={12} className="text-yellow-500 fill-yellow-500" />
                  <span className="text-xs font-medium">{product.rating}</span>
                </div>
              </div>
            </div>

            <div className="p-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">قیمت:</div>
                  <div className="font-bold text-gray-900">{product.price.toLocaleString()} تومان</div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">موجودی:</div>
                  <div className={`text-sm font-medium ${
                    product.stock < 20 ? 'text-red-600' : 'text-green-600'
                  }`}>
                    <button
                      onClick={() => {
                        const newStock = prompt('موجودی جدید را وارد کنید:', product.stock.toString());
                        if (newStock && !isNaN(parseInt(newStock))) {
                          handleUpdateProductStock(product.id, parseInt(newStock));
                        }
                      }}
                      className="hover:underline"
                    >
                      {product.stock} عدد
                    </button>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">فروش:</div>
                  <div className="font-medium text-gray-900">{product.sales} عدد</div>
                </div>
                
                <div className="pt-3 border-t">
                  <div className="text-xs text-gray-600 mb-1">درآمد کل:</div>
                  <div className="font-bold text-lg text-gray-900">{product.revenue} تومان</div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 p-3">
              <div className="flex items-center gap-2">
                <button className="flex-1 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg text-sm flex items-center justify-center gap-1">
                  <Eye size={14} />
                  مشاهده
                </button>
                <button className="flex-1 py-1.5 bg-green-50 hover:bg-green-100 text-green-600 rounded-lg text-sm flex items-center justify-center gap-1">
                  <Edit size={14} />
                  ویرایش
                </button>
                <button 
                  className="flex-1 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-sm flex items-center justify-center gap-1"
                  onClick={() => handleDeleteProduct(product.id)}
                >
                  <Trash2 size={14} />
                  حذف
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // کامپوننت مشتریان
  const renderCustomers = () => (
    <>
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="border-b border-gray-200 p-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Users size={24} className="text-red-600" />
              <div>
                <h2 className="text-xl font-bold text-gray-900">مدیریت مشتریان</h2>
                <p className="text-gray-600 text-sm">
                  نمایش {sortedCustomers.length} از {customers.length} مشتری
                </p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <button 
                onClick={() => setShowAddCustomerModal(true)}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm flex items-center gap-2"
              >
                <UserPlus size={16} />
                افزودن مشتری
              </button>
              
              <div className="flex flex-wrap gap-2">
                <div className="relative">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="جستجوی مشتری..."
                    className="w-full sm:w-64 bg-gray-50 border border-gray-300 rounded-lg px-4 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-red-300"
                  />
                </div>
                
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-300"
                >
                  <option value="all">همه وضعیت‌ها</option>
                  <option value="فعال">فعال</option>
                  <option value="غیرفعال">غیرفعال</option>
                  <option value="مسدود">مسدود</option>
                </select>
                
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-300"
                >
                  <option value="newest">جدیدترین</option>
                  <option value="most_orders">بیشترین سفارش</option>
                  <option value="highest_spent">بیشترین خرید</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="py-3 px-4">
                  <input
                    type="checkbox"
                    checked={selectedCustomers.length === sortedCustomers.length}
                    onChange={(e) => handleSelectAllCustomers(e.target.checked)}
                    className="rounded border-gray-300 text-red-600 focus:ring-red-500"
                  />
                </th>
                <th className="py-3 px-4 text-right text-xs font-medium text-gray-700">مشتری</th>
                <th className="py-3 px-4 text-right text-xs font-medium text-gray-700">اطلاعات تماس</th>
                <th className="py-3 px-4 text-right text-xs font-medium text-gray-700">تاریخ عضویت</th>
                <th className="py-3 px-4 text-right text-xs font-medium text-gray-700">سفارشات</th>
                <th className="py-3 px-4 text-right text-xs font-medium text-gray-700">هزینه کل</th>
                <th className="py-3 px-4 text-right text-xs font-medium text-gray-700">آخرین خرید</th>
                <th className="py-3 px-4 text-right text-xs font-medium text-gray-700">وضعیت</th>
                <th className="py-3 px-4 text-right text-xs font-medium text-gray-700">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {sortedCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-4">
                    <input
                      type="checkbox"
                      checked={selectedCustomers.includes(customer.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedCustomers([...selectedCustomers, customer.id]);
                        } else {
                          setSelectedCustomers(selectedCustomers.filter(id => id !== customer.id));
                        }
                      }}
                      className="rounded border-gray-300 text-red-600 focus:ring-red-500"
                    />
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center">
                        <Users size={16} className="text-gray-600" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{customer.name}</div>
                        <div className="text-xs text-gray-500">{customer.customerId}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <MailIcon size={12} className="text-gray-500" />
                        {customer.email}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Phone size={12} className="text-gray-500" />
                        {customer.phone}
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="text-sm text-gray-900">{customer.joinDate}</div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="text-center">
                      <div className="font-bold text-gray-900 text-lg">{customer.orders}</div>
                      <div className="text-xs text-gray-600">سفارش</div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-bold text-gray-900">{customer.totalSpent} تومان</div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="text-sm text-gray-900">{customer.lastOrder}</div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs border ${getStatusColor(customer.status)}`}>
                        {getStatusIcon(customer.status)}
                        {customer.status}
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 relative">
                    <div className="flex items-center gap-1">
                      <button 
                        onClick={() => setSelectedMessageCustomer(customer)}
                        className="p-1.5 hover:bg-blue-50 rounded text-blue-600" 
                        title="پیام"
                      >
                        <MessageSquare size={16} />
                      </button>
                      
                      <button 
                        onClick={() => handleEditCustomer(customer)}
                        className="p-1.5 hover:bg-green-50 rounded text-green-600" 
                        title="ویرایش"
                      >
                        <Edit size={16} />
                      </button>
                      
                      <button 
                        onClick={() => handleDeleteCustomer(customer.id)}
                        className="p-1.5 hover:bg-red-50 rounded text-red-600" 
                        title="حذف"
                      >
                        <Trash2 size={16} />
                      </button>
                      
                      <div className="relative">
                        <button 
                          onClick={() => setShowMoreMenu(showMoreMenu === customer.id ? null : customer.id)}
                          className="p-1.5 hover:bg-gray-50 rounded text-gray-600" 
                          title="بیشتر"
                        >
                          <MoreVertical size={16} />
                        </button>
                        
                        {showMoreMenu === customer.id && (
                          <MoreMenu
                            customerId={customer.id}
                            onClose={() => setShowMoreMenu(null)}
                            onEdit={() => handleEditCustomer(customer)}
                            onMessage={() => setSelectedMessageCustomer(customer)}
                            onDelete={() => handleDeleteCustomer(customer.id)}
                          />
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-200 p-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="text-sm text-gray-600">
              نمایش ۱-{sortedCustomers.length} از {customers.length} مشتری
            </div>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
                قبلی
              </button>
              <button className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-sm">
                ۱
              </button>
              <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
                ۲
              </button>
              <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
                ۳
              </button>
              <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
                بعدی
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* عملیات گروهی */}
      {selectedCustomers.length > 0 && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-white border border-gray-200 rounded-xl shadow-lg px-4 py-3 flex items-center gap-4 z-40">
          <span className="text-sm text-gray-700">
            {selectedCustomers.length} مورد انتخاب شده
          </span>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={() => {
                if (confirm(`آیا می‌خواهید ${selectedCustomers.length} مشتری را غیرفعال کنید؟`)) {
                  const updatedCustomers = customers.map(c =>
                    selectedCustomers.includes(c.id) ? { ...c, status: 'غیرفعال' } : c
                  );
                  setCustomers(updatedCustomers);
                  alert('مشتریان انتخاب شده غیرفعال شدند!');
                  setSelectedCustomers([]);
                }
              }}
              className="px-3 py-1.5 bg-yellow-100 text-yellow-800 rounded-lg text-sm hover:bg-yellow-200"
            >
              غیرفعال کردن
            </button>
            
            <button 
              onClick={() => {
                if (confirm(`آیا می‌خواهید ${selectedCustomers.length} مشتری را حذف کنید؟`)) {
                  const updatedCustomers = customers.filter(c => !selectedCustomers.includes(c.id));
                  setCustomers(updatedCustomers);
                  alert('مشتریان انتخاب شده حذف شدند!');
                  setSelectedCustomers([]);
                }
              }}
              className="px-3 py-1.5 bg-red-100 text-red-800 rounded-lg text-sm hover:bg-red-200"
            >
              حذف انتخاب‌ها
            </button>
            
            <button 
              onClick={() => setSelectedCustomers([])}
              className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
            >
              انصراف
            </button>
          </div>
        </div>
      )}
    </>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* هدر */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white sticky top-0 z-50">
        <div className="container max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-500 rounded-lg flex items-center justify-center">
                  <BarChart3 size={20} />
                </div>
                <div>
                  <h1 className="text-xl font-bold">پنل مدیریت رستوران</h1>
                  <p className="text-white/70 text-xs">خوش آمدید مدیر</p>
                </div>
              </div>
              
              <div className="hidden md:flex items-center gap-1">
                {['overview', 'orders', 'products', 'customers'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === tab 
                        ? 'bg-white/20 text-white' 
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {tab === 'overview' && 'نمای کلی'}
                    {tab === 'orders' && 'سفارشات'}
                    {tab === 'products' && 'محصولات'}
                    {tab === 'customers' && 'مشتریان'}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Link 
                href="/" 
                className="hidden md:flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-2 rounded-lg text-sm transition-colors"
              >
                <Home size={16} />
                بازگشت به سایت
              </Link>
              
              <button className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-3 py-2 rounded-lg text-sm transition-colors">
                <LogOut size={16} />
                <span className="hidden md:inline">خروج</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ناوبری موبایل */}
      <div className="md:hidden bg-white border-b px-4 py-3">
        <div className="flex flex-wrap gap-2">
          {['overview', 'orders', 'products', 'customers'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                activeTab === tab 
                  ? 'bg-red-600 text-white' 
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              {tab === 'overview' && 'نمای کلی'}
              {tab === 'orders' && 'سفارشات'}
              {tab === 'products' && 'محصولات'}
              {tab === 'customers' && 'مشتریان'}
            </button>
          ))}
        </div>
      </div>

      <div className="container max-w-7xl mx-auto px-4 py-6">
        {/* محتوای تب‌ها */}
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'orders' && renderOrders()}
        {activeTab === 'products' && renderProducts()}
        {activeTab === 'customers' && renderCustomers()}
      </div>

      {/* فوتر */}
      <div className="bg-gray-900 text-white mt-8">
        <div className="container max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-right">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <div className="w-8 h-8 bg-gradient-to-br from-red-600 to-red-500 rounded-lg flex items-center justify-center">
                  <ShoppingBag size={16} />
                </div>
                <span className="font-bold">پنل مدیریت رستوران</span>
              </div>
              <p className="text-gray-400 text-sm">
                © {new Date().getFullYear()} تمامی حقوق محفوظ است
              </p>
            </div>
            
            <div className="flex items-center gap-6">
              <Link href="/admin/settings" className="text-gray-400 hover:text-white text-sm">
                تنظیمات
              </Link>
              <Link href="/admin/reports" className="text-gray-400 hover:text-white text-sm">
                گزارشات
              </Link>
              <Link href="/admin/support" className="text-gray-400 hover:text-white text-sm">
                پشتیبانی
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* مودال‌ها */}
      {editingCustomer && (
        <CustomerModal
          customer={editingCustomer}
          onClose={() => setEditingCustomer(null)}
          onSave={handleSaveCustomer}
        />
      )}

      {showAddCustomerModal && (
        <CustomerModal
          customer={null}
          onClose={() => setShowAddCustomerModal(false)}
          onSave={handleSaveCustomer}
        />
      )}

      {selectedMessageCustomer && (
        <MessageModal
          customer={selectedMessageCustomer}
          onClose={() => setSelectedMessageCustomer(null)}
          onSend={handleSendMessage}
        />
      )}
    </div>
  );
};

export default AdminDashboard;