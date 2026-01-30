'use client';

import { useRouter } from 'next/navigation';
import { X, ShoppingCart, Plus, Minus, Trash2, ArrowLeft } from 'lucide-react';
import { Product } from '../types';

interface CartItem {
  product: Product;
  quantity: number;
}

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemoveItem: (productId: number) => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem
}) => {
  const router = useRouter();
  
  const totalPrice = cartItems.reduce((total, item) => {
    return total + (item.product.price * item.quantity);
  }, 0);

  const totalItems = cartItems.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  const deliveryFee = totalPrice > 200000 ? 0 : 15000;
  const discount = totalPrice > 150000 ? 20000 : 0;
  const finalTotal = totalPrice + deliveryFee - discount;

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    onClose();
    router.push('/checkout');
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div 
        className={`fixed top-0 left-0 h-full w-full md:w-96 bg-white shadow-2xl z-50 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-500 rounded-full flex items-center justify-center">
              <ShoppingCart className="text-white" size={20} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">سبد خرید</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="bg-red-600 text-white text-xs px-2 py-1 rounded-full">
                  {totalItems} کالا
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded"
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart Items - ارتفاع کمتر */}
        <div className="overflow-y-auto h-[calc(100vh-320px)]">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full p-8 text-center">
              <ShoppingCart size={48} className="text-gray-300 mb-4" />
              <p className="text-gray-600 mb-2">سبد خرید شما خالی است</p>
              <button
                onClick={onClose}
                className="px-4 py-2 bg-gray-900 text-white text-sm rounded hover:bg-gray-800"
              >
                مشاهده محصولات
              </button>
            </div>
          ) : (
            <div className="p-4 space-y-3">
              {cartItems.map((item) => (
                <div key={item.product.id} className="flex gap-3 p-3 border rounded-lg">
                  {/* Product Image */}
                  <div className={`w-16 h-16 ${item.product.imageColor} rounded-lg flex-shrink-0`}></div>

                  {/* Product Info */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium text-gray-900 text-sm line-clamp-1">
                        {item.product.name}
                      </h3>
                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-gray-400 hover:text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="w-8 h-8 flex items-center justify-center border rounded disabled:opacity-40"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center border rounded"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <div className="text-left">
                        <div className="font-bold text-gray-900">
                          {(item.product.price * item.quantity).toLocaleString()} تومان
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="absolute bottom-0 left-0 right-0 border-t bg-white">
            {/* Price Summary */}
            <div className="p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">جمع اقلام:</span>
                <span>{totalPrice.toLocaleString()} تومان</span>
              </div>
              
              {deliveryFee > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">ارسال:</span>
                  <span>{deliveryFee.toLocaleString()} تومان</span>
                </div>
              )}
              
              {discount > 0 && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>تخفیف:</span>
                  <span>-{discount.toLocaleString()}</span>
                </div>
              )}
              
              <div className="flex justify-between font-bold text-lg pt-2 border-t">
                <span>مبلغ نهایی:</span>
                <span>{finalTotal.toLocaleString()} تومان</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="p-4 space-y-3 border-t">
              <button
                onClick={handleCheckout}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2"
              >
                <ShoppingCart size={18} />
                <span>تکمیل خرید</span>
                <ArrowLeft size={16} />
              </button>

              <button
                onClick={onClose}
                className="w-full border text-gray-700 hover:bg-gray-50 font-medium py-2.5 rounded-lg text-sm"
              >
                ادامه خرید
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;