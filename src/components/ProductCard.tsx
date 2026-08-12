import React from 'react';
import { Star, ShoppingCart, Check, Heart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  isAdded?: boolean;
  isWishlisted?: boolean;
  onToggleWishlist?: (productId: string, e: React.MouseEvent) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
  onAddToCart,
  isAdded = false,
  isWishlisted = false,
  onToggleWishlist,
}) => {
  return (
    <div
      onClick={() => onSelectProduct(product)}
      className="bg-[#161618] border border-neutral-800/90 rounded-3xl overflow-hidden hover:border-neutral-700 transition-all duration-300 flex flex-col group cursor-pointer shadow-lg hover:shadow-2xl hover:shadow-[#c6f500]/5 relative"
    >
      {/* Top Image Container */}
      <div className="relative w-full aspect-4/3 bg-white p-6 flex items-center justify-center overflow-hidden rounded-t-3xl">
        {/* Floating Category Tag */}
        <span className="absolute top-3 left-3 bg-[#3f3f46]/90 backdrop-blur-sm text-white text-[11px] font-semibold px-3 py-1 rounded-full z-10 shadow-sm">
          {product.category}
        </span>

        {/* Wishlist Heart Button */}
        {onToggleWishlist && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product.id, e);
            }}
            className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all z-10 cursor-pointer ${
              isWishlisted
                ? 'bg-red-500 text-white shadow-md shadow-red-500/20'
                : 'bg-black/40 text-neutral-300 hover:text-white hover:bg-black/60'
            }`}
            title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
          </button>
        )}

        {/* Product Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-1 justify-between bg-[#161618]">
        <div>
          {/* Category subtitle */}
          <span className="text-xs font-medium text-neutral-400 block mb-1">
            {product.category}
          </span>

          {/* Title */}
          <h3 className="text-base font-bold text-white group-hover:text-[#c6f500] transition-colors line-clamp-1 mb-2">
            {product.name}
          </h3>

          {/* Star Rating & Review Count */}
          <div className="flex items-center gap-1.5 text-xs text-neutral-400 mb-4">
            <div className="flex items-center text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < Math.floor(product.rating)
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-neutral-600'
                  }`}
                />
              ))}
            </div>
            <span className="font-semibold text-neutral-300 ml-1">
              ({product.reviewCount})
            </span>
          </div>
        </div>

        {/* Divider & Bottom Price / Add Button */}
        <div>
          <div className="border-b border-neutral-800/80 mb-4" />
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-xl font-extrabold text-white tracking-tight">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-neutral-500 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            <button
              onClick={(e) => onAddToCart(product, e)}
              className={`font-bold text-xs sm:text-sm px-4 py-2 rounded-full flex items-center gap-1.5 transition-all shadow-sm active:scale-95 cursor-pointer ${
                isAdded
                  ? 'bg-emerald-500 text-black font-extrabold'
                  : 'bg-[#c6f500] hover:bg-[#b8e600] text-black font-bold'
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="w-4 h-4" /> Added
                </>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4" /> Add
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
