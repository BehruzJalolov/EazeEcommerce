'use client';

import React, { useState } from 'react';
import { X, Heart, Star, ShoppingCart, Minus, Plus, Check } from 'lucide-react';
import { Product } from './utils/mockData';
import { isInWishlist, toggleWishlist } from './utils/storage';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (productId: string, quantity: number) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  isOpen,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(() =>
    product ? isInWishlist(product.id) : false
  );
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isAddedToCart, setIsAddedToCart] = useState(false);

  if (!product) return null;

  const handleAddToCart = () => {
    onAddToCart(product.id, quantity);
    setIsAddedToCart(true);
    setTimeout(() => setIsAddedToCart(false), 2000);
  };

  const handleWishlistToggle = () => {
    toggleWishlist(product.id);
    setIsWishlisted(!isWishlisted);
  };

  const discountPercent = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity"
        />
      )}

      {/* Modal */}
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="relative w-full max-w-2xl rounded-2xl bg-card shadow-lg-soft animate-scale-in max-h-[90vh] overflow-y-auto">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-10 rounded-md p-2 hover:bg-muted transition-smooth"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="p-6 md:p-8">
            <div className="grid gap-8 md:grid-cols-2">
              {/* Image Gallery */}
              <div className="space-y-4">
                {/* Main Image */}
                <div className="relative overflow-hidden rounded-xl bg-muted">
                  <img
                    src={product.images[selectedImageIndex]}
                    alt={product.name}
                    className="h-96 w-full object-cover"
                  />
                  {discountPercent > 0 && (
                    <div className="absolute right-4 top-4 flex items-center justify-center rounded-full bg-accent px-3 py-1 text-sm font-bold text-accent-foreground">
                      -{discountPercent}%
                    </div>
                  )}
                </div>

                {/* Thumbnails */}
                {product.images.length > 1 && (
                  <div className="flex gap-2">
                    {product.images.map((img, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImageIndex(index)}
                        className={`h-16 w-16 overflow-hidden rounded-lg border-2 transition-all ${
                          selectedImageIndex === index
                            ? 'border-primary'
                            : 'border-border hover:border-muted-foreground'
                        }`}
                      >
                        <img
                          src={img}
                          alt={`${product.name} thumbnail ${index + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Product Details */}
              <div className="space-y-6">
                {/* Category and Title */}
                <div>
                  <p className="text-sm text-muted-foreground mb-2">{product.category}</p>
                  <h1 className="text-3xl font-bold text-foreground">{product.name}</h1>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating)
                            ? 'fill-accent text-accent'
                            : 'text-border'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>

                {/* Price */}
                <div className="space-y-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-bold text-foreground">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.originalPrice > product.price && (
                      <span className="text-lg line-through text-muted-foreground">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                  {product.originalPrice > product.price && (
                    <p className="text-sm text-accent font-semibold">
                      Save ${(product.originalPrice - product.price).toFixed(2)}
                    </p>
                  )}
                </div>

                {/* Stock Status */}
                <div className="flex items-center gap-2">
                  {product.stock > 0 ? (
                    <>
                      <div className="h-2 w-2 rounded-full bg-green-500" />
                      <span className="text-sm text-foreground">
                        {product.stock} in stock
                      </span>
                    </>
                  ) : (
                    <>
                      <div className="h-2 w-2 rounded-full bg-destructive" />
                      <span className="text-sm text-destructive">Out of stock</span>
                    </>
                  )}
                </div>

                {/* Description */}
                <p className="text-base text-foreground leading-relaxed">
                  {product.description}
                </p>

                {/* Seller Info */}
                <div className="rounded-lg bg-muted p-4">
                  <p className="text-sm text-muted-foreground">Sold by</p>
                  <p className="font-semibold text-foreground">{product.seller}</p>
                </div>

                {/* Quantity Selector */}
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-foreground">Quantity</label>
                  <div className="flex items-center gap-3 w-fit">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                      className="flex h-10 w-10 items-center justify-center rounded-md border border-border hover:bg-muted disabled:opacity-50 transition-smooth"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center font-semibold">{quantity}</span>
                    <button
                      onClick={() =>
                        setQuantity(Math.min(product.stock, quantity + 1))
                      }
                      disabled={quantity >= product.stock}
                      className="flex h-10 w-10 items-center justify-center rounded-md border border-border hover:bg-muted disabled:opacity-50 transition-smooth"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-6">
                  {/* Add to Cart Button */}
                  <button
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                    className={`flex-1 flex items-center justify-center gap-2 rounded-lg px-6 py-3 font-semibold transition-smooth ${
                      isAddedToCart
                        ? 'bg-green-500 text-white'
                        : 'bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-50'
                    }`}
                  >
                    {isAddedToCart ? (
                      <>
                        <Check className="h-5 w-5" />
                        Added to Cart
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="h-5 w-5" />
                        Add to Cart
                      </>
                    )}
                  </button>

                  {/* Wishlist Button */}
                  <button
                    onClick={handleWishlistToggle}
                    className={`flex items-center justify-center rounded-lg px-6 py-3 font-semibold transition-smooth ${
                      isWishlisted
                        ? 'bg-accent/20 text-accent border border-accent'
                        : 'border border-border hover:border-primary'
                    }`}
                  >
                    <Heart
                      className={`h-5 w-5 ${
                        isWishlisted ? 'fill-accent' : ''
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
