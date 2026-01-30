const Footer = () => {
  const currentYear: number = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container">
        <div className="text-center">
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-orange-500 mb-2">رستوران آنلاین</h3>
            <p className="text-gray-300">سفارش آنلاین غذا با بهترین کیفیت و سریع‌ترین زمان</p>
          </div>
          
          <div className="border-t border-gray-700 pt-6">
            <p className="text-gray-400 text-sm">
              © {currentYear} تمامی حقوق برای رستوران آنلاین محفوظ است.
              <br className="sm:hidden" />
              این وب‌سایت یک پروژه نمونه برای نمایش قابلیت‌های Next.js می‌باشد.
            </p>
            <p className="text-gray-500 text-xs mt-4">
              طراحی و توسعه با ❤️ توسط تیم فنی رستوران آنلاین
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;