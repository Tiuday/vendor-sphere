import type { Vendor, Product, CompareItem } from '../types';

export const MOCK_VENDORS: Vendor[] = [
  { id: '1', userId: 'u1', name: 'TechMart Solutions', slug: 'techmart', description: 'Premium electronics at unbeatable prices. Laptops, mobiles, accessories and more.', category: 'Electronics', logo: '', coverImage: '', rating: 4.8, totalOrders: 1240, isVerified: true, isOnline: true, productCount: 245, city: 'Bengaluru', state: 'Karnataka', responseTime: '~1h', createdAt: '2024-01-15T00:00:00Z' },
  { id: '2', userId: 'u2', name: 'SpiceCraft Kitchen', slug: 'spicecraft', description: 'Authentic Indian spices, masalas, and kitchen essentials sourced directly from farmers.', category: 'Food & Drinks', rating: 4.9, totalOrders: 3890, isVerified: true, isOnline: true, productCount: 87, city: 'Mumbai', state: 'Maharashtra', responseTime: '~2h', createdAt: '2024-02-01T00:00:00Z' },
  { id: '3', userId: 'u3', name: 'FashionForward', slug: 'fashionforward', description: 'Trendy women\'s fashion, ethnic wear, and accessories for every occasion.', category: 'Fashion', rating: 4.7, totalOrders: 2100, isVerified: true, isOnline: false, productCount: 412, city: 'Delhi', state: 'Delhi', responseTime: '~3h', createdAt: '2024-01-28T00:00:00Z' },
  { id: '4', userId: 'u4', name: 'GlowUp Beauty', slug: 'glowup', description: 'Cruelty-free skincare, makeup and wellness products for all skin types.', category: 'Beauty', rating: 4.6, totalOrders: 876, isVerified: false, isOnline: true, productCount: 156, city: 'Pune', state: 'Maharashtra', responseTime: '~4h', createdAt: '2024-03-10T00:00:00Z' },
  { id: '5', userId: 'u5', name: 'HomeNest Decor', slug: 'homenest', description: 'Handcrafted home décor, furniture, and living essentials for modern homes.', category: 'Home & Living', rating: 4.5, totalOrders: 540, isVerified: true, isOnline: false, productCount: 98, city: 'Jaipur', state: 'Rajasthan', responseTime: '~5h', createdAt: '2024-03-20T00:00:00Z' },
  { id: '6', userId: 'u6', name: 'VoltVibe Electronics', slug: 'voltvibe', description: 'Budget-friendly gadgets, smart home devices, and electronics for everyone.', category: 'Electronics', rating: 4.3, totalOrders: 690, isVerified: true, isOnline: true, productCount: 178, city: 'Hyderabad', state: 'Telangana', responseTime: '~2h', createdAt: '2024-02-14T00:00:00Z' },
];

export const MOCK_PRODUCTS: Product[] = [
  { id: 'p1', vendorId: '1', name: 'Wireless Pro Earbuds', description: 'Active noise cancellation, 30h battery, premium sound quality.', price: 2499, oldPrice: 4999, category: 'Electronics', images: [], stock: 45, tags: ['wireless', 'earbuds', 'ANC'], isActive: true, isFeatured: true, emoji: '🎧', createdAt: '2024-04-01T00:00:00Z' },
  { id: 'p2', vendorId: '2', name: 'Kashmiri Saffron (5g)', description: 'Pure A-grade Kashmiri saffron, hand-picked and lab certified.', price: 899, oldPrice: 1200, category: 'Food & Drinks', images: [], stock: 200, tags: ['saffron', 'organic', 'premium'], isActive: true, isFeatured: true, emoji: '🌸', createdAt: '2024-04-05T00:00:00Z' },
  { id: 'p3', vendorId: '3', name: 'Silk Banarasi Saree', description: 'Hand-woven pure silk saree with intricate zari work.', price: 8999, oldPrice: 12000, category: 'Fashion', images: [], stock: 15, tags: ['silk', 'saree', 'ethnic'], isActive: true, isFeatured: false, emoji: '👗', createdAt: '2024-04-10T00:00:00Z' },
  { id: 'p4', vendorId: '4', name: 'Vitamin C Glow Serum', description: '20% Vitamin C, hyaluronic acid, and niacinamide for radiant skin.', price: 799, oldPrice: 1200, category: 'Beauty', images: [], stock: 89, tags: ['vitamin c', 'serum', 'skincare'], isActive: true, isFeatured: true, emoji: '✨', createdAt: '2024-04-12T00:00:00Z' },
  { id: 'p5', vendorId: '5', name: 'Bamboo Shelf Organizer', description: 'Eco-friendly 3-tier bamboo organizer for home and office.', price: 1299, oldPrice: 1800, category: 'Home & Living', images: [], stock: 32, tags: ['bamboo', 'organizer', 'eco'], isActive: true, isFeatured: false, emoji: '🏠', createdAt: '2024-04-14T00:00:00Z' },
  { id: 'p6', vendorId: '6', name: 'Smart LED Bulb Pack', description: '9W RGB smart bulb, works with Alexa and Google Home, pack of 4.', price: 999, oldPrice: 1600, category: 'Electronics', images: [], stock: 120, tags: ['smart', 'LED', 'Alexa'], isActive: true, isFeatured: true, emoji: '💡', createdAt: '2024-04-15T00:00:00Z' },
  { id: 'p7', vendorId: '1', name: 'Mechanical Gaming Keyboard', description: 'RGB backlit, tactile blue switches, compact TKL layout.', price: 3299, oldPrice: 4500, category: 'Electronics', images: [], stock: 24, tags: ['gaming', 'keyboard', 'RGB'], isActive: true, isFeatured: false, emoji: '⌨️', createdAt: '2024-04-16T00:00:00Z' },
  { id: 'p8', vendorId: '2', name: 'Biryani Masala Kit', description: 'Complete biryani spice kit with 12 hand-ground spices.', price: 349, category: 'Food & Drinks', images: [], stock: 500, tags: ['biryani', 'masala', 'spice'], isActive: true, isFeatured: false, emoji: '🍛', createdAt: '2024-04-17T00:00:00Z' },
];

export const MOCK_COMPARE_ITEMS: CompareItem[] = [
  { productId: 'p1', name: 'Wireless Pro Earbuds', emoji: '🎧', vendorId: '1', vendorName: 'TechMart Solutions', price: 2499, oldPrice: 4999, rating: 4.8, warranty: '1 year', freeShipping: true, codAvailable: true, responseTime: '~1h', inStock: true, category: 'Electronics' },
  { productId: 'p6_alt', name: 'BudgetBuds X1', emoji: '🎵', vendorId: '6', vendorName: 'VoltVibe Electronics', price: 1299, rating: 4.2, warranty: '6 months', freeShipping: false, codAvailable: true, responseTime: '~2h', inStock: true, category: 'Electronics' },
];

export const VENDOR_EMOJIS: Record<string, string> = {
  Electronics: '⚡',
  'Food & Drinks': '🍕',
  Fashion: '👗',
  Beauty: '💄',
  'Home & Living': '🏡',
  Sports: '⚽',
  Books: '📚',
  Toys: '🎮',
  Health: '💊',
  Automotive: '🚗',
  Services: '🛠️',
};

export const STATS = [
  { label: 'Active Vendors', value: 12840, suffix: '+', icon: '🏪' },
  { label: 'Products Listed', value: 480000, suffix: '+', icon: '📦' },
  { label: 'Orders Fulfilled', value: 2100000, suffix: '+', icon: '✅' },
  { label: 'Happy Customers', value: 890000, suffix: '+', icon: '😊' },
];
