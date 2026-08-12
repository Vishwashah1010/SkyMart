import React from 'react';
import { ShoppingBag, X, Trash2, ArrowRight, Minus, Plus } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Dark backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Drawer content */}
      <div className="relative w-full max-w-md bg-[#121214] border-l border-neutral-800 h-full p-6 flex flex-col z-10 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between pb-5 border-b border-neutral-800/80">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-neutral-900 border border-neutral-800 rounded-xl flex items-center justify-center text-[#c6f500]">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-extrabold text-white">Cart</h2>
            <span className="bg-[#c6f500]/15 text-[#c6f500] border border-[#c6f500]/30 text-xs font-bold px-2.5 py-0.5 rounded-full ml-1">
              {totalItems} {totalItems === 1 ? 'item' : 'items'}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-900 rounded-xl transition cursor-pointer"
            aria-label="Close Cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Item List */}
        <div className="flex-1 overflow-y-auto py-4 space-y-3 pr-1 my-2">
          {cartItems.length > 0 ? (
            cartItems.map((item) => (
              <div
                key={item.product.id}
                className="bg-[#18181a] border border-neutral-800/80 rounded-2xl p-4 flex items-center gap-3 shadow-md"
              >
                {/* Thumbnail */}
                <div className="w-16 h-16 bg-white rounded-xl p-1 flex-shrink-0 flex items-center justify-center overflow-hidden">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-white truncate mb-1">
                    {item.product.name}
                  </h4>
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-black text-[#c6f500]">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                    <span className="text-[11px] text-neutral-400">
                      ${item.product.price.toFixed(2)} each
                    </span>
                  </div>

                  {/* Quantity selector */}
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center bg-[#121214] border border-neutral-800 rounded-lg p-0.5">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, -1)}
                        className="w-6 h-6 flex items-center justify-center text-neutral-300 hover:text-white cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold text-white px-2.5">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, 1)}
                        className="w-6 h-6 flex items-center justify-center text-neutral-300 hover:text-white cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Delete button */}
                <button
                  onClick={() => onRemoveItem(item.product.id)}
                  className="p-2 text-neutral-500 hover:text-red-400 hover:bg-neutral-900 rounded-lg transition cursor-pointer self-center"
                  title="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-neutral-500 space-y-3">
              <ShoppingBag className="w-12 h-12 text-neutral-700" />
              <p className="text-sm font-semibold text-neutral-400">Your cart is currently empty</p>
              <p className="text-xs text-neutral-500">Explore products in our shop and add them here!</p>
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="pt-4 border-t border-neutral-800/80 space-y-4">
            <div className="flex items-center justify-between text-neutral-300">
              <span className="text-sm font-medium">Total</span>
              <span className="text-2xl font-black text-white tracking-tight">
                ${totalPrice.toFixed(2)}
              </span>
            </div>

            <button
              onClick={onProceedToCheckout}
              className="w-full bg-[#c6f500] hover:bg-[#b8e600] text-black font-extrabold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 text-base transition shadow-lg shadow-[#c6f500]/10 cursor-pointer active:scale-98"
            >
              Checkout <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={onClearCart}
              className="w-full text-center text-xs text-neutral-500 hover:text-red-400 transition cursor-pointer block py-1"
            >
              Clear cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
