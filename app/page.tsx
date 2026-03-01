'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Header } from '@/components/marketplace/Header';
import { HeroSection } from '@/components/marketplace/HeroSection';
import { CategoriesSection } from '@/components/marketplace/CategoriesSection';
import { ProductsSection } from '@/components/marketplace/ProductsSection';
import { CartDrawer } from '@/components/marketplace/CartDrawer';
import { ProductModal } from '@/components/marketplace/ProductModal';
import { Footer } from '@/components/marketplace/Footer';
import { BackToTopButton } from '@/components/marketplace/BackToTopButton';
import { generateProducts } from '@/components/marketplace/utils/mockData';
import { Product } from '@/components/marketplace/utils/mockData';
import {
  getCart,
  addToCart,
  removeFromCart,
  updateCartQuantity,
  getWishlist,
  initializeTheme,
} from '@/components/marketplace/utils/storage';

export default function Home() {
  // State management
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();
  const [cartItems, setCartItems] = useState<ReturnType<typeof getCart>>([]);
  const [wishlistItems, setWishlistItems] = useState<ReturnType<typeof getWishlist>>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Products
  const products = useMemo(() => generateProducts(48), []);

  // Initialize theme on mount
  useEffect(() => {
    initializeTheme();
  }, []);

  // Sync cart and wishlist from storage
  useEffect(() => {
    setCartItems(getCart());
    setWishlistItems(getWishlist());
  }, []);

  // Handlers
  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const handleCategorySelect = useCallback((categoryId: string) => {
    setSelectedCategory(prev => (prev === categoryId ? undefined : categoryId));
  }, []);

  const handleAddToCart = useCallback((productId: string, quantity: number = 1) => {
    const updatedCart = addToCart(productId, quantity);
    setCartItems(updatedCart);
  }, []);

  const handleUpdateCartQuantity = useCallback(
    (productId: string, quantity: number) => {
      const updatedCart = updateCartQuantity(productId, quantity);
      setCartItems(updatedCart);
    },
    []
  );

  const handleRemoveFromCart = useCallback((productId: string) => {
    const updatedCart = removeFromCart(productId);
    setCartItems(updatedCart);
  }, []);

  const handleViewProduct = useCallback((product: Product) => {
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  }, []);

  const handleCloseProductModal = useCallback(() => {
    setIsProductModalOpen(false);
    setTimeout(() => setSelectedProduct(null), 300);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <Header
        cartItems={cartItems}
        wishlistCount={wishlistItems.length}
        onSearch={handleSearch}
        onCartClick={() => setIsCartOpen(true)}
        onWishlistClick={() => {
          // Handle wishlist view - can be expanded later
          console.log('Wishlist clicked');
        }}
      />

      {/* Main Content */}
      <main className="min-h-screen">
        {/* Hero Section */}
        <HeroSection />

        {/* Categories Section */}
        <CategoriesSection
          onCategorySelect={handleCategorySelect}
          selectedCategory={selectedCategory}
        />

        {/* Products Section */}
        <ProductsSection
          products={products}
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          onAddToCart={handleAddToCart}
          onViewProduct={handleViewProduct}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemove={handleRemoveFromCart}
      />

      {/* Product Modal */}
      <ProductModal
        product={selectedProduct}
        isOpen={isProductModalOpen}
        onClose={handleCloseProductModal}
        onAddToCart={handleAddToCart}
      />

      {/* Back to Top Button */}
      <BackToTopButton />
    </div>
  );
}
