import { Product } from './mockData';

export const searchProducts = (
  products: Product[],
  query: string,
  searchFields: (keyof Product)[] = ['name', 'description', 'category']
): Product[] => {
  if (!query.trim()) return products;

  const lowerQuery = query.toLowerCase();
  return products.filter(product =>
    searchFields.some(field => {
      const value = product[field];
      return typeof value === 'string' && value.toLowerCase().includes(lowerQuery);
    })
  );
};

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout | null = null;

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };

    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(later, wait);
  };
};

export const generateSearchSuggestions = (
  products: Product[],
  query: string,
  limit: number = 5
): string[] => {
  if (!query.trim()) return [];

  const suggestions = new Set<string>();
  const lowerQuery = query.toLowerCase();

  products.forEach(product => {
    if (product.name.toLowerCase().includes(lowerQuery)) {
      suggestions.add(product.name);
    }
    if (product.category.toLowerCase().includes(lowerQuery)) {
      suggestions.add(product.category);
    }
  });

  return Array.from(suggestions).slice(0, limit);
};

export const highlightSearchTerm = (text: string, term: string): string => {
  if (!term.trim()) return text;
  const regex = new RegExp(`(${term})`, 'gi');
  return text.replace(regex, '<mark>$1</mark>');
};
