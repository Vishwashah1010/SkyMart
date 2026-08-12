import React, { useState, useRef, useEffect } from 'react';
import { Search, X, SlidersHorizontal, PackageSearch, Star, ArrowRight } from 'lucide-react';
import { Category, FilterState, Product } from '../types';
import { ProductCard } from './ProductCard';

interface ShopViewProps {
  products: Product[];
  allProducts?: Product[];
  filterState: FilterState;
  setFilterState: React.Dispatch<React.SetStateAction<FilterState>>;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  addedItemIds: string[];
  wishlistIds?: string[];
  onToggleWishlist?: (productId: string, e: React.MouseEvent) => void;
}

const CATEGORIES: Category[] = ['All', 'Clothing', 'Electronics', 'Footwear', 'Accessories'];

export const ShopView: React.FC<ShopViewProps> = ({
  products,
  allProducts,
  filterState,
  setFilterState,
  onSelectProduct,
  onAddToCart,
  addedItemIds,
  wishlistIds = [],
  onToggleWishlist,
}) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Source list for search suggestions
  const catalog = allProducts && allProducts.length > 0 ? allProducts : products;

  // Filter search suggestions based on current search term
  const query = filterState.search.trim().toLowerCase();
  const searchSuggestions = query.length >= 1
    ? catalog.filter((p) =>
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      ).slice(0, 5)
    : [];

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Clear filters handler
  const handleClear = () => {
    setFilterState({
      search: '',
      category: 'All',
      sortBy: 'featured',
    });
    setShowSuggestions(false);
  };

  const isFiltered = filterState.search !== '' || filterState.category !== 'All';

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-12 py-8 sm:py-12">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-2 font-sans">
          All Products
        </h1>
        <p className="text-sm sm:text-base text-neutral-400 font-medium">
          {products.length} {products.length === 1 ? 'product' : 'products'} found{' '}
          <span className="text-[#c6f500] font-bold">
            {filterState.category === 'All' ? 'in All Categories' : `in ${filterState.category}`}
          </span>
        </p>
      </div>

      {/* Filter and Search Bar Container */}
      <div className="bg-[#121214] border border-neutral-800 rounded-2xl p-4 sm:p-5 space-y-4 mb-10 shadow-xl">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center">
          {/* Search Input with Real-Time Suggestions Dropdown */}
          <div className="relative flex-1" ref={searchContainerRef}>
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 z-10" />
            <input
              type="text"
              placeholder="Search products by name or category..."
              value={filterState.search}
              onFocus={() => setShowSuggestions(true)}
              onChange={(e) => {
                setFilterState((prev) => ({ ...prev, search: e.target.value }));
                setShowSuggestions(true);
              }}
              className="w-full bg-[#18181b] border border-neutral-800 text-neutral-200 placeholder-neutral-500 rounded-xl px-4 py-2.5 pl-10 text-sm focus:outline-none focus:border-neutral-600 transition"
            />
            {filterState.search && (
              <button
                onClick={() => {
                  setFilterState((prev) => ({ ...prev, search: '' }));
                  setShowSuggestions(false);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white z-10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {/* Real-time Search Suggestion Dropdown */}
            {showSuggestions && query.length >= 1 && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-[#161618] border border-neutral-800 rounded-2xl shadow-2xl z-50 overflow-hidden divide-y divide-neutral-800/80 animate-in fade-in slide-in-from-top-1 duration-150">
                <div className="p-2.5 bg-neutral-900/60 text-[11px] font-bold text-neutral-400 uppercase tracking-wider flex justify-between items-center">
                  <span>Search Suggestions ({searchSuggestions.length})</span>
                  <span className="text-[#c6f500]">Real-time match</span>
                </div>

                {searchSuggestions.length > 0 ? (
                  <div className="max-h-80 overflow-y-auto divide-y divide-neutral-800/50">
                    {searchSuggestions.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => {
                          onSelectProduct(item);
                          setShowSuggestions(false);
                        }}
                        className="p-3 hover:bg-neutral-800/60 transition cursor-pointer flex items-center justify-between gap-3 group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 bg-white rounded-xl p-1 flex-shrink-0 flex items-center justify-center overflow-hidden">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-white group-hover:text-[#c6f500] transition truncate">
                              {item.name}
                            </p>
                            <div className="flex items-center gap-2 text-xs text-neutral-400">
                              <span>{item.category}</span>
                              <span>•</span>
                              <div className="flex items-center text-amber-400">
                                <Star className="w-3 h-3 fill-amber-400" />
                                <span className="ml-0.5 text-[11px] font-semibold text-neutral-300">
                                  {item.rating}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className="text-sm font-extrabold text-[#c6f500]">
                            ${item.price.toFixed(2)}
                          </span>
                          <ArrowRight className="w-4 h-4 text-neutral-500 group-hover:text-white group-hover:translate-x-0.5 transition" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-6 text-center text-xs text-neutral-400">
                    No products found matching "{filterState.search}"
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Category Dropdown */}
          <div className="w-full md:w-48">
            <select
              value={filterState.category}
              onChange={(e) => setFilterState((prev) => ({ ...prev, category: e.target.value as Category }))}
              className="w-full bg-[#18181b] border border-neutral-800 text-neutral-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-neutral-600 cursor-pointer transition"
            >
              <option value="All">All Categories</option>
              <option value="Clothing">Clothing</option>
              <option value="Electronics">Electronics</option>
              <option value="Footwear">Footwear</option>
              <option value="Accessories">Accessories</option>
            </select>
          </div>

          {/* Sort Dropdown */}
          <div className="w-full md:w-48">
            <select
              value={filterState.sortBy}
              onChange={(e) => setFilterState((prev) => ({ ...prev, sortBy: e.target.value as any }))}
              className="w-full bg-[#18181b] border border-neutral-800 text-neutral-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-neutral-600 cursor-pointer transition"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          {/* Clear Button */}
          <button
            onClick={handleClear}
            className={`px-4 py-2.5 rounded-xl text-sm flex items-center justify-center gap-1.5 font-semibold transition cursor-pointer ${
              isFiltered
                ? 'bg-red-950/30 border border-red-900/50 text-red-400 hover:bg-red-900/40'
                : 'bg-neutral-900 border border-neutral-800 text-neutral-500 hover:text-neutral-300'
            }`}
          >
            <X className="w-4 h-4" /> Clear
          </button>
        </div>

        {/* Active Filters Pill Bar */}
        {isFiltered && (
          <div className="pt-3 border-t border-neutral-800/80 flex items-center gap-2 flex-wrap">
            <span className="text-xs text-neutral-500 font-medium">Active filters:</span>
            {filterState.category !== 'All' && (
              <button
                onClick={() => setFilterState((prev) => ({ ...prev, category: 'All' }))}
                className="bg-[#c6f500]/15 text-[#c6f500] border border-[#c6f500]/30 rounded-full px-3 py-1 text-xs font-semibold flex items-center gap-1.5 hover:bg-[#c6f500]/25 transition cursor-pointer"
              >
                {filterState.category.toLowerCase()} <X className="w-3 h-3" />
              </button>
            )}

            {filterState.search && (
              <button
                onClick={() => setFilterState((prev) => ({ ...prev, search: '' }))}
                className="bg-[#c6f500]/15 text-[#c6f500] border border-[#c6f500]/30 rounded-full px-3 py-1 text-xs font-semibold flex items-center gap-1.5 hover:bg-[#c6f500]/25 transition cursor-pointer"
              >
                search: "{filterState.search}" <X className="w-3 h-3" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Products Grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {products.map((product) => (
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
      ) : (
        <div className="bg-[#121214] border border-neutral-800 rounded-3xl p-12 text-center max-w-md mx-auto my-12 space-y-4">
          <div className="w-16 h-16 bg-neutral-900 text-[#c6f500] rounded-2xl flex items-center justify-center mx-auto">
            <PackageSearch className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-white">No products found</h3>
          <p className="text-sm text-neutral-400">
            We couldn't find any items matching your current search or filter criteria.
          </p>
          <button
            onClick={handleClear}
            className="bg-[#c6f500] text-black font-bold text-sm px-6 py-2.5 rounded-full hover:bg-[#b8e600] transition cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
};
