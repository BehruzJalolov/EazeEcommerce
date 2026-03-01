'use client';

import React, { useState, useCallback } from 'react';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Product } from './utils/mockData';
import { isInWishlist, toggleWishlist } from './utils/storage';

interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: string) => void;
  onViewDetails: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onViewDetails,
}) => {
  const [isWishlisted, setIsWishlisted] = useState(() => isInWishlist(product.id));
  const [imageIndex, setImageIndex] = useState(0);
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  const handleWishlistToggle = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      toggleWishlist(product.id);
      setIsWishlisted(!isWishlisted);
    },
    [product.id, isWishlisted]
  );

  const handleAddToCart = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      onAddToCart(product.id);
    },
    [product.id, onAddToCart]
  );

  const handleMouseEnter = () => {
    if (product.images.length > 1) {
      setImageIndex(1);
    }
  };

  const handleMouseLeave = () => {
    setImageIndex(0);
  };

  const discountPercent = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const isInStock = product.stock > 0;

  return (
    <div
      onClick={() => onViewDetails(product)}
      className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-soft transition-smooth hover:shadow-lg-soft cursor-pointer h-full"
    >
      {/* Image Container */}
      <div className="relative h-64 w-full overflow-hidden bg-muted">
        <img
          src={product.images[imageIndex]}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onLoad={() => setIsImageLoaded(true)}
          loading="lazy"
        />

        {/* Discount Badge */}
        {discountPercent > 0 && (
          <div className="absolute right-3 top-3 flex items-center justify-center rounded-full bg-accent px-2 py-1 text-xs font-bold text-accent-foreground">
            -{discountPercent}%
          </div>
        )}

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          className="absolute left-3 top-3 flex items-center justify-center rounded-full bg-white/80 dark:bg-black/50 p-2 backdrop-blur-sm transition-smooth hover:bg-white dark:hover:bg-black"
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              isWishlisted
                ? 'fill-accent text-accent'
                : 'text-foreground'
            }`}
          />
        </button>

        {/* Stock Status */}
        {!isInStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <span className="text-sm font-semibold text-white">Out of Stock</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-4">
        {/* Product Info */}
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground">{product.category}</p>

          <h3 className="line-clamp-2 text-sm font-semibold text-foreground">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${
                    i < Math.floor(product.rating)
                      ? 'fill-accent text-accent'
                      : 'text-border'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">
              ({product.reviews})
            </span>
          </div>
        </div>

        {/* Price */}
        <div className="space-y-2">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-foreground">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs line-through text-muted-foreground">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={!isInStock}
            className="w-full flex items-center justify-center gap-2 rounded-md bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-smooth hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};
