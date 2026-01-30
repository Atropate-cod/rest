'use client';

import { useState } from 'react';
import { 
  User, Mail, Phone, Calendar, Lock, Camera, 
  CheckCircle, XCircle, Eye, EyeOff, Edit2, Save, X
} from 'lucide-react';
import { toast } from 'react-hot-toast';

interface ProfileTabProps {
  userData: any;
  setUserData: (data: any) => void;
}

const ProfileTab = ({ userData, setUserData }: ProfileTabProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: userData.name,
    email: userData.email,
    phone: userData.phone,
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const handleSaveProfile = () => {
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      toast.error('لطفا تمام فیلدها را پر کنید');
      return;
    }

    // شبیه‌سازی API call
    setUserData({ ...userData, ...formData });
    toast.success('پروفایل با موفقیت به‌روزرسانی شد!');
    setIsEditing(false);
  };

  const handleChangePassword = () => {
    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      toast.error('لطفا تمام فیلدها را پر کنید');
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('رمز عبور جدید با تکرار آن مطابقت ندارد');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast.error('رمز عبور باید حداقل ۶ کاراکتر باشد');
      return;
    }

    // شبیه‌سازی API call
    console.log('Changing password:', passwordData);
    toast.success('رمز عبور با موفقیت تغییر یافت!');
    setIsChangingPassword(false);
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleAvatarUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('حجم عکس باید کمتر از ۵ مگابایت باشد');
        return;
      }

      setAvatarFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      
      // شبیه‌سازی آپلود
      toast.success('عکس پروفایل با موفقیت آپلود شد!');
    }
  };

  const handleVerifyEmail = () => {
    // شبیه‌سازی ارسال کد تایید
    toast.success('کد تایید به ایمیل شما ارسال شد');
  };

  const handleVerifyPhone = () => {
    // شبیه‌سازی ارسال کد تایید
    toast.success('کد تایید به شماره موبایل شما ارسال شد');
  };

  const userFields = [
    {
      id: 'name',
      label: 'نام و نام خانوادگی',
      value: formData.name,
      icon: User,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      editable: true,
      placeholder: 'نام و نام خانوادگی خود را وارد کنید'
    },
    {
      id: 'email',
      label: 'آدرس ایمیل',
      value: formData.email,
      icon: Mail,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
      editable: true,
      placeholder: 'ایمیل خود را وارد کنید',
      verified: userData.emailVerified,
      onVerify: handleVerifyEmail
    },
    {
      id: 'phone',
      label: 'شماره موبایل',
      value: formData.phone,
      icon: Phone,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      editable: true,
      placeholder: 'شماره موبایل خود را وارد کنید',
      verified: userData.phoneVerified,
      onVerify: handleVerifyPhone
    },
    {
      id: 'joinDate',
      label: 'تاریخ عضویت',
      value: userData.joinDate,
      icon: Calendar,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      editable: false
    }
  ];

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">اطلاعات حساب کاربری</h2>
          <p className="text-gray-600 text-sm mt-1">مدیریت اطلاعات شخصی و امنیتی</p>
        </div>
        
        <div className="flex gap-2">
          {isEditing ? (
            <>
              <button
                onClick={handleSaveProfile}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors"
              >
                <Save size={16} />
                ذخیره تغییرات
              </button>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setFormData({
                    name: userData.name,
                    email: userData.email,
                    phone: userData.phone,
                  });
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-300 hover:border-gray-400 text-gray-700 rounded-lg text-sm font-medium transition-colors"
              >
                <X size={16} />
                انصراف
              </button>
            </>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-gray-900 hover:bg-gray-800 text-white rounded-lg text-sm font-medium transition-colors"
            >
              <Edit2 size={16} />
              ویرایش اطلاعات
            </button>
          )}
        </div>
      </div>

      {/* آپلود آواتار */}
      <div className="mb-8 p-5 bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-xl">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gray-900 to-gray-700 flex items-center justify-center overflow-hidden">
              {avatarPreview ? (
                <img 
                  src={avatarPreview} 
                  alt="پروفایل" 
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="text-white" size={32} />
              )}
            </div>
            <label className="absolute bottom-0 right-0 w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center cursor-pointer hover:bg-red-700 transition-colors">
              <Camera size={14} />
              <input
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                className="hidden"
              />
            </label>
          </div>
          
          <div className="flex-1">
            <h3 className="font-bold text-gray-900 mb-2">عکس پروفایل</h3>
            <p className="text-gray-600 text-sm mb-3">
              برای شخصی‌سازی حساب کاربری، عکس پروفایل خود را آپلود کنید
            </p>
            <div className="flex flex-wrap gap-2">
              <label className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-lg text-sm font-medium cursor-pointer transition-colors">
                انتخاب عکس
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />
              </label>
              <button 
                onClick={() => {
                  setAvatarPreview(null);
                  toast.success('عکس پروفایل حذف شد!');
                }}
                className="px-4 py-2 border border-gray-300 hover:border-gray-400 text-gray-700 rounded-lg text-sm font-medium transition-colors"
              >
                حذف عکس
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* اطلاعات کاربر */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 mb-8">
        {userFields.map((field) => (
          <div key={field.id} className="border border-gray-200 rounded-xl p-5 hover:border-gray-300 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${field.bgColor}`}>
                <field.icon className={field.color} size={20} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-gray-900">{field.label}</h3>
                  {field.verified !== undefined && (
                    <span className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
                      field.verified 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {field.verified ? (
                        <>
                          <CheckCircle size={10} />
                          تایید شده
                        </>
                      ) : (
                        <>
                          <XCircle size={10} />
                          تایید نشده
                        </>
                      )}
                    </span>
                  )}
                </div>
                
                {isEditing && field.editable ? (
                  <input
                    type="text"
                    value={field.value}
                    onChange={(e) => setFormData({...formData, [field.id]: e.target.value})}
                    className="w-full mt-2 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-300"
                    placeholder={field.placeholder}
                  />
                ) : (
                  <p className="text-gray-800 text-lg font-semibold mt-1">{field.value}</p>
                )}
              </div>
            </div>
            
            {field.onVerify && !field.verified && (
              <button
                onClick={field.onVerify}
                className="w-full mt-3 py-2 bg-yellow-50 hover:bg-yellow-100 text-yellow-700 rounded-lg text-sm font-medium transition-colors"
              >
                تایید {field.label}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* تغییر رمز عبور */}
      <div className="p-5 bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
          <div>
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <Lock size={18} />
              تغییر رمز عبور
            </h3>
            <p className="text-gray-600 text-sm mt-1">
              برای حفظ امنیت حساب، دوره‌ای رمز عبور خود را تغییر دهید
            </p>
          </div>
          
          <button
            onClick={() => setIsChangingPassword(!isChangingPassword)}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors whitespace-nowrap"
          >
            {isChangingPassword ? 'انصراف' : 'تغییر رمز عبور'}
          </button>
        </div>
        
        {isChangingPassword && (
          <div className="mt-4 space-y-4 p-4 bg-white border border-gray-200 rounded-lg">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                رمز عبور فعلی
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={passwordData.currentPassword}
                  onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-red-300"
                  placeholder="رمز عبور فعلی خود را وارد کنید"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                رمز عبور جدید
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-red-300"
                  placeholder="رمز عبور جدید را وارد کنید"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                حداقل ۶ کاراکتر شامل حروف و اعداد
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                تکرار رمز عبور جدید
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={passwordData.confirmPassword}
                  onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-red-300"
                  placeholder="رمز عبور جدید را تکرار کنید"
                />
              </div>
            </div>
            
            <button
              onClick={handleChangePassword}
              className="w-full py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors mt-2"
            >
              تغییر رمز عبور
            </button>
          </div>
        )}
      </div>

      {/* تنظیمات امنیتی */}
      <div className="mt-6 p-5 bg-white border border-gray-200 rounded-xl">
        <h3 className="font-bold text-gray-900 mb-4">تنظیمات امنیتی</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
            <div>
              <div className="font-medium text-gray-900">احراز هویت دو مرحله‌ای</div>
              <div className="text-sm text-gray-600 mt-1">افزایش امنیت حساب با تایید دومرحله‌ای</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
            <div>
              <div className="font-medium text-gray-900">اعلان‌های امنیتی</div>
              <div className="text-sm text-gray-600 mt-1">دریافت اعلان برای ورود‌های جدید</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileTab;