import React from 'react';
import { Heart, PackageSearch, ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';

interface WishlistViewProps {
  products: Product[];
  wishlistIds: string[];
  onToggleWishlist: (productId: string, e?: React.MouseEvent) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  addedItemIds: string[];
  onGoToShop: () => void;
}

export const WishlistView: React.FC<WishlistViewProps> = ({
  products,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onAddToCart,
  addedItemIds,
  onGoToShop,
}) => {
  const wishlistedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-12 py-8 sm:py-12">
      {/* Header Section */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-800/80 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 bg-red-950/40 border border-red-900/50 text-red-400 text-xs font-bold px-3 py-1 rounded-full mb-3">
            <Heart className="w-3.5 h-3.5 fill-red-400" /> Saved Favorites
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight font-sans">
            My Wishlist
          </h1>
          <p className="text-sm text-neutral-400 mt-1">
            {wishlistedProducts.length}{' '}
            {wishlistedProducts.length === 1 ? 'item' : 'items'} saved in your wishlist
          </p>
        </div>

        {wishlistedProducts.length > 0 && (
          <button
            onClick={onGoToShop}
            className="self-start sm:self-auto bg-neutral-900 hover:bg-neutral-800 text-neutral-200 border border-neutral-800 text-sm font-bold px-4 py-2.5 rounded-xl transition cursor-pointer flex items-center gap-2"
          >
            Explore More Products <ArrowRight className="w-4 h-4 text-[#c6f500]" />
          </button>
        )}
      </div>

      {/* Grid or Empty State */}
      {wishlistedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {wishlistedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
              onAddToCart={onAddToCart}
              isAdded={addedItemIds.includes(product.id)}
              isWishlisted={true}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      ) : (
        <div className="bg-[#121214] border border-neutral-800 rounded-3xl p-12 text-center max-w-md mx-auto my-12 space-y-4">
          <div className="w-16 h-16 bg-neutral-900 text-red-500 rounded-2xl flex items-center justify-center mx-auto">
            <Heart className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-white">Your Wishlist is Empty</h3>
          <p className="text-sm text-neutral-400">
            You haven't added any favorite items yet. Click the heart icon on any product to save it here for later.
          </p>
          <button
            onClick={onGoToShop}
            className="bg-[#c6f500] text-black font-extrabold text-sm px-6 py-3 rounded-full hover:bg-[#b8e600] transition cursor-pointer shadow-lg shadow-[#c6f500]/10"
          >
            Browse Catalog
          </button>
        </div>
      )}
    </div>
  );
};
