import React, { useState, useEffect } from 'react';
import { X, User, Mail, Shield, Check, Package, Clock, MapPin, ChevronRight, ShoppingBag } from 'lucide-react';
import { UserProfile, Order } from '../types';
import { INITIAL_PRODUCTS } from '../data/products';

interface UserModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  onUpdateUser: (newUser: UserProfile) => void;
}

// Initial sample order if none exists in localStorage
const SAMPLE_ORDERS: Order[] = [
  {
    id: 'ORD-783921',
    date: 'Aug 8, 2026',
    items: [
      { product: INITIAL_PRODUCTS[3], quantity: 1 }, // Smart Watch
      { product: INITIAL_PRODUCTS[2], quantity: 1 }, // Headphones
    ],
    total: 399.98,
    shippingAddress: '123 Tech Park Ave, San Francisco 94107',
    status: 'Delivered',
  },
];

export const UserModal: React.FC<UserModalProps> = ({
  isOpen,
  onClose,
  user,
  onUpdateUser,
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'orders'>('profile');
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);

  // Load orders from localStorage
  useEffect(() => {
    if (isOpen) {
      try {
        const saved = localStorage.getItem('skymart_orders');
        if (saved) {
          const parsed = JSON.parse(saved);
          setOrders(parsed.length > 0 ? parsed : SAMPLE_ORDERS);
        } else {
          setOrders(SAMPLE_ORDERS);
        }
      } catch (e) {
        console.error('Failed to load orders from localStorage', e);
        setOrders(SAMPLE_ORDERS);
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const initials =
      name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2) || 'V';

    onUpdateUser({ name, email, initials });
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Box */}
      <div className="relative bg-[#121214] border border-neutral-800 rounded-3xl w-full max-w-lg p-6 sm:p-8 z-10 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-neutral-400 hover:text-white p-1 rounded-xl bg-neutral-900 border border-neutral-800 transition cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* User Badge */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-[#c6f500] text-black font-black text-lg rounded-2xl flex items-center justify-center shadow-md flex-shrink-0">
            {user.initials}
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-white">{user.name}</h2>
            <p className="text-xs text-neutral-400">SkyMart Customer Account</p>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="flex border-b border-neutral-800/80 gap-4">
          <button
            onClick={() => setActiveTab('profile')}
            className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition cursor-pointer ${
              activeTab === 'profile'
                ? 'border-[#c6f500] text-[#c6f500]'
                : 'border-transparent text-neutral-400 hover:text-white'
            }`}
          >
            <User className="w-4 h-4" /> Account Profile
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition cursor-pointer ${
              activeTab === 'orders'
                ? 'border-[#c6f500] text-[#c6f500]'
                : 'border-transparent text-neutral-400 hover:text-white'
            }`}
          >
            <Package className="w-4 h-4" /> Order History
            {orders.length > 0 && (
              <span className="bg-[#c6f500]/20 text-[#c6f500] text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {orders.length}
              </span>
            )}
          </button>
        </div>

        {/* Tab 1: Profile Settings */}
        {activeTab === 'profile' ? (
          <form onSubmit={handleSave} className="space-y-4 pt-2">
            <div>
              <label className="text-xs font-bold text-neutral-400 block mb-1.5">
                Display Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#18181a] border border-neutral-800 text-sm text-white rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-neutral-600"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-neutral-400 block mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#18181a] border border-neutral-800 text-sm text-white rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-neutral-600"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-[#c6f500] hover:bg-[#b8e600] text-black font-extrabold py-3 px-5 rounded-2xl flex items-center justify-center gap-2 text-sm transition shadow-md cursor-pointer"
              >
                {savedSuccess ? (
                  <>
                    <Check className="w-4 h-4 stroke-[3]" /> Saved
                  </>
                ) : (
                  'Save Account Changes'
                )}
              </button>
            </div>
          </form>
        ) : (
          /* Tab 2: Order History List */
          <div className="space-y-4 pt-1">
            {orders.length > 0 ? (
              <div className="space-y-4 max-h-96 overflow-y-auto pr-1">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-[#18181a] border border-neutral-800 rounded-2xl p-4 space-y-3"
                  >
                    {/* Order Header */}
                    <div className="flex items-center justify-between border-b border-neutral-800 pb-2.5">
                      <div>
                        <span className="text-xs font-bold text-[#c6f500] block">{order.id}</span>
                        <span className="text-[11px] text-neutral-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {order.date}
                        </span>
                      </div>
                      <span
                        className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                          order.status === 'Delivered'
                            ? 'bg-emerald-950/60 border-emerald-800 text-emerald-400'
                            : order.status === 'Shipped'
                            ? 'bg-blue-950/60 border-blue-800 text-blue-400'
                            : 'bg-amber-950/60 border-amber-800 text-amber-400'
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>

                    {/* Order Items */}
                    <div className="space-y-2">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between gap-3 text-xs">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-8 h-8 bg-white rounded-lg p-0.5 flex-shrink-0 flex items-center justify-center">
                              <img
                                src={item.product.image}
                                alt={item.product.name}
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <span className="text-neutral-200 font-medium truncate">
                              {item.product.name}{' '}
                              <span className="text-neutral-500 font-bold">x{item.quantity}</span>
                            </span>
                          </div>
                          <span className="font-bold text-white flex-shrink-0">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Order Address & Total */}
                    <div className="border-t border-neutral-800 pt-2.5 flex items-center justify-between text-xs">
                      <span className="text-neutral-400 flex items-center gap-1 text-[11px] truncate max-w-[200px]">
                        <MapPin className="w-3 h-3 text-neutral-500 flex-shrink-0" />{' '}
                        {order.shippingAddress}
                      </span>
                      <span className="font-black text-white text-sm">
                        Total: <span className="text-[#c6f500]">${order.total.toFixed(2)}</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 space-y-3">
                <div className="w-12 h-12 bg-neutral-900 text-neutral-500 rounded-2xl flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <p className="text-sm text-neutral-400 font-medium">No past orders found.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
