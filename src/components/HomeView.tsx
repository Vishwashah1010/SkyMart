import React from 'react';
import { ArrowRight, ShoppingBag, Sparkles, Shield, Zap, Truck, Headphones } from 'lucide-react';
import { Category, Product } from '../types';
import { ProductCard } from './ProductCard';

interface HomeViewProps {
  onGoToShop: (category?: Category) => void;
  featuredProducts: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  addedItemIds: string[];
  wishlistIds?: string[];
  onToggleWishlist?: (productId: string, e: React.MouseEvent) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onGoToShop,
  featuredProducts,
  onSelectProduct,
  onAddToCart,
  addedItemIds,
  wishlistIds = [],
  onToggleWishlist,
}) => {
  const categories: { name: Category; count: string; image: string }[] = [
    {
      name: 'Clothing',
      count: '120+ Products',
      image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop',
    },
    {
      name: 'Electronics',
      count: '85+ Products',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format&fit=crop',
    },
    {
      name: 'Footwear',
      count: '60+ Products',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop',
    },
    {
      name: 'Accessories',
      count: '95+ Products',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop',
    },
  ];

  return (
    <div className="space-y-16 lg:space-y-24 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#121214] border-b border-neutral-800/80 pt-12 pb-20 px-4 lg:px-12">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#c6f500]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-left z-10">
            <div className="inline-flex items-center gap-2 bg-[#c6f500]/15 border border-[#c6f500]/30 px-3.5 py-1.5 rounded-full text-xs font-bold text-[#c6f500]">
              <Sparkles className="w-4 h-4" /> Next-Gen E-Commerce Experience
            </div>

            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-none">
              Shop Premium <br />
              <span className="text-[#c6f500]">Quality Products</span>
            </h1>

            <p className="text-neutral-300 text-base sm:text-lg max-w-lg font-normal leading-relaxed">
              Explore curated fashion, latest electronics, high-grade footwear, and sleek accessories with superfast delivery and zero hassle.
            </p>

            <div className="flex items-center gap-4 pt-2">
              <button
                onClick={() => onGoToShop()}
                className="bg-[#c6f500] hover:bg-[#b8e600] text-black font-extrabold px-8 py-4 rounded-2xl flex items-center gap-2 text-base shadow-xl shadow-[#c6f500]/15 transition cursor-pointer active:scale-98"
              >
                Shop Catalog <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Hero Visual Card */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="bg-[#18181a] border border-neutral-800 rounded-3xl p-6 shadow-2xl max-w-md w-full relative">
              <div className="aspect-square bg-white rounded-2xl p-6 flex items-center justify-center overflow-hidden mb-4">
                <img
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop"
                  alt="Featured Hero Item"
                  className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs text-[#c6f500] font-bold block uppercase tracking-wider">
                    Featured Deal
                  </span>
                  <h3 className="text-lg font-extrabold text-white">Wireless Headphones</h3>
                </div>
                <span className="text-2xl font-black text-[#c6f500]">$99.99</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="max-w-7xl mx-auto px-4 lg:px-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Explore Categories
            </h2>
            <p className="text-sm text-neutral-400 mt-1">Browse our top selected departments</p>
          </div>
          <button
            onClick={() => onGoToShop('All')}
            className="text-xs sm:text-sm font-bold text-[#c6f500] hover:underline flex items-center gap-1 cursor-pointer"
          >
            View All <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <div
              key={cat.name}
              onClick={() => onGoToShop(cat.name)}
              className="bg-[#161618] border border-neutral-800 rounded-3xl p-4 hover:border-[#c6f500]/50 transition cursor-pointer group shadow-md"
            >
              <div className="aspect-square bg-white rounded-2xl overflow-hidden mb-3 p-3 flex items-center justify-center">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="text-base font-bold text-white group-hover:text-[#c6f500] transition">
                {cat.name}
              </h3>
              <p className="text-xs text-neutral-400 mt-0.5">{cat.count}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 lg:px-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Trending Products
            </h2>
            <p className="text-sm text-neutral-400 mt-1">Handpicked favorites loved by shoppers</p>
          </div>
          <button
            onClick={() => onGoToShop('All')}
            className="text-xs sm:text-sm font-bold text-[#c6f500] hover:underline flex items-center gap-1 cursor-pointer"
          >
            See More <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.slice(0, 4).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
              onAddToCart={onAddToCart}
              isAdded={addedItemIds.includes(product.id)}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      </section>

      {/* Trust Badges */}
      <section className="max-w-7xl mx-auto px-4 lg:px-12">
        <div className="bg-[#121214] border border-neutral-800 rounded-3xl p-8 sm:p-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#c6f500]/15 text-[#c6f500] rounded-2xl flex items-center justify-center flex-shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">Free Express Shipping</h4>
              <p className="text-xs text-neutral-400 mt-1">On all orders over $50 USD</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#c6f500]/15 text-[#c6f500] rounded-2xl flex items-center justify-center flex-shrink-0">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">Guaranteed Warranty</h4>
              <p className="text-xs text-neutral-400 mt-1">100% authentic original products</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#c6f500]/15 text-[#c6f500] rounded-2xl flex items-center justify-center flex-shrink-0">
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">24/7 Dedicated Support</h4>
              <p className="text-xs text-neutral-400 mt-1">Instant help via live chat or email</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
