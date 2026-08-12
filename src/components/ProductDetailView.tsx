import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Star,
  ShoppingCart,
  Heart,
  Truck,
  ShieldCheck,
  RotateCcw,
  ChevronRight,
  Check,
  MessageSquare,
  Send,
  User,
  ThumbsUp,
} from 'lucide-react';
import { Product, Review, UserProfile } from '../types';

interface ProductDetailViewProps {
  product: Product;
  allProducts: Product[];
  onBackToShop: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  isAdded?: boolean;
  isWishlisted?: boolean;
  onToggleWishlist?: (productId: string, e?: React.MouseEvent) => void;
  user?: UserProfile;
}

// Sample seed reviews for demo
const INITIAL_SAMPLE_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    productId: 'prod-1',
    userName: 'Sarah Jenkins',
    rating: 5,
    comment: 'Extremely soft material! Fits perfectly and holds up great after multiple machine washes. Will buy again in other colors.',
    createdAt: '2026-08-01',
  },
  {
    id: 'rev-2',
    productId: 'prod-1',
    userName: 'David Miller',
    rating: 4,
    comment: 'Great quality cotton tshirt. True to size and breathable during hot weather.',
    createdAt: '2026-07-28',
  },
  {
    id: 'rev-3',
    productId: 'prod-2',
    userName: 'Alex Rivers',
    rating: 5,
    comment: 'Super lightweight and high cushioning! Running 5 miles daily feels effortless now.',
    createdAt: '2026-08-05',
  },
  {
    id: 'rev-4',
    productId: 'prod-3',
    userName: 'Jessica Park',
    rating: 5,
    comment: 'Noise cancellation is top notch. Comfortable earcups even for long working hours.',
    createdAt: '2026-08-02',
  },
  {
    id: 'rev-5',
    productId: 'prod-4',
    userName: 'Marcus Vance',
    rating: 5,
    comment: 'Sleek OLED screen with great battery life. Tracks heart rate and GPS very accurately.',
    createdAt: '2026-08-10',
  },
];

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  allProducts,
  onBackToShop,
  onSelectProduct,
  onAddToCart,
  isAdded = false,
  isWishlisted = false,
  onToggleWishlist,
  user = { name: 'Vishwa Shah', initials: 'V', email: 'vishwashah851@gmail.com' },
}) => {
  // Reviews state with localStorage persistence
  const [allReviews, setAllReviews] = useState<Review[]>(() => {
    try {
      const saved = localStorage.getItem('skymart_reviews');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to parse reviews from localStorage', e);
    }
    return INITIAL_SAMPLE_REVIEWS;
  });

  // Save reviews to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem('skymart_reviews', JSON.stringify(allReviews));
    } catch (e) {
      console.error('Failed to save reviews to localStorage', e);
    }
  }, [allReviews]);

  // Form states for writing a review
  const [newRating, setNewRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [reviewerName, setReviewerName] = useState<string>(user.name || 'Vishwa Shah');
  const [newComment, setNewComment] = useState<string>('');
  const [submitSuccess, setSubmitSuccess] = useState<boolean>(false);

  // Get product-specific reviews
  const productReviews = allReviews.filter((r) => r.productId === product.id);

  // Compute average rating for display
  const totalReviewsCount = product.reviewCount + productReviews.length - (INITIAL_SAMPLE_REVIEWS.filter(r => r.productId === product.id).length);
  const calculatedRating = productReviews.length > 0
    ? (productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length).toFixed(1)
    : product.rating.toFixed(1);

  // Find next product for navigation
  const currentIndex = allProducts.findIndex((p) => p.id === product.id);
  const nextProduct =
    allProducts[(currentIndex + 1) % allProducts.length] || allProducts[0];

  const handleNextProduct = () => {
    onSelectProduct(nextProduct);
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const reviewToAdd: Review = {
      id: `rev-${Date.now()}`,
      productId: product.id,
      userName: reviewerName.trim() || 'Anonymous Shopper',
      rating: newRating,
      comment: newComment.trim(),
      createdAt: new Date().toISOString().split('T')[0],
    };

    setAllReviews((prev) => [reviewToAdd, ...prev]);
    setNewComment('');
    setSubmitSuccess(true);
    setTimeout(() => setSubmitSuccess(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-12 py-8 sm:py-12">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs sm:text-sm text-neutral-400 mb-8 font-medium">
        <button
          onClick={onBackToShop}
          className="flex items-center gap-1.5 hover:text-[#c6f500] transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Products
        </button>
        <span>/</span>
        <button onClick={onBackToShop} className="hover:text-neutral-200 transition cursor-pointer">
          {product.category}
        </button>
        <span>/</span>
        <span className="text-neutral-200 font-semibold truncate max-w-[200px] sm:max-w-xs">
          {product.name}
        </span>
      </nav>

      {/* Main Detail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-start mb-16">
        {/* Left Side: Product Image Display */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 aspect-square flex items-center justify-center shadow-2xl relative overflow-hidden group">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Right Side: Product Details */}
        <div className="flex flex-col justify-between">
          <div>
            {/* Category Pill */}
            <div className="inline-block bg-[#c6f500]/15 text-[#c6f500] border border-[#c6f500]/30 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
              {product.category}
            </div>

            {/* Product Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4 font-sans leading-tight">
              {product.name}
            </h1>

            {/* Rating Stars */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(Number(calculatedRating))
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-neutral-600'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-bold text-white">{calculatedRating}</span>
              <span className="text-sm text-neutral-400">
                ({productReviews.length} customer {productReviews.length === 1 ? 'review' : 'reviews'})
              </span>
            </div>

            {/* Divider */}
            <div className="border-b border-neutral-800/90 my-5" />

            {/* Price Banner */}
            <div className="flex items-baseline gap-3 mb-5">
              <span className="text-4xl sm:text-5xl font-black text-[#c6f500] tracking-tight">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-neutral-500 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            {/* Divider */}
            <div className="border-b border-neutral-800/90 my-5" />

            {/* Description */}
            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 mb-8">
              <button
                onClick={(e) => onAddToCart(product, e)}
                className={`flex-1 py-4 px-6 rounded-2xl font-bold text-base flex items-center justify-center gap-2.5 transition-all shadow-lg cursor-pointer ${
                  isAdded
                    ? 'bg-emerald-500 text-black font-extrabold shadow-emerald-500/10'
                    : 'bg-[#c6f500] hover:bg-[#b8e600] text-black shadow-[#c6f500]/10 active:scale-98'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="w-5 h-5 stroke-[2.5]" /> Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" /> Add to Cart
                  </>
                )}
              </button>

              <button
                onClick={(e) => onToggleWishlist && onToggleWishlist(product.id, e)}
                className={`p-4 rounded-2xl border transition cursor-pointer ${
                  isWishlisted
                    ? 'bg-red-950/40 border-red-800 text-red-500'
                    : 'bg-[#161618] border-neutral-800 text-neutral-300 hover:text-red-400 hover:border-neutral-700'
                }`}
                title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500' : ''}`} />
              </button>
            </div>

            {/* Service Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
              <div className="bg-[#121214] border border-neutral-800/80 p-4 rounded-2xl text-center flex flex-col items-center">
                <Truck className="w-5 h-5 text-[#c6f500] mb-1.5" />
                <span className="text-xs font-bold text-white block">Free Delivery</span>
                <span className="text-[11px] text-neutral-400">On orders $50+</span>
              </div>

              <div className="bg-[#121214] border border-neutral-800/80 p-4 rounded-2xl text-center flex flex-col items-center">
                <ShieldCheck className="w-5 h-5 text-[#c6f500] mb-1.5" />
                <span className="text-xs font-bold text-white block">Secure Pay</span>
                <span className="text-[11px] text-neutral-400">256-bit SSL</span>
              </div>

              <div className="bg-[#121214] border border-neutral-800/80 p-4 rounded-2xl text-center flex flex-col items-center">
                <RotateCcw className="w-5 h-5 text-[#c6f500] mb-1.5" />
                <span className="text-xs font-bold text-white block">Easy Returns</span>
                <span className="text-[11px] text-neutral-400">30-day policy</span>
              </div>
            </div>

            {/* Next Product Navigation Button */}
            <button
              onClick={handleNextProduct}
              className="w-full bg-[#c6f500] hover:bg-[#b8e600] text-black font-extrabold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 text-base transition shadow-md cursor-pointer"
            >
              Next <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Customer Reviews & Feedback Section */}
      <section className="bg-[#121214] border border-neutral-800/90 rounded-3xl p-6 sm:p-10 shadow-xl space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-800/80 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 text-[#c6f500] text-xs font-bold uppercase tracking-wider mb-2">
              <MessageSquare className="w-4 h-4" /> Customer Feedback
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">Ratings & Reviews</h2>
          </div>

          <div className="bg-[#18181a] border border-neutral-800 px-5 py-3 rounded-2xl flex items-center gap-4">
            <div className="text-center">
              <span className="text-3xl font-black text-[#c6f500] block leading-none">
                {calculatedRating}
              </span>
              <span className="text-[11px] text-neutral-400 font-medium">out of 5</span>
            </div>
            <div className="border-l border-neutral-800 pl-4 space-y-1">
              <div className="flex items-center text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < Math.floor(Number(calculatedRating))
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-neutral-600'
                    }`}
                  />
                ))}
              </div>
              <p className="text-xs text-neutral-400 font-medium">
                Based on {productReviews.length} verified {productReviews.length === 1 ? 'review' : 'reviews'}
              </p>
            </div>
          </div>
        </div>

        {/* Submit Review Form */}
        <div className="bg-[#18181a] border border-neutral-800/90 rounded-2xl p-5 sm:p-6 space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            Leave Feedback & Rating
          </h3>

          {submitSuccess && (
            <div className="bg-emerald-950/50 border border-emerald-800 text-emerald-300 text-xs px-4 py-3 rounded-xl flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400 stroke-[3]" />
              Thank you! Your star rating and review feedback have been published.
            </div>
          )}

          <form onSubmit={handleAddReview} className="space-y-4">
            {/* Interactive Star Rating Selector */}
            <div>
              <label className="text-xs font-bold text-neutral-400 block mb-2">
                Your Star Rating:
              </label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => {
                  const active = star <= (hoverRating || newRating);
                  return (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setNewRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="p-1 transition-transform hover:scale-125 cursor-pointer focus:outline-none"
                    >
                      <Star
                        className={`w-6 h-6 transition-colors ${
                          active
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-neutral-700 hover:text-neutral-500'
                        }`}
                      />
                    </button>
                  );
                })}
                <span className="text-xs font-bold text-amber-400 ml-2">
                  {newRating} / 5 Stars
                </span>
              </div>
            </div>

            {/* Name Input */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-neutral-400 block mb-1.5">
                  Your Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
                  <input
                    type="text"
                    required
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    placeholder="e.g. Alex Smith"
                    className="w-full bg-[#121214] border border-neutral-800 text-sm text-white placeholder-neutral-500 rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-neutral-600"
                  />
                </div>
              </div>
            </div>

            {/* Comment Area */}
            <div>
              <label className="text-xs font-bold text-neutral-400 block mb-1.5">
                Your Written Review
              </label>
              <textarea
                required
                rows={3}
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="How was the product fit, quality, or experience? Share your feedback..."
                className="w-full bg-[#121214] border border-neutral-800 text-sm text-white placeholder-neutral-500 rounded-xl p-3.5 focus:outline-none focus:border-neutral-600"
              />
            </div>

            <button
              type="submit"
              className="bg-[#c6f500] hover:bg-[#b8e600] text-black font-extrabold text-sm py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition shadow-md cursor-pointer active:scale-98"
            >
              <Send className="w-4 h-4" /> Submit Feedback
            </button>
          </form>
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-neutral-300">
            Reviews ({productReviews.length})
          </h3>

          {productReviews.length > 0 ? (
            <div className="space-y-4">
              {productReviews.map((rev) => {
                const initials = rev.userName
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .toUpperCase()
                  .slice(0, 2) || 'U';

                return (
                  <div
                    key={rev.id}
                    className="bg-[#18181a] border border-neutral-800/80 p-5 rounded-2xl space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-neutral-800 text-[#c6f500] border border-neutral-700 font-bold rounded-xl flex items-center justify-center text-xs">
                          {initials}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white">{rev.userName}</p>
                          <span className="text-[11px] text-neutral-500">{rev.createdAt}</span>
                        </div>
                      </div>

                      {/* Star Rating Badge */}
                      <div className="flex items-center gap-1 bg-neutral-900 px-2.5 py-1 rounded-lg border border-neutral-800">
                        <div className="flex items-center text-amber-400">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                i < rev.rating
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'text-neutral-700'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs font-bold text-white ml-1">{rev.rating}.0</span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                      "{rev.comment}"
                    </p>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8 bg-[#18181a] border border-neutral-800/80 rounded-2xl">
              <p className="text-sm text-neutral-400">
                No customer reviews submitted yet for this item. Be the first to leave a rating above!
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
