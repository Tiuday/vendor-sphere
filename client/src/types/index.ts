export type Role = 'CUSTOMER' | 'VENDOR' | 'ADMIN';
export type OrderStatus = 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
export type AdType = 'BANNER' | 'SIDEBAR' | 'INLINE' | 'VIDEO' | 'SPONSORED';

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  avatar?: string;
  createdAt: string;
}

export interface Vendor {
  id: string;
  userId: string;
  name: string;
  slug: string;
  description?: string;
  category: string;
  logo?: string;
  coverImage?: string;
  gstNumber?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  rating: number;
  totalOrders: number;
  isVerified: boolean;
  isOnline: boolean;
  responseTime?: string;
  productCount?: number;
  createdAt: string;
}

export interface Product {
  id: string;
  vendorId: string;
  vendor?: Vendor;
  name: string;
  description?: string;
  price: number;
  oldPrice?: number;
  category: string;
  images: string[];
  stock: number;
  tags: string[];
  isActive: boolean;
  isFeatured: boolean;
  emoji?: string;
  createdAt: string;
}

export interface Order {
  id: string;
  customerId: string;
  vendorId: string;
  vendor?: Vendor;
  status: OrderStatus;
  total: number;
  address: string;
  items: OrderItem[];
  createdAt: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  product?: Product;
  qty: number;
  price: number;
}

export interface Review {
  id: string;
  vendorId: string;
  userId: string;
  user?: User;
  rating: number;
  comment?: string;
  createdAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  isRead: boolean;
  createdAt: string;
}

export interface Conversation {
  id: string;
  userId: string;
  vendorId: string;
  vendor?: Vendor;
  user?: User;
  messages?: Message[];
  lastMessage?: Message;
  createdAt: string;
}

export interface Ad {
  id: string;
  type: AdType;
  imageUrl?: string;
  title?: string;
  ctaText?: string;
  ctaUrl?: string;
  isActive: boolean;
}

export interface CompareItem {
  productId: string;
  name: string;
  emoji: string;
  vendorId: string;
  vendorName: string;
  price: number;
  oldPrice?: number;
  rating: number;
  warranty: string;
  freeShipping: boolean;
  codAvailable: boolean;
  responseTime: string;
  inStock: boolean;
  category: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  total?: number;
  page?: number;
  pages?: number;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export const CATEGORIES = [
  { label: 'All', emoji: '🌟' },
  { label: 'Electronics', emoji: '⚡' },
  { label: 'Fashion', emoji: '👗' },
  { label: 'Food & Drinks', emoji: '🍕' },
  { label: 'Beauty', emoji: '💄' },
  { label: 'Home & Living', emoji: '🏡' },
  { label: 'Sports', emoji: '⚽' },
  { label: 'Books', emoji: '📚' },
  { label: 'Toys', emoji: '🎮' },
  { label: 'Health', emoji: '💊' },
  { label: 'Automotive', emoji: '🚗' },
  { label: 'Services', emoji: '🛠️' },
] as const;

export type Category = typeof CATEGORIES[number]['label'];
