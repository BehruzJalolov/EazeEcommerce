'use client';

import React, { useState, useMemo, useCallback } from 'react';
import { ChevronDown, Sliders } from 'lucide-react';
import { ProductCard } from './ProductCard';
import { Product } from './utils/mockData';
import { filterProducts, paginateProducts, getTotalPages, DEFAULT_FILTERS, FilterOptions } from './utils/filters';

interface ProductsSectionProps {
  products: Product[];
  searchQuery: string;
  selectedCategory?: string;
  onAddToCart: (productId: string) => void;
  onViewProduct: (product: Product) => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  products,
  searchQuery,
  selectedCategory,
  onAddToCart,
  onViewProduct,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<FilterOptions>(DEFAULT_FILTERS);
  const [showFilters, setShowFilters] = useState(false);

  // Apply search, category, and filters
  const filteredProducts = useMemo(() => {
    let result = products;

    // Apply search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        p =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    // Apply category filter
    if (selectedCategory && selectedCategory !== 'all') {
      result = result.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase());
    }

    // Apply other filters
    result = filterProducts(result, filters);

    return result;
  }, [products, searchQuery, selectedCategory, filters]);

  const totalPages = getTotalPages(filteredProducts.length);
  const paginatedProducts = useMemo(() => {
    return paginateProducts(filteredProducts, currentPage);
  }, [filteredProducts, currentPage]);

  const handlePriceRangeChange = useCallback((type: 'min' | 'max', value: number) => {
    setFilters(prev => ({
      ...prev,
      priceRange: [
        type === 'min' ? value : prev.priceRange[0],
        type === 'max' ? value : prev.priceRange[1],
      ],
    }));
    setCurrentPage(1);
  }, []);

  const handleSortChange = (sortBy: FilterOptions['sortBy']) => {
    setFilters(prev => ({ ...prev, sortBy }));
  };

  const handleReset = () => {
    setFilters(DEFAULT_FILTERS);
    setCurrentPage(1);
  };

  return (
    <section className="w-full">
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Section Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-2xl font-bold text-foreground">
            {searchQuery ? `Search Results: "${searchQuery}"` : 'Products'}
          </h2>

          {/* Sort and Filters */}
          <div className="flex flex-wrap gap-2">
            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 hover:bg-muted transition-smooth md:hidden"
            >
              <Sliders className="h-4 w-4" />
              Filters
            </button>

            {/* Sort Dropdown */}
            <div className="relative">
              <select
                value={filters.sortBy}
                onChange={e => handleSortChange(e.target.value as FilterOptions['sortBy'])}
                className="appearance-none rounded-lg border border-border bg-card px-4 py-2 pr-8 text-sm outline-none hover:border-primary transition-smooth"
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Top Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 pointer-events-none text-muted-foreground" />
            </div>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-4">
          {/* Filters Sidebar */}
          <aside
            className={`rounded-lg border border-border bg-card p-4 h-fit space-y-6 ${
              showFilters ? 'block' : 'hidden md:block'
            }`}
          >
            <div>
              <h3 className="mb-3 font-semibold text-foreground">Price Range</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-muted-foreground mb-1">Min</label>
                  <input
                    type="number"
                    min="0"
                    value={filters.priceRange[0]}
                    onChange={e => handlePriceRangeChange('min', parseInt(e.target.value) || 0)}
                    className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs text-muted-foreground mb-1">Max</label>
                  <input
                    type="number"
                    min="0"
                    value={filters.priceRange[1]}
                    onChange={e => handlePriceRangeChange('max', parseInt(e.target.value) || 300)}
                    className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* Reset Button */}
            {(filters.priceRange[0] !== DEFAULT_FILTERS.priceRange[0] ||
              filters.priceRange[1] !== DEFAULT_FILTERS.priceRange[1] ||
              filters.sortBy !== DEFAULT_FILTERS.sortBy) && (
              <button
                onClick={handleReset}
                className="w-full rounded-md border border-border px-3 py-2 text-sm font-medium hover:bg-muted transition-smooth"
              >
                Reset Filters
              </button>
            )}
          </aside>

          {/* Products Grid */}
          <div className="md:col-span-3">
            {paginatedProducts.length > 0 ? (
              <>
                {/* Grid */}
                <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-8">
                  {paginatedProducts.map(product => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={onAddToCart}
                      onViewDetails={onViewProduct}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-12 flex justify-center gap-2">
                    <button
                      onClick={() => {
                        setCurrentPage(p => Math.max(1, p - 1));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      disabled={currentPage === 1}
                      className="rounded-md border border-border px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-muted transition-smooth"
                    >
                      Previous
                    </button>

                    {[...Array(totalPages)].map((_, i) => {
                      const pageNum = i + 1;
                      const delta = 2;
                      const showPage =
                        pageNum === 1 ||
                        pageNum === totalPages ||
                        (pageNum >= currentPage - delta && pageNum <= currentPage + delta);

                      if (!showPage) return null;

                      return (
                        <button
                          key={pageNum}
                          onClick={() => {
                            setCurrentPage(pageNum);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className={`rounded-md px-3 py-2 text-sm font-medium transition-smooth ${
                            currentPage === pageNum
                              ? 'bg-primary text-primary-foreground'
                              : 'border border-border hover:bg-muted'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}

                    <button
                      onClick={() => {
                        setCurrentPage(p => Math.min(totalPages, p + 1));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      disabled={currentPage === totalPages}
                      className="rounded-md border border-border px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-muted transition-smooth"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="flex h-64 items-center justify-center rounded-lg border border-border bg-card">
                <div className="text-center">
                  <p className="text-lg font-semibold text-foreground">No products found</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Try adjusting your search or filters
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
