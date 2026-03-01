import { Product } from './mockData';

export interface WishlistItem {
  productId: string;
  addedAt: number;
}

export const getWishlistProducts = (
  wishlistIds: string[],
  allProducts: Product[]
): Product[] => {
  return allProducts.filter(product => wishlistIds.includes(product.id));
};

export const sortWishlistByDateAdded = (
  wishlistItems: WishlistItem[]
): WishlistItem[] => {
  return [...wishlistItems].sort((a, b) => b.addedAt - a.addedAt);
};

export const calculateWishlistStats = (wishlistIds: string[], allProducts: Product[]) => {
  const products = getWishlistProducts(wishlistIds, allProducts);

  if (products.length === 0) {
    return {
      totalProducts: 0,
      averagePrice: 0,
      potentialSavings: 0,
    };
  }

  const totalPrice = products.reduce((sum, p) => sum + p.price, 0);
  const potentialSavings = products.reduce(
    (sum, p) => sum + (p.originalPrice - p.price),
    0
  );

  return {
    totalProducts: products.length,
    averagePrice: parseFloat((totalPrice / products.length).toFixed(2)),
    potentialSavings: parseFloat(potentialSavings.toFixed(2)),
  };
};
