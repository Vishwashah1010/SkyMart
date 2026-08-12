import React from 'react';
import { Zap, Heart } from 'lucide-react';
import { TabType } from '../types';

interface FooterProps {
  onSetTab: (tab: TabType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSetTab }) => {
  return (
    <footer className="bg-[#0c0c0e] border-t border-neutral-800/80 pt-12 pb-8 px-4 lg:px-12 text-neutral-400">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        {/* Brand */}
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#c6f500] rounded-xl flex items-center justify-center text-black font-black">
              <Zap className="w-4 h-4 fill-black stroke-black" />
            </div>
            <span className="text-lg font-black text-white">
              Sky<span className="text-[#c6f500]">Mart</span>
            </span>
          </div>
          <p className="text-xs leading-relaxed text-neutral-400">
            Next generation online shopping for clothing, electronics, footwear, and lifestyle accessories.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Navigation</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button onClick={() => onSetTab('home')} className="hover:text-[#c6f500] transition cursor-pointer">
                Home
              </button>
            </li>
            <li>
              <button onClick={() => onSetTab('shop')} className="hover:text-[#c6f500] transition cursor-pointer">
                Shop Catalog
              </button>
            </li>
            <li>
              <button onClick={() => onSetTab('wishlist')} className="hover:text-[#c6f500] transition cursor-pointer">
                Wishlist
              </button>
            </li>
            <li>
              <button onClick={() => onSetTab('about')} className="hover:text-[#c6f500] transition cursor-pointer">
                About Us
              </button>
            </li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Categories</h4>
          <ul className="space-y-2 text-xs">
            <li className="hover:text-white transition">Clothing</li>
            <li className="hover:text-white transition">Electronics</li>
            <li className="hover:text-white transition">Footwear</li>
            <li className="hover:text-white transition">Accessories</li>
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Support</h4>
          <p className="text-xs text-neutral-400 mb-2">Have a question? We are available 24/7.</p>
          <p className="text-xs font-semibold text-white">support@skymart.com</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-neutral-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-4">
        <p>© {new Date().getFullYear()} SkyMart E-Commerce. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Designed with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> for SkyMart
        </p>
      </div>
    </footer>
  );
};
