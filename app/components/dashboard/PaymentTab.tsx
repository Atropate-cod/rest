'use client';

import { useState } from 'react';
import { 
  CreditCard, Plus, Edit2, Trash2, Check, Lock, 
  Calendar, DollarSign, Receipt, Eye, EyeOff,
  ShoppingBag, RefreshCw, X
} from 'lucide-react';
import { toast } from 'react-hot-toast';

const PaymentTab = () => {
  const [cards, setCards] = useState([
    {
      id: 1,
      bank: 'ملت',
      number: '۶۲۱۹ ۸۶۱۰ ۱۲۳۴ ۵۶۷۸',
      holder: 'علی محمدی',
      expiry: '۰۸/۱۴۰۵',
      type: 'credit',
      isDefault: true,
      cvv: '123'
    },
    {
      id: 2,
      bank: 'صادرات',
      number: '۶۰۳۷ ۹۹۷۱ ۸۷۶۵ ۴۳۲۱',
      holder: 'علی محمدی',
      expiry: '۱۲/۱۴۰۴',
      type: 'debit',
      isDefault: false,
      cvv: '456'
    }
  ]);

  const [transactions, setTransactions] = useState([
    {
      id: 'TRX-001',
      date: '۱۴۰۲/۱۲/۱۵ - ۱۸:۳۰',
      amount: 185000,
      type: 'payment',
      status: 'success',
      description: 'پرداخت سفارش ORD-001',
      orderId: 'ORD-001'
    },
    {
      id: 'TRX-002',
      date: '۱۴۰۲/۱۲/۱۴ - ۱۷:۴۵',
      amount: 98000,
      type: 'payment',
      status: 'success',
      description: 'پرداخت سفارش ORD-002',
      orderId: 'ORD-002'
    },
    {
      id: 'TRX-003',
      date: '۱۴۰۲/۱۲/۱۰ - ۱۶:۲۰',
      amount: 65000,
      type: 'refund',
      status: 'pending',
      description: 'عودت سفارش لغو شده',
      orderId: 'ORD-003'
    }
  ]);

  const [showAddCard, setShowAddCard] = useState(false);
  const [showCvv, setShowCvv] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    bank: '',
    number: '',
    holder: '',
    expiry: '',
    cvv: '',
    type: 'credit'
  });

  const formatPrice = (price: number) => {
    return price.toLocaleString('fa-IR') + ' تومان';
  };

  const getBankLogo = (bank: string) => {
    const logos: Record<string, string> = {
      'ملت': 'bg-gradient-to-r from-green-600 to-green-500',
      'صادرات': 'bg-gradient-to-r from-blue-600 to-blue-500',
      'پارسیان': 'bg-gradient-to-r from-red-600 to-red-500',
      'تجارت': 'bg-gradient-to-r from-purple-600 to-purple-500',
      'سامان': 'bg-gradient-to-r from-orange-600 to-orange-500',
      'ملی': 'bg-gradient-to-r from-indigo-600 to-indigo-500'
    };
    return logos[bank] || 'bg-gradient-to-r from-gray-600 to-gray-500';
  };

  const handleAddCard = (e: React.FormEvent) => {
    e.preventDefault();
    
    // اعتبارسنجی شماره کارت (ساده)
    if (!formData.number || formData.number.replace(/\s/g, '').length !== 16) {
      toast.error('شماره کارت باید ۱۶ رقمی باشد');
      return;
    }

    if (!formData.expiry || formData.expiry.length !== 5) {
      toast.error('تاریخ انقضا باید به فرمت MM/YY باشد');
      return;
    }

    if (!formData.cvv || formData.cvv.length !== 3) {
      toast.error('CVV باید ۳ رقمی باشد');
      return;
    }

    const newCard = {
      id: cards.length + 1,
      ...formData,
      number: formData.number.replace(/\d{4}(?=.)/g, '$& '), // فرمت کردن شماره
      isDefault: cards.length === 0
    };

    setCards([...cards, newCard]);
    setShowAddCard(false);
    setFormData({ bank: '', number: '', holder: '', expiry: '', cvv: '', type: 'credit' });
    toast.success('کارت بانکی با موفقیت اضافه شد!');
  };

  const handleDeleteCard = (id: number) => {
    if (confirm('آیا از حذف این کارت مطمئن هستید؟')) {
      const cardToDelete = cards.find(c => c.id === id);
      if (cardToDelete?.isDefault && cards.length > 1) {
        toast.error('نمی‌توانید کارت پیش‌فرض را حذف کنید. ابتدا کارت دیگری را به عنوان پیش‌فرض انتخاب کنید.');
        return;
      }
      
      const updated = cards.filter(card => card.id !== id);
      setCards(updated);
      toast.success('کارت با موفقیت حذف شد!');
    }
  };

  const handleSetDefault = (id: number) => {
    const updated = cards.map(card => ({
      ...card,
      isDefault: card.id === id
    }));
    setCards(updated);
    toast.success('کارت پیش‌فرض تغییر کرد!');
  };

  const handleRefund = (transactionId: string) => {
    if (confirm('آیا می‌خواهید درخواست عودت دهید؟')) {
      // شبیه‌سازی درخواست عودت
      toast.success('درخواست عودت ثبت شد و در حال بررسی است');
    }
  };

  const AddCardModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-md">
        <div className="border-b p-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900">افزودن کارت بانکی جدید</h3>
          <button onClick={() => setShowAddCard(false)} className="p-1 hover:bg-gray-100 rounded">
            <X size={20} className="text-gray-500" />
          </button>
        </div>
        
        <form onSubmit={handleAddCard} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              نام بانک
            </label>
            <select
              value={formData.bank}
              onChange={(e) => setFormData({...formData, bank: e.target.value})}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-300"
              required
            >
              <option value="">انتخاب بانک</option>
              <option value="ملت">ملت</option>
              <option value="صادرات">صادرات</option>
              <option value="پارسیان">پارسیان</option>
              <option value="تجارت">تجارت</option>
              <option value="سامان">سامان</option>
              <option value="ملی">ملی</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              شماره کارت (۱۶ رقمی)
            </label>
            <input
              type="text"
              value={formData.number}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '');
                if (value.length <= 16) {
                  setFormData({...formData, number: value});
                }
              }}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-300"
              placeholder="۱۲۳۴ ۵۶۷۸ ۹۰۱۲ ۳۴۵۶"
              required
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                تاریخ انقضا
              </label>
              <input
                type="text"
                value={formData.expiry}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, '');
                  if (value.length <= 4) {
                    const formatted = value.length > 2 
                      ? value.slice(0, 2) + '/' + value.slice(2, 4)
                      : value;
                    setFormData({...formData, expiry: formatted});
                  }
                }}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-300"
                placeholder="MM/YY"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                کد CVV
              </label>
              <div className="relative">
                <input
                  type={showCvv ? "text" : "password"}
                  value={formData.cvv}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '');
                    if (value.length <= 3) {
                      setFormData({...formData, cvv: value});
                    }
                  }}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-red-300"
                  placeholder="۱۲۳"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowCvv(showCvv ? null : 0)}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                >
                  {showCvv ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              نام دارنده کارت
            </label>
            <input
              type="text"
              value={formData.holder}
              onChange={(e) => setFormData({...formData, holder: e.target.value})}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-300"
              placeholder="نام و نام خانوادگی"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              نوع کارت
            </label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="credit"
                  checked={formData.type === 'credit'}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                  className="text-red-600 focus:ring-red-500"
                />
                <span className="text-sm text-gray-700">اعتباری</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="debit"
                  checked={formData.type === 'debit'}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                  className="text-red-600 focus:ring-red-500"
                />
                <span className="text-sm text-gray-700">دبیت</span>
              </label>
            </div>
          </div>
          
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={() => setShowAddCard(false)}
              className="flex-1 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              انصراف
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium"
            >
              افزودن کارت
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">روش‌های پرداخت</h2>
          <p className="text-gray-600 text-sm mt-1">مدیریت کارت‌های بانکی و تراکنش‌ها</p>
        </div>
        
        <button
          onClick={() => setShowAddCard(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors"
        >
          <Plus size={16} />
          افزودن کارت جدید
        </button>
      </div>

      {/* کارت‌های بانکی */}
      <div className="mb-8">
        <h3 className="font-bold text-gray-900 mb-4">کارت‌های بانکی من</h3>
        
        {cards.length === 0 ? (
          <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-xl">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CreditCard className="text-gray-400" size={24} />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">هنوز کارتی اضافه نکرده‌اید</h3>
            <p className="text-gray-600 mb-6">برای پرداخت سریع‌تر، کارت بانکی خود را اضافه کنید</p>
            <button
              onClick={() => setShowAddCard(true)}
              className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors"
            >
              افزودن کارت بانکی
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {cards.map((card) => (
              <div key={card.id} className="border border-gray-200 rounded-xl overflow-hidden hover:border-gray-300 transition-colors">
                <div className={`${getBankLogo(card.bank)} p-5 text-white`}>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="text-lg font-bold">{card.bank}</div>
                      <div className="text-sm opacity-90">{card.type === 'credit' ? 'کارت اعتباری' : 'کارت دبیت'}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      {card.isDefault && (
                        <span className="px-3 py-1 bg-white/20 text-xs rounded-full flex items-center gap-1">
                          <Check size={10} />
                          پیش‌فرض
                        </span>
                      )}
                      <CreditCard size={24} />
                    </div>
                  </div>
                  
                  <div className="text-center mb-2">
                    <div className="text-xl font-mono tracking-wider">
                      {card.number}
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-xs opacity-80">دارنده کارت</div>
                      <div className="text-sm font-medium">{card.holder}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs opacity-80">انقضا</div>
                      <div className="text-sm font-medium">{card.expiry}</div>
                    </div>
                    <div className="relative">
                      <div className="text-xs opacity-80">CVV</div>
                      <div className="text-sm font-medium flex items-center gap-2">
                        {showCvv === card.id ? card.cvv : '•••'}
                        <button
                          onClick={() => setShowCvv(showCvv === card.id ? null : card.id)}
                          className="text-white/70 hover:text-white"
                        >
                          {showCvv === card.id ? <EyeOff size={14} /> : <Eye size={14} />}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 bg-white">
                  <div className="flex gap-3">
                    {!card.isDefault && (
                      <button
                        onClick={() => handleSetDefault(card.id)}
                        className="flex-1 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors"
                      >
                        <Check size={14} className="inline ml-1" />
                        پیش‌فرض کردن
                      </button>
                    )}
                    
                    <button
                      onClick={() => {
                        // ویرایش کارت
                        toast('امکان ویرایش کارت در نسخه بعدی اضافه خواهد شد', {
                          icon: '🔧'
                        });
                      }}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                        card.isDefault 
                          ? 'bg-red-50 text-red-600 hover:bg-red-100' 
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <Edit2 size={14} className="inline ml-1" />
                      ویرایش
                    </button>
                    
                    <button
                      onClick={() => handleDeleteCard(card.id)}
                      className="flex-1 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-sm font-medium transition-colors"
                    >
                      <Trash2 size={14} className="inline ml-1" />
                      حذف
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* تاریخچه تراکنش‌ها */}
      <div className="p-5 bg-white border border-gray-200 rounded-xl">
        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Receipt size={18} />
          تاریخچه تراکنش‌ها
        </h3>
        
        {transactions.length === 0 ? (
          <div className="text-center py-8">
            <Receipt className="text-gray-300 mx-auto mb-3" size={32} />
            <p className="text-gray-600">هنوز تراکنشی ثبت نشده است</p>
          </div>
        ) : (
          <div className="space-y-3">
            {transactions.map((transaction) => (
              <div 
                key={transaction.id} 
                className="flex flex-col md:flex-row md:items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      transaction.type === 'payment' 
                        ? 'bg-green-100 text-green-600' 
                        : 'bg-yellow-100 text-yellow-600'
                    }`}>
                      {transaction.type === 'payment' ? (
                        <ShoppingBag size={18} />
                      ) : (
                        <RefreshCw size={18} />
                      )}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{transaction.description}</div>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <Calendar size={10} />
                          {transaction.date}
                        </span>
                        <span className="text-xs text-gray-500">{transaction.orderId}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 mt-3 md:mt-0">
                  <div className="text-right">
                    <div className={`font-bold ${
                      transaction.type === 'payment' ? 'text-gray-900' : 'text-yellow-600'
                    }`}>
                      {transaction.type === 'payment' ? '-' : '+'} {formatPrice(transaction.amount)}
                    </div>
                    <div className={`text-xs px-2 py-1 rounded-full inline-block mt-1 ${
                      transaction.status === 'success' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {transaction.status === 'success' ? 'موفق' : 'در حال بررسی'}
                    </div>
                  </div>
                  
                  {transaction.type === 'payment' && transaction.status === 'success' && (
                    <button
                      onClick={() => handleRefund(transaction.id)}
                      className="px-4 py-1.5 border border-gray-300 hover:border-gray-400 text-gray-700 rounded-lg text-sm transition-colors"
                    >
                      درخواست عودت
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* امنیت پرداخت */}
      <div className="mt-6 p-5 bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-xl">
        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Lock size={18} />
          امنیت پرداخت‌ها
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-white border border-gray-200 rounded-lg">
            <Lock className="text-green-600 mb-3" size={20} />
            <div className="font-medium text-gray-900 mb-2">پرداخت امن</div>
            <p className="text-sm text-gray-600">تمامی پرداخت‌ها با پروتکل SSL انجام می‌شوند</p>
          </div>
          
          <div className="p-4 bg-white border border-gray-200 rounded-lg">
            <CreditCard className="text-blue-600 mb-3" size={20} />
            <div className="font-medium text-gray-900 mb-2">ذخیره سازی ایمن</div>
            <p className="text-sm text-gray-600">اطلاعات کارت شما به صورت رمزنگاری شده ذخیره می‌شود</p>
          </div>
          
          <div className="p-4 bg-white border border-gray-200 rounded-lg">
            <Check className="text-red-600 mb-3" size={20} />
            <div className="font-medium text-gray-900 mb-2">تضمین بازگشت وجه</div>
            <p className="text-sm text-gray-600">در صورت بروز مشکل، وجه شما بازگردانده می‌شود</p>
          </div>
        </div>
      </div>

      {showAddCard && <AddCardModal />}
    </div>
  );
};

export default PaymentTab;