export interface CartItem {
  id: string;
  quantity: number;
}

const CART_KEY = 'marketplace-cart';
const WISHLIST_KEY = 'marketplace-wishlist';
const THEME_KEY = 'marketplace-theme';

// Cart Management
export const getCart = (): CartItem[] => {
  if (typeof window === 'undefined') return [];
  try {
    const cart = localStorage.getItem(CART_KEY);
    return cart ? JSON.parse(cart) : [];
  } catch {
    return [];
  }
};

export const setCart = (items: CartItem[]): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  } catch (e) {
    console.warn('Failed to save cart', e);
  }
};

export const addToCart = (productId: string, quantity: number = 1): CartItem[] => {
  const cart = getCart();
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ id: productId, quantity });
  }

  setCart(cart);
  return cart;
};

export const removeFromCart = (productId: string): CartItem[] => {
  const cart = getCart().filter(item => item.id !== productId);
  setCart(cart);
  return cart;
};

export const updateCartQuantity = (productId: string, quantity: number): CartItem[] => {
  const cart = getCart();
  const item = cart.find(item => item.id === productId);

  if (item) {
    if (quantity <= 0) {
      return removeFromCart(productId);
    }
    item.quantity = quantity;
    setCart(cart);
  }

  return cart;
};

export const clearCart = (): void => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(CART_KEY);
};

// Wishlist Management
export const getWishlist = (): string[] => {
  if (typeof window === 'undefined') return [];
  try {
    const wishlist = localStorage.getItem(WISHLIST_KEY);
    return wishlist ? JSON.parse(wishlist) : [];
  } catch {
    return [];
  }
};

export const setWishlist = (items: string[]): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(items));
  } catch (e) {
    console.warn('Failed to save wishlist', e);
  }
};

export const addToWishlist = (productId: string): string[] => {
  const wishlist = getWishlist();
  if (!wishlist.includes(productId)) {
    wishlist.push(productId);
    setWishlist(wishlist);
  }
  return wishlist;
};

export const removeFromWishlist = (productId: string): string[] => {
  const wishlist = getWishlist().filter(id => id !== productId);
  setWishlist(wishlist);
  return wishlist;
};

export const toggleWishlist = (productId: string): string[] => {
  const wishlist = getWishlist();
  if (wishlist.includes(productId)) {
    return removeFromWishlist(productId);
  } else {
    return addToWishlist(productId);
  }
};

export const isInWishlist = (productId: string): boolean => {
  return getWishlist().includes(productId);
};

// Theme Management
export const getTheme = (): 'light' | 'dark' => {
  if (typeof window === 'undefined') return 'light';
  try {
    const theme = localStorage.getItem(THEME_KEY);
    return (theme as 'light' | 'dark') || 'light';
  } catch {
    return 'light';
  }
};

export const setTheme = (theme: 'light' | 'dark'): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(THEME_KEY, theme);
    const html = document.documentElement;
    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  } catch (e) {
    console.warn('Failed to save theme', e);
  }
};

export const toggleTheme = (): 'light' | 'dark' => {
  const currentTheme = getTheme();
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  setTheme(newTheme);
  return newTheme;
};

export const initializeTheme = (): void => {
  if (typeof window === 'undefined') return;
  const theme = getTheme();
  setTheme(theme);
};
