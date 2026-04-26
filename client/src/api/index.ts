import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      useAuthStore.getState().logout();
    }
    return Promise.reject(err);
  }
);

// Auth
export const authApi = {
  login: (email: string, password: string, role?: string) =>
    api.post('/auth/login', { email, password, role }),
  register: (data: object) => api.post('/auth/register', data),
  me: () => api.get('/auth/me'),
  logout: () => api.post('/auth/logout'),
};

// Vendors
export const vendorsApi = {
  list: (params?: object) => api.get('/vendors', { params }),
  get: (id: string) => api.get(`/vendors/${id}`),
  create: (data: object) => api.post('/vendors', data),
  update: (id: string, data: object) => api.put(`/vendors/${id}`, data),
  products: (id: string, params?: object) => api.get(`/vendors/${id}/products`, { params }),
  reviews: (id: string) => api.get(`/vendors/${id}/reviews`),
};

// Products
export const productsApi = {
  list: (params?: object) => api.get('/products', { params }),
  get: (id: string) => api.get(`/products/${id}`),
  create: (data: object) => api.post('/products', data),
  update: (id: string, data: object) => api.put(`/products/${id}`, data),
  delete: (id: string) => api.delete(`/products/${id}`),
  compare: (ids: string[]) => api.get('/compare', { params: { ids: ids.join(',') } }),
};

// Orders
export const ordersApi = {
  list: () => api.get('/orders'),
  create: (data: object) => api.post('/orders', data),
  updateStatus: (id: string, status: string) => api.put(`/orders/${id}/status`, { status }),
};

// Reviews
export const reviewsApi = {
  create: (data: object) => api.post('/reviews', data),
  list: (vendorId: string) => api.get(`/reviews/${vendorId}`),
};

// Messages
export const messagesApi = {
  conversations: () => api.get('/conversations'),
  getConversation: (id: string) => api.get(`/conversations/${id}/messages`),
  createConversation: (vendorId: string) => api.post('/conversations', { vendorId }),
};

// Ads
export const adsApi = {
  list: () => api.get('/ads'),
};
