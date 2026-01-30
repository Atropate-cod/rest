'use client';

import { ShoppingCart, Star } from 'lucide-react';
import { Product } from '../types';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: number) => void;
  cartCount: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, cartCount }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="card h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* تصویر محصول */}
      <div className={`h-48 ${product.imageColor} relative overflow-hidden`}>
        {/* بجای gradient ساده، یک overlay اضافه می‌کنیم */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/5"></div>
        
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-xs font-semibold px-3 py-1 rounded-full z-10">
          {product.category}
        </div>
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm flex items-center text-sm px-3 py-1 rounded-full z-10">
          <Star size={14} className="text-yellow-500 fill-yellow-500 ml-1" />
          <span className="font-semibold">{product.rating}</span>
        </div>
        
        {/* افکت hover روی تصویر */}
        {isHovered && (
          <div className="absolute inset-0 bg-black/10 transition-opacity duration-300"></div>
        )}
      </div>

      {/* اطلاعات محصول */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-bold text-gray-900 line-clamp-1">{product.name}</h3>
          <span className="text-xl font-bold text-red-600 whitespace-nowrap">
            {product.price.toLocaleString()} تومان
          </span>
        </div>
        
        <p className="text-gray-600 text-sm mb-5 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <button
            onClick={() => onAddToCart(product.id)}
            className="bg-red-600 hover:bg-red-700 text-white font-medium py-2.5 px-4 rounded-lg transition-all duration-300 text-sm flex items-center shadow-md hover:shadow-lg active:scale-95"
          >
            <ShoppingCart size={16} className="ml-1.5" />
            افزودن به سبد
          </button>
          
          {cartCount > 0 && (
            <div className="flex items-center space-x-2 space-x-reverse">
              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                {cartCount} عدد
              </span>
              <button 
                onClick={() => onAddToCart(product.id)}
                className="text-xs text-red-600 hover:text-red-700"
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;