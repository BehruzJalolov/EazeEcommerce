'use client';

import React, { useState, useCallback, useMemo } from 'react';
import {
  Heart,
  ShoppingCart,
  Sun,
  Moon,
  Search as SearchIcon,
  Menu,
  X,
} from 'lucide-react';
import { getTheme, setTheme } from './utils/storage';
import { CATEGORIES, PRODUCTS } from './utils/mockData';
import { searchProducts, debounce } from './utils/search';
import { calculateCartItemsCount } from './utils/cart';
import { CartItem } from './utils/storage';

interface HeaderProps {
  cartItems: CartItem[];
  wishlistCount: number;
  onSearch: (query: string) => void;
  onCartClick: () => void;
  onWishlistClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartItems,
  wishlistCount,
  onSearch,
  onCartClick,
  onWishlistClick,
}) => {
  const [isDark, setIsDark] = useState(() => getTheme() === 'dark');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  const cartCount = useMemo(() => calculateCartItemsCount(cartItems), [cartItems]);

  const handleThemeToggle = useCallback(() => {
    const newTheme = isDark ? 'light' : 'dark';
    setTheme(newTheme);
    setIsDark(!isDark);
  }, [isDark]);

  const debouncedSearch = useCallback(
    debounce((query: string) => {
      onSearch(query);
    }, 300),
    [onSearch]
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    debouncedSearch(e.target.value);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/80 glass">
      <div className="mx-auto max-w-7xl px-4">
        {/* Top Bar */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-sm font-bold text-white">M</span>
            </div>
            <span className="hidden text-xl font-bold text-foreground md:inline">Marketplace</span>
          </div>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-md items-center gap-2 mx-8">
            <div className="relative w-full">
              <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full rounded-md bg-muted px-3 py-2 pl-10 text-sm outline-none transition-colors focus:bg-muted/80 focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Theme Toggle */}
            <button
              onClick={handleThemeToggle}
              className="rounded-md p-2 hover:bg-muted transition-smooth"
              aria-label="Toggle theme"
            >
              {isDark ? (
                <Sun className="h-5 w-5 text-foreground" />
              ) : (
                <Moon className="h-5 w-5 text-foreground" />
              )}
            </button>

            {/* Wishlist */}
            <button
              onClick={onWishlistClick}
              className="relative rounded-md p-2 hover:bg-muted transition-smooth"
              aria-label="View wishlist"
            >
              <Heart className="h-5 w-5 text-foreground" />
              {wishlistCount > 0 && (
                <span className="absolute right-0 top-0 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart */}
            <button
              onClick={onCartClick}
              className="relative rounded-md p-2 hover:bg-muted transition-smooth"
              aria-label="View cart"
            >
              <ShoppingCart className="h-5 w-5 text-foreground" />
              {cartCount > 0 && (
                <span className="absolute right-0 top-0 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden rounded-md p-2 hover:bg-muted transition-smooth"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {isMobileSearchOpen && (
          <div className="md:hidden pb-4">
            <div className="relative w-full">
              <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full rounded-md bg-muted px-3 py-2 pl-10 text-sm outline-none transition-colors focus:bg-muted/80 focus:ring-2 focus:ring-primary"
                autoFocus
              />
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border py-4 space-y-2 animate-slide-up">
            <button
              onClick={() => {
                setIsMobileSearchOpen(!isMobileSearchOpen);
              }}
              className="w-full text-left px-4 py-2 hover:bg-muted rounded-md transition-smooth flex items-center gap-2"
            >
              <SearchIcon className="h-4 w-4" />
              Search
            </button>
            {CATEGORIES.map(category => (
              <button
                key={category.id}
                className="w-full text-left px-4 py-2 hover:bg-muted rounded-md transition-smooth text-sm"
              >
                {category.name}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};
