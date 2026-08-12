/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { Category, FilterState, Product, CartItem, UserProfile, TabType } from './types';
import { INITIAL_PRODUCTS } from './data/products';
import { Header } from './components/Header';
import { ShopView } from './components/ShopView';
import { ProductDetailView } from './components/ProductDetailView';
import { WishlistView } from './components/WishlistView';
import { CartDrawer } from './components/CartDrawer';
import { HomeView } from './components/HomeView';
import { AboutView } from './components/AboutView';
import { CheckoutModal } from './components/CheckoutModal';
import { UserModal } from './components/UserModal';
import { Footer } from './components/Footer';

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabType>('shop');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Products catalog
  const [products] = useState<Product[]>(INITIAL_PRODUCTS);

  // Wishlist state with localStorage persistence
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('skymart_wishlist');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load wishlist from localStorage', e);
    }
    return ['prod-2', 'prod-4']; // Default sample wishlisted items
  });

  // Sync wishlist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('skymart_wishlist', JSON.stringify(wishlistIds));
    } catch (e) {
      console.error('Failed to save wishlist to localStorage', e);
    }
  }, [wishlistIds]);

  const handleToggleWishlist = (productId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  // Filter state
  const [filterState, setFilterState] = useState<FilterState>({
    search: '',
    category: 'Clothing', // Preset to Clothing to match the exact initial screenshot
    sortBy: 'featured',
  });

  // User state
  const [user, setUser] = useState<UserProfile>({
    name: 'Vishwa Shah',
    initials: 'V',
    email: 'vishwashah851@gmail.com',
  });

  // Cart state with localStorage persistence
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('skymart_cart');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load cart from localStorage', e);
    }
    return [
      {
        product: INITIAL_PRODUCTS[3], // Smart Watch Series 5
        quantity: 1,
      },
    ];
  });

  // UI Modals / Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [addedItemIds, setAddedItemIds] = useState<string[]>([]);

  // Sync cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('skymart_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [cartItems]);

  // Compute filtered & sorted products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const query = filterState.search.toLowerCase().trim();
        const matchSearch =
          !query ||
          p.name.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query);

        const matchCategory =
          filterState.category === 'All' || p.category === filterState.category;

        return matchSearch && matchCategory;
      })
      .sort((a, b) => {
        if (filterState.sortBy === 'price-low') return a.price - b.price;
        if (filterState.sortBy === 'price-high') return b.price - a.price;
        if (filterState.sortBy === 'rating') return b.rating - a.rating;
        return 0; // featured
      });
  }, [products, filterState]);

  // Cart actions
  const handleAddToCart = (product: Product, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();

    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });

    // Show temporary "Added" indicator on card
    setAddedItemIds((prev) => [...prev, product.id]);
    setTimeout(() => {
      setAddedItemIds((prev) => prev.filter((id) => id !== product.id));
    }, 1500);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderSuccess = () => {
    setCartItems([]);
    setIsCheckoutOpen(false);
  };

  const handleGoToShop = (category?: Category) => {
    setSelectedProduct(null);
    setCurrentTab('shop');
    if (category) {
      setFilterState((prev) => ({ ...prev, category }));
    }
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#0c0c0e] text-white flex flex-col font-sans selection:bg-[#c6f500] selection:text-black">
      {/* Header */}
      <Header
        currentTab={currentTab}
        setCurrentTab={(tab) => {
          setSelectedProduct(null);
          setCurrentTab(tab);
        }}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setIsCartOpen(true)}
        user={user}
        onToggleUserModal={() => setIsUserModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {selectedProduct ? (
          <ProductDetailView
            product={selectedProduct}
            allProducts={products}
            onBackToShop={() => setSelectedProduct(null)}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
            isAdded={addedItemIds.includes(selectedProduct.id)}
            isWishlisted={wishlistIds.includes(selectedProduct.id)}
            onToggleWishlist={handleToggleWishlist}
            user={user}
          />
        ) : currentTab === 'shop' ? (
          <ShopView
            products={filteredProducts}
            allProducts={products}
            filterState={filterState}
            setFilterState={setFilterState}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
            addedItemIds={addedItemIds}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
          />
        ) : currentTab === 'wishlist' ? (
          <WishlistView
            products={products}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
            addedItemIds={addedItemIds}
            onGoToShop={() => handleGoToShop('All')}
          />
        ) : currentTab === 'home' ? (
          <HomeView
            onGoToShop={handleGoToShop}
            featuredProducts={products}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
            addedItemIds={addedItemIds}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
          />
        ) : (
          <AboutView />
        )}
      </main>

      {/* Footer */}
      <Footer
        onSetTab={(tab) => {
          setSelectedProduct(null);
          setCurrentTab(tab);
        }}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onProceedToCheckout={handleProceedToCheckout}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onOrderSuccess={handleOrderSuccess}
      />

      {/* User Account Settings Modal */}
      <UserModal
        isOpen={isUserModalOpen}
        onClose={() => setIsUserModalOpen(false)}
        user={user}
        onUpdateUser={setUser}
      />
    </div>
  );
}
