const HeroBanner = () => {
  return (
    <section className="relative overflow-hidden">
      {/* گرادینت بکگراند */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-red-500 to-red-600"></div>
      
      {/* الگوهای تزئینی */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-white"></div>
        <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full bg-white"></div>
        <div className="absolute top-1/2 left-1/4 w-20 h-20 rounded-full bg-white"></div>
      </div>
      
      <div className="container relative z-10 py-12 md:py-16 lg:py-20">
        <div className="text-center text-white max-w-3xl mx-auto">
          
          {/* عنوان اصلی */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
            سفارش می‌پذیریم
          </h1>
          
          {/* متن توضیحی */}
          <p className="text-lg md:text-xl mb-8 opacity-95 max-w-2xl mx-auto">
            از بهترین رستوران‌های شهر غذای خود را سفارش دهید
            و در سریع‌ترین زمان تحویل بگیرید
          </p>
          
          {/* دکمه اقدام */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-white text-red-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-base md:text-lg min-w-[200px]">
              شروع سفارش
            </button>
            <button className="bg-transparent border-2 border-white text-white hover:bg-white/10 font-semibold py-3 px-8 rounded-lg transition-all duration-300 text-base md:text-lg min-w-[200px]">
              مشاهده منو
            </button>
          </div>
          
          {/* آیکون‌های غذاها */}
          <div className="flex justify-center gap-6 mt-12 opacity-90">
            <div className="text-3xl">🍕</div>
            <div className="text-3xl">🍔</div>
            <div className="text-3xl">🍣</div>
            <div className="text-3xl">🥗</div>
            <div className="text-3xl">☕</div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;