import { Product } from './mockData';

export interface FilterOptions {
  priceRange: [number, number];
  categories: string[];
  rating: number;
  sortBy: 'price-low' | 'price-high' | 'rating' | 'popular';
}

export const DEFAULT_FILTERS: FilterOptions = {
  priceRange: [0, 300],
  categories: [],
  rating: 0,
  sortBy: 'popular',
};

export const filterProducts = (products: Product[], filters: FilterOptions): Product[] => {
  let filtered = products;

  // Filter by price range
  filtered = filtered.filter(
    product => product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
  );

  // Filter by categories
  if (filters.categories.length > 0) {
    filtered = filtered.filter(product =>
      filters.categories.some(cat => product.category.toLowerCase() === cat.toLowerCase())
    );
  }

  // Filter by rating
  if (filters.rating > 0) {
    filtered = filtered.filter(product => product.rating >= filters.rating);
  }

  // Sort products
  filtered = sortProducts(filtered, filters.sortBy);

  return filtered;
};

export const sortProducts = (
  products: Product[],
  sortBy: 'price-low' | 'price-high' | 'rating' | 'popular'
): Product[] => {
  const sorted = [...products];

  switch (sortBy) {
    case 'price-low':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-high':
      return sorted.sort((a, b) => b.price - a.price);
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'popular':
      return sorted.sort((a, b) => b.reviews - a.reviews);
    default:
      return sorted;
  }
};

export const getPriceRange = (products: Product[]): [number, number] => {
  if (products.length === 0) return [0, 0];

  const prices = products.map(p => p.price);
  const min = Math.floor(Math.min(...prices));
  const max = Math.ceil(Math.max(...prices));

  return [min, max];
};

export const getUniqueCategories = (products: Product[]): string[] => {
  const categories = new Set(products.map(p => p.category));
  return Array.from(categories).sort();
};

export const getRatingOptions = (): number[] => {
  return [5, 4, 3, 2, 1];
};

export const paginateProducts = (
  products: Product[],
  page: number,
  itemsPerPage: number = 12
): Product[] => {
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  return products.slice(startIndex, endIndex);
};

export const getTotalPages = (totalItems: number, itemsPerPage: number = 12): number => {
  return Math.ceil(totalItems / itemsPerPage);
};

export const getPageRange = (currentPage: number, totalPages: number): number[] => {
  const delta = 2;
  const range: number[] = [];
  const rangeWithDots: (number | string)[] = [];
  let l: number;

  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= currentPage - delta && i <= currentPage + delta)) {
      range.push(i);
    }
  }

  range.forEach((i, idx) => {
    if (idx > 0 && i - range[idx - 1] === 2) {
      rangeWithDots.push(range[idx - 1] + 1);
    } else if (idx > 0 && i - range[idx - 1] !== 1) {
      rangeWithDots.push('...');
    }
    rangeWithDots.push(i);
  });

  return rangeWithDots.filter((i): i is number => typeof i === 'number');
};
