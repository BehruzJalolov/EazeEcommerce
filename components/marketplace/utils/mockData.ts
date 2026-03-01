export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  image: string;
  images: string[];
  category: string;
  discount: number;
  stock: number;
  description: string;
  seller: string;
}

// Generate placeholder images using a reliable service
const generateImageUrl = (id: string, index: number = 0) => {
  const ids = ['001', '002', '003', '004', '005', '006', '007', '008', '009', '010'];
  const seed = `product-${id}-${index}`;
  return `https://images.unsplash.com/photo-${id}?w=400&h=400&fit=crop&q=80`;
};

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    price: 89.99,
    originalPrice: 129.99,
    rating: 4.8,
    reviews: 2341,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop&q=80',
    ],
    category: 'Electronics',
    discount: 31,
    stock: 45,
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
    seller: 'TechHub Store',
  },
  {
    id: '2',
    name: 'Smart Watch Pro',
    price: 199.99,
    originalPrice: 299.99,
    rating: 4.6,
    reviews: 1890,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=400&fit=crop&q=80',
    ],
    category: 'Electronics',
    discount: 33,
    stock: 28,
    description: 'Advanced fitness tracking smartwatch with heart rate monitor and GPS.',
    seller: 'WearTech',
  },
  {
    id: '3',
    name: 'Organic Cotton T-Shirt',
    price: 24.99,
    originalPrice: 49.99,
    rating: 4.4,
    reviews: 856,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1503341960993-fe2c36cef4c7?w=400&h=400&fit=crop&q=80',
    ],
    category: 'Fashion',
    discount: 50,
    stock: 120,
    description: 'Comfortable and sustainable organic cotton t-shirt available in multiple colors.',
    seller: 'EcoStyle',
  },
  {
    id: '4',
    name: 'Stainless Steel Water Bottle',
    price: 34.99,
    originalPrice: 59.99,
    rating: 4.7,
    reviews: 1234,
    image: 'https://images.unsplash.com/photo-1602143407151-7e36dd5f5914?w=400&h=400&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1602143407151-7e36dd5f5914?w=400&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop&q=80',
    ],
    category: 'Lifestyle',
    discount: 42,
    stock: 89,
    description: 'Double-walled vacuum insulated bottle keeps drinks hot for 12 hours or cold for 24 hours.',
    seller: 'HydroLife',
  },
  {
    id: '5',
    name: '4K Webcam',
    price: 79.99,
    originalPrice: 119.99,
    rating: 4.5,
    reviews: 567,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=400&h=400&fit=crop&q=80',
    ],
    category: 'Electronics',
    discount: 33,
    stock: 34,
    description: 'Professional 4K webcam with auto-focus and noise-canceling microphone.',
    seller: 'ProCam',
  },
  {
    id: '6',
    name: 'Yoga Mat Premium',
    price: 44.99,
    originalPrice: 79.99,
    rating: 4.6,
    reviews: 943,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&q=80',
    ],
    category: 'Sports',
    discount: 44,
    stock: 67,
    description: 'Non-slip eco-friendly yoga mat with carrying strap. Perfect for home and studio use.',
    seller: 'FitnessPro',
  },
  {
    id: '7',
    name: 'Portable SSD 1TB',
    price: 109.99,
    originalPrice: 179.99,
    rating: 4.8,
    reviews: 1567,
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&h=400&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=400&fit=crop&q=80',
    ],
    category: 'Electronics',
    discount: 39,
    stock: 52,
    description: 'Ultra-fast portable SSD with 1TB capacity and robust external casing.',
    seller: 'StorageTech',
  },
  {
    id: '8',
    name: 'Bamboo Cutting Board Set',
    price: 32.99,
    originalPrice: 59.99,
    rating: 4.3,
    reviews: 723,
    image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd77c47?w=400&h=400&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1599599810694-b5ac4dd77c47?w=400&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=400&h=400&fit=crop&q=80',
    ],
    category: 'Kitchen',
    discount: 45,
    stock: 95,
    description: '3-piece eco-friendly bamboo cutting board set with different sizes.',
    seller: 'KitchenEco',
  },
  {
    id: '9',
    name: 'Desk Lamp LED',
    price: 39.99,
    originalPrice: 69.99,
    rating: 4.7,
    reviews: 1102,
    image: 'https://images.unsplash.com/photo-1565636192335-14f88b7ce338?w=400&h=400&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1565636192335-14f88b7ce338?w=400&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1554380633-264c8ad344e8?w=400&h=400&fit=crop&q=80',
    ],
    category: 'Home & Office',
    discount: 43,
    stock: 78,
    description: 'Adjustable LED desk lamp with USB charging port and memory function.',
    seller: 'LightWorks',
  },
  {
    id: '10',
    name: 'Wireless Charger Pad',
    price: 29.99,
    originalPrice: 49.99,
    rating: 4.5,
    reviews: 891,
    image: 'https://images.unsplash.com/photo-1591290619762-f3e7c7ff1e1f?w=400&h=400&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1591290619762-f3e7c7ff1e1f?w=400&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop&q=80',
    ],
    category: 'Electronics',
    discount: 40,
    stock: 112,
    description: 'Fast wireless charging pad compatible with all QI-enabled devices.',
    seller: 'PowerTech',
  },
  {
    id: '11',
    name: 'Ergonomic Mouse',
    price: 44.99,
    originalPrice: 79.99,
    rating: 4.6,
    reviews: 1456,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1610945015860-d1cd5b95fab0?w=400&h=400&fit=crop&q=80',
    ],
    category: 'Electronics',
    discount: 44,
    stock: 56,
    description: 'Vertical ergonomic mouse with adjustable DPI and wireless connectivity.',
    seller: 'PeripheralPro',
  },
  {
    id: '12',
    name: 'Coffee Maker Brew',
    price: 64.99,
    originalPrice: 99.99,
    rating: 4.4,
    reviews: 678,
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=400&h=400&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=400&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=400&h=400&fit=crop&q=80',
    ],
    category: 'Kitchen',
    discount: 35,
    stock: 42,
    description: 'Programmable coffee maker with thermal carafe and brew strength control.',
    seller: 'CoffeeLiving',
  },
];

// Generate extended product list for pagination
export const generateProducts = (count: number): Product[] => {
  const products: Product[] = [];
  for (let i = 0; i < count; i++) {
    const baseProduct = PRODUCTS[i % PRODUCTS.length];
    products.push({
      ...baseProduct,
      id: `${baseProduct.id}-${Math.floor(i / PRODUCTS.length)}`,
    });
  }
  return products;
};

export const CATEGORIES = [
  { id: 'electronics', name: 'Electronics', icon: 'Laptop2' },
  { id: 'fashion', name: 'Fashion', icon: 'Shirt' },
  { id: 'sports', name: 'Sports', icon: 'Activity' },
  { id: 'home', name: 'Home & Office', icon: 'Home' },
  { id: 'kitchen', name: 'Kitchen', icon: 'UtensilsCrossed' },
  { id: 'lifestyle', name: 'Lifestyle', icon: 'Droplet' },
];

export const BANNERS = [
  {
    id: '1',
    title: 'Summer Sale',
    subtitle: 'Up to 50% off on selected items',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=1200&h=400&fit=crop&q=80',
    cta: 'Shop Now',
  },
  {
    id: '2',
    title: 'New Arrivals',
    subtitle: 'Check out our latest collection',
    image: 'https://images.unsplash.com/photo-1552062407-291816307e5e?w=1200&h=400&fit=crop&q=80',
    cta: 'Explore',
  },
  {
    id: '3',
    title: 'Tech Week',
    subtitle: 'Amazing deals on electronics',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=400&fit=crop&q=80',
    cta: 'View Deals',
  },
];
