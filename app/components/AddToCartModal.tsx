'use client';

import { X, ShoppingCart, Check } from 'lucide-react';
import { Product } from '../types';

interface AddToCartModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
}

const AddToCartModal: React.FC<AddToCartModalProps> = ({
  isOpen,
  onClose,
  product
}) => {
  if (!isOpen || !product) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div 
          className="bg-white rounded-2xl shadow-2xl max-w-md w-full transform transition-all duration-300 scale-100 opacity-100"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <Check className="text-green-600" size={20} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">موفقیت آمیز!</h3>
                <p className="text-sm text-gray-500">محصول به سبد خرید اضافه شد</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X size={20} />
            </button>
          </div>
          
          {/* Product Info */}
          <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
              {/* Product Image */}
              <div className={`w-20 h-20 ${product.imageColor} rounded-xl flex-shrink-0`}></div>
              
              {/* Product Details */}
              <div className="flex-1">
                <h4 className="font-bold text-gray-900 mb-1">{product.name}</h4>
                <p className="text-sm text-gray-600 mb-2 line-clamp-1">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-red-600">
                    {product.price.toLocaleString()} تومان
                  </span>
                  <span className="text-sm text-gray-500">{product.category}</span>
                </div>
              </div>
            </div>
            
            {/* Rating */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <div 
                      key={i}
                      className={`w-4 h-4 rounded-sm mx-0.5 ${
                        i < Math.floor(product.rating)
                          ? 'bg-yellow-500'
                          : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-700">{product.rating}</span>
              </div>
              <div className="text-xs text-gray-500">
                امتیاز کاربران
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={onClose}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-3 rounded-lg transition-colors text-sm"
              >
                ادامه خرید
              </button>
              <button
                onClick={() => {
                  // می‌توانید اینجا به سبد خرید بروید
                  onClose();
                }}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-3 rounded-lg transition-colors text-sm flex items-center justify-center gap-2"
              >
                <ShoppingCart size={16} />
                مشاهده سبد خرید
              </button>
            </div>
          </div>
          
          {/* Footer */}
          <div className="border-t border-gray-100 p-4">
            <p className="text-center text-xs text-gray-500">
              این محصول به سبد خرید شما اضافه شد. می‌توانید ادامه دهید یا سبد خرید را مشاهده کنید.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddToCartModal;