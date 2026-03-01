import { Product } from './mockData';
import { CartItem } from './storage';

export interface CartItemWithProduct extends CartItem {
  product: Product;
}

export const calculateCartTotal = (items: CartItemWithProduct[]): number => {
  return items.reduce((total, item) => total + item.product.price * item.quantity, 0);
};

export const calculateCartItemsCount = (items: CartItem[]): number => {
  return items.reduce((count, item) => count + item.quantity, 0);
};

export const calculateDiscountedPrice = (originalPrice: number, discount: number): number => {
  return parseFloat((originalPrice - (originalPrice * discount) / 100).toFixed(2));
};

export const calculateOriginalPrice = (discountedPrice: number, discount: number): number => {
  return parseFloat((discountedPrice / (1 - discount / 100)).toFixed(2));
};

export const calculateTotalDiscount = (items: CartItemWithProduct[]): number => {
  return items.reduce(
    (total, item) =>
      total + (item.product.originalPrice - item.product.price) * item.quantity,
    0
  );
};

export const calculateSavings = (items: CartItemWithProduct[]): string => {
  const savings = calculateTotalDiscount(items);
  return `$${savings.toFixed(2)}`;
};

export const formatPrice = (price: number): string => {
  return `$${price.toFixed(2)}`;
};

export const getMergedCartItems = (
  cartItems: CartItem[],
  allProducts: Product[]
): CartItemWithProduct[] => {
  return cartItems
    .map(cartItem => {
      const product = allProducts.find(p => p.id === cartItem.id);
      if (!product) return null;
      return {
        ...cartItem,
        product,
      };
    })
    .filter((item): item is CartItemWithProduct => item !== null);
};

export const validateCartQuantity = (quantity: number, stock: number): boolean => {
  return quantity > 0 && quantity <= stock;
};
