import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CompareItem } from '../types';
import toast from 'react-hot-toast';

interface CompareState {
  items: CompareItem[];
  addItem: (item: CompareItem) => void;
  removeItem: (productId: string) => void;
  clearAll: () => void;
  getBestValue: () => CompareItem | null;
  getScore: (item: CompareItem) => number;
}

function scoreItem(item: CompareItem): number {
  let score = 0;
  score += item.rating * 0.6;
  if (item.freeShipping) score += 1;
  if (item.codAvailable) score += 0.5;
  if (item.inStock) score += 1;
  const responseHours = parseInt(item.responseTime) || 24;
  score += Math.max(0, (24 - responseHours) / 24) * 0.5;
  return score;
}

export const useCompareStore = create<CompareState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        const { items } = get();
        if (items.length >= 3) {
          toast.error('Maximum 3 products can be compared');
          return;
        }
        if (items.find((i) => i.productId === item.productId)) {
          toast.error('Product already in comparison');
          return;
        }
        set({ items: [...items, item] });
        toast.success('Added to comparison');
      },
      removeItem: (productId) => set((s) => ({ items: s.items.filter((i) => i.productId !== productId) })),
      clearAll: () => set({ items: [] }),
      getBestValue: () => {
        const { items } = get();
        if (items.length === 0) return null;
        const minPrice = Math.min(...items.map((i) => i.price));
        return items.reduce((best, item) => {
          const s = scoreItem(item) + (item.price === minPrice ? 3 : 0);
          const bS = scoreItem(best) + (best.price === minPrice ? 3 : 0);
          return s > bS ? item : best;
        }, items[0]);
      },
      getScore: scoreItem,
    }),
    { name: 'vs-compare' }
  )
);
