import React from 'react';
import { Zap, ShoppingBag, LogOut, Heart } from 'lucide-react';
import { UserProfile, TabType } from '../types';

interface HeaderProps {
  currentTab: TabType;
  setCurrentTab: (tab: TabType) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  user: UserProfile;
  onToggleUserModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  setCurrentTab,
  cartCount,
  wishlistCount,
  onOpenCart,
  user,
  onToggleUserModal,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#0c0c0e]/90 backdrop-blur-md border-b border-neutral-800/80 px-4 lg:px-12 py-3.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => setCurrentTab('home')}
          className="flex items-center gap-2.5 group cursor-pointer focus:outline-none"
        >
          <div className="w-9 h-9 bg-[#c6f500] rounded-xl flex items-center justify-center text-black font-black shadow-md shadow-[#c6f500]/20 group-hover:scale-105 transition-transform">
            <Zap className="w-5 h-5 fill-black stroke-black" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-white group-hover:text-neutral-200 transition">
            Sky<span className="text-[#c6f500]">Mart</span>
          </span>
        </button>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 sm:gap-4">
          {(['home', 'shop', 'wishlist', 'about'] as const).map((tab) => {
            const isActive = currentTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setCurrentTab(tab)}
                className={`capitalize text-sm font-semibold px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'text-[#c6f500] bg-neutral-900/60 border border-neutral-800'
                    : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900/30'
                }`}
              >
                {tab === 'home' && 'Home'}
                {tab === 'shop' && 'Shop'}
                {tab === 'wishlist' && (
                  <>
                    <Heart className={`w-3.5 h-3.5 ${isActive ? 'fill-[#c6f500]' : ''}`} />
                    Wishlist
                    {wishlistCount > 0 && (
                      <span className="bg-red-500/20 text-red-400 text-[10px] font-bold px-1.5 py-0.2 rounded-full border border-red-500/30">
                        {wishlistCount}
                      </span>
                    )}
                  </>
                )}
                {tab === 'about' && 'About'}
              </button>
            );
          })}
        </nav>

        {/* Right Section: User & Cart */}
        <div className="flex items-center gap-3">
          {/* User Profile Badge */}
          <button
            onClick={onToggleUserModal}
            className="flex items-center gap-2 bg-[#18181b] border border-neutral-800 hover:border-neutral-700 px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium text-neutral-200 transition cursor-pointer"
            title="Click to view user settings"
          >
            <div className="w-6 h-6 rounded-full bg-[#c6f500] text-black font-bold flex items-center justify-center text-xs flex-shrink-0">
              {user.initials}
            </div>
            <span className="hidden sm:inline font-medium text-neutral-200">{user.name}</span>
          </button>

          {/* Cart Drawer Trigger */}
          <button
            onClick={onOpenCart}
            className="relative bg-[#18181b] border border-neutral-800 hover:border-neutral-700 p-2.5 rounded-xl text-neutral-200 transition cursor-pointer flex items-center justify-center"
            aria-label="Shopping Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#c6f500] text-black text-[11px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-md">
                {cartCount}
              </span>
            )}
          </button>

          {/* Auth Button */}
          <button
            onClick={onToggleUserModal}
            className="bg-[#18181b] border border-neutral-800 hover:border-neutral-700 p-2.5 rounded-xl text-neutral-300 hover:text-white transition cursor-pointer hidden xs:flex items-center justify-center"
            title="Account Menu"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
