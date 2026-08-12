import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, Tag, ArrowRight, CreditCard, Lock } from 'lucide-react';
import { CartItem, Order } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onOrderSuccess: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  onOrderSuccess,
}) => {
  const [discountCode, setDiscountCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [discountError, setDiscountError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    fullName: 'Vishwa Shah',
    email: 'vishwashah851@gmail.com',
    address: '123 Tech Park Ave',
    city: 'San Francisco',
    zip: '94107',
  });

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shipping = subtotal > 50 ? 0 : 5.99;
  const discountAmount = subtotal * appliedDiscount;
  const grandTotal = Math.max(0, subtotal - discountAmount + shipping);

  const handleApplyCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (discountCode.trim().toUpperCase() === 'SKY10') {
      setAppliedDiscount(0.1); // 10% off
      setDiscountError('');
    } else {
      setDiscountError('Invalid code. Try "SKY10"');
    }
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();

    // Construct order record
    const newOrder: Order = {
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      items: [...cartItems],
      total: grandTotal,
      shippingAddress: `${formData.address}, ${formData.city} ${formData.zip}`,
      status: 'Processing',
    };

    // Save to localStorage
    try {
      const existingStr = localStorage.getItem('skymart_orders');
      const existingOrders: Order[] = existingStr ? JSON.parse(existingStr) : [];
      localStorage.setItem('skymart_orders', JSON.stringify([newOrder, ...existingOrders]));
    } catch (e) {
      console.error('Failed to save order to localStorage', e);
    }

    setIsSubmitted(true);
    setTimeout(() => {
      onOrderSuccess();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative bg-[#121214] border border-neutral-800 rounded-3xl w-full max-w-2xl p-6 sm:p-8 z-10 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-neutral-400 hover:text-white p-1 rounded-xl bg-neutral-900 border border-neutral-800 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 bg-[#c6f500]/20 text-[#c6f500] rounded-full flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-black text-white">Order Confirmed!</h2>
            <p className="text-neutral-300 text-sm max-w-md mx-auto">
              Thank you for shopping at SkyMart, <span className="text-[#c6f500] font-bold">{formData.fullName}</span>. Your order confirmation has been dispatched to {formData.email}.
            </p>
            <p className="text-xs text-neutral-500 pt-2">Redirecting back to shop...</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <div className="inline-flex items-center gap-1.5 bg-[#c6f500]/15 text-[#c6f500] text-xs font-bold px-3 py-1 rounded-full mb-2">
                <ShieldCheck className="w-3.5 h-3.5" /> Secure 256-bit Encrypted Checkout
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white">Complete Your Order</h2>
            </div>

            {/* Order Summary Box */}
            <div className="bg-[#18181a] border border-neutral-800 p-4 rounded-2xl space-y-3">
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider block">
                Order Items ({cartItems.length})
              </span>
              <div className="max-h-36 overflow-y-auto space-y-2 pr-1">
                {cartItems.map((item) => (
                  <div key={item.product.id} className="flex justify-between items-center text-xs text-neutral-300">
                    <span className="truncate max-w-[220px]">
                      {item.product.name} <span className="text-neutral-500">x{item.quantity}</span>
                    </span>
                    <span className="font-bold text-white">${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              {/* Promo Code Input */}
              <form onSubmit={handleApplyCode} className="pt-2 flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
                  <input
                    type="text"
                    placeholder="Promo code (e.g. SKY10)"
                    value={discountCode}
                    onChange={(e) => setDiscountCode(e.target.value)}
                    className="w-full bg-[#121214] border border-neutral-800 text-xs text-white placeholder-neutral-500 rounded-xl pl-9 pr-3 py-2 focus:outline-none focus:border-neutral-600 uppercase"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-xs px-4 py-2 rounded-xl transition cursor-pointer"
                >
                  Apply
                </button>
              </form>
              {appliedDiscount > 0 && (
                <p className="text-xs text-[#c6f500] font-bold">10% Discount applied! (SKY10)</p>
              )}
              {discountError && <p className="text-xs text-red-400">{discountError}</p>}

              {/* Totals Breakdown */}
              <div className="border-t border-neutral-800 pt-3 space-y-1.5 text-xs text-neutral-400">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-white">${subtotal.toFixed(2)}</span>
                </div>
                {appliedDiscount > 0 && (
                  <div className="flex justify-between text-[#c6f500]">
                    <span>Discount (10%)</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? <span className="text-[#c6f500] font-bold">FREE</span> : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-base font-black text-white pt-2 border-t border-neutral-800">
                  <span>Grand Total</span>
                  <span className="text-[#c6f500]">${grandTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Shipping Form */}
            <form onSubmit={handleSubmitOrder} className="space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Shipping Details</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-neutral-400 mb-1 block">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-[#18181a] border border-neutral-800 text-sm text-white rounded-xl px-3.5 py-2 focus:outline-none focus:border-neutral-600"
                  />
                </div>
                <div>
                  <label className="text-xs text-neutral-400 mb-1 block">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#18181a] border border-neutral-800 text-sm text-white rounded-xl px-3.5 py-2 focus:outline-none focus:border-neutral-600"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs text-neutral-400 mb-1 block">Street Address</label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full bg-[#18181a] border border-neutral-800 text-sm text-white rounded-xl px-3.5 py-2 focus:outline-none focus:border-neutral-600"
                  />
                </div>
              </div>

              {/* Place Order Button */}
              <button
                type="submit"
                className="w-full bg-[#c6f500] hover:bg-[#b8e600] text-black font-extrabold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 text-base shadow-xl shadow-[#c6f500]/10 transition cursor-pointer active:scale-98 mt-4"
              >
                <Lock className="w-4 h-4" /> Place Order (${grandTotal.toFixed(2)})
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
