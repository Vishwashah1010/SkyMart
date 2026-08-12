import React from 'react';
import { Zap, Award, Users, Globe, ShieldCheck } from 'lucide-react';

export const AboutView: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 lg:px-12 py-12 sm:py-16 space-y-12">
      {/* Title */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 bg-[#c6f500]/15 border border-[#c6f500]/30 px-3.5 py-1.5 rounded-full text-xs font-bold text-[#c6f500]">
          <Zap className="w-4 h-4 fill-current" /> About SkyMart
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
          Redefining Everyday Shopping
        </h1>
        <p className="text-neutral-400 text-base sm:text-lg max-w-2xl mx-auto">
          SkyMart brings you curated clothing, top-tier audio, smartwatch technology, and lifestyle gear at fair prices.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-[#121214] border border-neutral-800 p-6 rounded-3xl text-center space-y-1">
          <span className="text-3xl font-black text-[#c6f500] block">50K+</span>
          <span className="text-xs text-neutral-400 font-medium">Happy Customers</span>
        </div>
        <div className="bg-[#121214] border border-neutral-800 p-6 rounded-3xl text-center space-y-1">
          <span className="text-3xl font-black text-[#c6f500] block">4.9★</span>
          <span className="text-xs text-neutral-400 font-medium">Average Rating</span>
        </div>
        <div className="bg-[#121214] border border-neutral-800 p-6 rounded-3xl text-center space-y-1">
          <span className="text-3xl font-black text-[#c6f500] block">24/7</span>
          <span className="text-xs text-neutral-400 font-medium">Customer Support</span>
        </div>
        <div className="bg-[#121214] border border-neutral-800 p-6 rounded-3xl text-center space-y-1">
          <span className="text-3xl font-black text-[#c6f500] block">100%</span>
          <span className="text-xs text-neutral-400 font-medium">Authentic Guarantee</span>
        </div>
      </div>

      {/* Core Values */}
      <div className="bg-[#121214] border border-neutral-800 rounded-3xl p-8 sm:p-12 space-y-8">
        <h2 className="text-2xl font-black text-white">Why Shop With SkyMart?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-[#18181b] border border-neutral-800 text-[#c6f500] rounded-xl flex items-center justify-center flex-shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white mb-1">Premium Quality First</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Every t-shirt, sneaker, headphone, or accessory in our store undergoes strict quality evaluation before listing.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-10 h-10 bg-[#18181b] border border-neutral-800 text-[#c6f500] rounded-xl flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white mb-1">Buyer Protection</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Enjoy 30-day hassle-free returns and end-to-end encrypted payment processing on every order.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-10 h-10 bg-[#18181b] border border-neutral-800 text-[#c6f500] rounded-xl flex items-center justify-center flex-shrink-0">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white mb-1">Worldwide Shipping</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Fast and reliable global delivery with live tracking notifications straight to your phone or inbox.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-10 h-10 bg-[#18181b] border border-neutral-800 text-[#c6f500] rounded-xl flex items-center justify-center flex-shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white mb-1">Community First</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                We actively incorporate customer feedback into our weekly product restocks and line additions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
