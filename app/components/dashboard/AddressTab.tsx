'use client';

import { useState } from 'react';
import { 
  MapPin, Home, Briefcase, Plus, Edit2, Trash2, 
  Check, X, Navigation, Phone, User
} from 'lucide-react';
import { toast } from 'react-hot-toast';

const AddressTab = () => {
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      title: 'خانه',
      address: 'تهران، خیابان ولیعصر، پلاک ۱۲۳، واحد ۵',
      city: 'تهران',
      postalCode: '1234567890',
      phone: '09123456789',
      recipient: 'علی محمدی',
      isDefault: true,
      lat: 35.715298,
      lng: 51.404343
    },
    {
      id: 2,
      title: 'محل کار',
      address: 'تهران، میدان ونک، برج نگین، طبقه ۸',
      city: 'تهران',
      postalCode: '9876543210',
      phone: '09351234567',
      recipient: 'شرکت رستوران',
      isDefault: false,
      lat: 35.744841,
      lng: 51.375321
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState<any>(null);
  const [formData, setFormData] = useState({
    title: '',
    address: '',
    city: '',
    postalCode: '',
    phone: '',
    recipient: '',
    lat: 35.715298,
    lng: 51.404343
  });

  const resetForm = () => {
    setFormData({
      title: '',
      address: '',
      city: '',
      postalCode: '',
      phone: '',
      recipient: '',
      lat: 35.715298,
      lng: 51.404343
    });
    setEditingAddress(null);
    setShowAddForm(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.address || !formData.city || !formData.phone) {
      toast.error('لطفا فیلدهای ضروری را پر کنید');
      return;
    }

    if (editingAddress) {
      // ویرایش آدرس
      const updated = addresses.map(addr =>
        addr.id === editingAddress.id ? { ...addr, ...formData } : addr
      );
      setAddresses(updated);
      toast.success('آدرس با موفقیت ویرایش شد!');
    } else {
      // افزودن آدرس جدید
      const newAddress = {
        id: addresses.length + 1,
        ...formData,
        isDefault: addresses.length === 0 // اگر اولین آدرس هست، پیش‌فرض باشه
      };
      setAddresses([...addresses, newAddress]);
      toast.success('آدرس جدید با موفقیت اضافه شد!');
    }
    
    resetForm();
  };

  const handleDelete = (id: number) => {
    if (confirm('آیا از حذف این آدرس مطمئن هستید؟')) {
      const updated = addresses.filter(addr => addr.id !== id);
      setAddresses(updated);
      toast.success('آدرس با موفقیت حذف شد!');
    }
  };

  const handleSetDefault = (id: number) => {
    const updated = addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === id
    }));
    setAddresses(updated);
    toast.success('آدرس پیش‌فرض تغییر کرد!');
  };

  const handleUseCurrentLocation = () => {
    if (navigator.geolocation) {
      toast.loading('در حال دریافت موقعیت...');
      navigator.geolocation.getCurrentPosition(
        (position) => {
          toast.dismiss();
          setFormData({
            ...formData,
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          
          // شبیه‌سازی تبدیل مختصات به آدرس
          setTimeout(() => {
            setFormData(prev => ({
              ...prev,
              address: 'تهران، موقعیت فعلی شما',
              city: 'تهران'
            }));
            toast.success('موقعیت شما شناسایی شد!');
          }, 1000);
        },
        () => {
          toast.dismiss();
          toast.error('دسترسی به موقعیت مکانی امکان‌پذیر نیست');
        }
      );
    } else {
      toast.error('مرورگر شما از موقعیت مکانی پشتیبانی نمی‌کند');
    }
  };

  const AddressForm = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b p-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900">
            {editingAddress ? 'ویرایش آدرس' : 'افزودن آدرس جدید'}
          </h3>
          <button onClick={resetForm} className="p-1 hover:bg-gray-100 rounded">
            <X size={20} className="text-gray-500" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                عنوان آدرس *
              </label>
              <select
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-300"
                required
              >
                <option value="">انتخاب کنید</option>
                <option value="خانه">خانه</option>
                <option value="محل کار">محل کار</option>
                <option value="دیگر">دیگر</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                شهر *
              </label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => setFormData({...formData, city: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-300"
                placeholder="مثال: تهران"
                required
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              آدرس کامل *
            </label>
            <textarea
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-300 resize-none"
              placeholder="خیابان، کوچه، پلاک، واحد"
              required
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                کد پستی
              </label>
              <input
                type="text"
                value={formData.postalCode}
                onChange={(e) => setFormData({...formData, postalCode: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-300"
                placeholder="۱۰ رقمی"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                شماره تماس *
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-300"
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                نام گیرنده
              </label>
              <input
                type="text"
                value={formData.recipient}
                onChange={(e) => setFormData({...formData, recipient: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-300"
                placeholder="نام شخص دریافت کننده"
              />
            </div>
          </div>
          
          <div className="pt-4 border-t">
            <button
              type="button"
              onClick={handleUseCurrentLocation}
              className="w-full py-2.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg text-sm font-medium flex items-center justify-center gap-2 mb-4"
            >
              <Navigation size={16} />
              استفاده از موقعیت فعلی من
            </button>
            
            <div className="flex gap-3">
              <button
                type="button"
                onClick={resetForm}
                className="flex-1 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium"
              >
                {editingAddress ? 'ذخیره تغییرات' : 'افزودن آدرس'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );

  const getAddressIcon = (title: string) => {
    switch (title) {
      case 'خانه': return <Home className="text-blue-600" size={20} />;
      case 'محل کار': return <Briefcase className="text-green-600" size={20} />;
      default: return <MapPin className="text-gray-600" size={20} />;
    }
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">آدرس‌های من</h2>
          <p className="text-gray-600 text-sm mt-1">مدیریت آدرس‌های ارسال سفارش</p>
        </div>
        
        <button
          onClick={() => setShowAddForm(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors"
        >
          <Plus size={16} />
          افزودن آدرس جدید
        </button>
      </div>

      {addresses.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <MapPin className="text-gray-400" size={24} />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">هنوز آدرسی اضافه نکرده‌اید</h3>
          <p className="text-gray-600 mb-6">برای دریافت سفارشات، ابتدا یک آدرس اضافه کنید</p>
          <button
            onClick={() => setShowAddForm(true)}
            className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors"
          >
            افزودن اولین آدرس
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {addresses.map((address) => (
            <div 
              key={address.id} 
              className={`border rounded-xl p-5 transition-all hover:shadow-md ${
                address.isDefault 
                  ? 'border-red-300 bg-gradient-to-r from-red-50 to-white' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    address.isDefault ? 'bg-red-100' : 'bg-gray-100'
                  }`}>
                    {getAddressIcon(address.title)}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{address.title}</h3>
                    {address.isDefault && (
                      <span className="text-xs text-red-600">آدرس پیش‌فرض</span>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  {address.isDefault ? (
                    <span className="px-3 py-1 bg-red-600 text-white text-xs rounded-full flex items-center gap-1">
                      <Check size={10} />
                      پیش‌فرض
                    </span>
                  ) : (
                    <button
                      onClick={() => handleSetDefault(address.id)}
                      className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs rounded-full transition-colors"
                    >
                      انتخاب به عنوان اصلی
                    </button>
                  )}
                </div>
              </div>
              
              <div className="space-y-3 mb-5">
                <div className="flex items-start gap-2">
                  <MapPin size={16} className="text-gray-400 mt-1" />
                  <p className="text-gray-700 leading-relaxed">{address.address}</p>
                </div>
                
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2">
                    <User size={14} className="text-gray-400" />
                    <span className="text-sm text-gray-600">{address.recipient}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Phone size={14} className="text-gray-400" />
                    <span className="text-sm text-gray-600">{address.phone}</span>
                  </div>
                  
                  {address.postalCode && (
                    <div className="text-sm text-gray-600">
                      کد پستی: {address.postalCode}
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex gap-3 pt-4 border-t border-gray-100">
                <button
                  onClick={() => {
                    setEditingAddress(address);
                    setFormData(address);
                    setShowAddForm(true);
                  }}
                  className={`text-sm font-medium px-4 py-2 rounded-lg transition-colors ${
                    address.isDefault 
                      ? 'text-red-600 hover:text-red-700 hover:bg-red-100' 
                      : 'text-gray-600 hover:text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Edit2 size={14} className="inline ml-1" />
                  ویرایش
                </button>
                
                {!address.isDefault && (
                  <button
                    onClick={() => handleDelete(address.id)}
                    className="text-sm text-red-600 hover:text-red-700 font-medium px-4 py-2 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 size={14} className="inline ml-1" />
                    حذف
                  </button>
                )}
                
                <button
                  onClick={() => {
                    // باز کردن نقشه
                    const url = `https://www.google.com/maps/search/?api=1&query=${address.lat},${address.lng}`;
                    window.open(url, '_blank');
                  }}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium px-4 py-2 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Navigation size={14} className="inline ml-1" />
                  مشاهده روی نقشه
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* نقشه نمایش آدرس‌ها */}
      {addresses.length > 0 && (
        <div className="mt-6 p-5 bg-white border border-gray-200 rounded-xl">
          <h3 className="font-bold text-gray-900 mb-4">موقعیت آدرس‌ها روی نقشه</h3>
          <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <Navigation className="text-gray-400 mx-auto mb-3" size={32} />
              <p className="text-gray-600">نمایش موقعیت آدرس‌ها روی نقشه</p>
              <button className="mt-3 px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-lg text-sm font-medium">
                مشاهده نقشه
              </button>
            </div>
          </div>
        </div>
      )}

      {showAddForm && <AddressForm />}
    </div>
  );
};

export default AddressTab;