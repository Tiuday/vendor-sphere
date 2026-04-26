import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import toast from 'react-hot-toast';

interface WishlistState {
  vendorIds: string[];
  productIds: string[];
  toggleVendor: (id: string) => void;
  toggleProduct: (id: string) => void;
  isVendorSaved: (id: string) => boolean;
  isProductSaved: (id: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      vendorIds: [],
      productIds: [],
      toggleVendor: (id) => {
        const { vendorIds } = get();
        if (vendorIds.includes(id)) {
          set({ vendorIds: vendorIds.filter((v) => v !== id) });
          toast('Removed from wishlist');
        } else {
          set({ vendorIds: [...vendorIds, id] });
          toast.success('Saved to wishlist');
        }
      },
      toggleProduct: (id) => {
        const { productIds } = get();
        if (productIds.includes(id)) {
          set({ productIds: productIds.filter((p) => p !== id) });
          toast('Removed from wishlist');
        } else {
          set({ productIds: [...productIds, id] });
          toast.success('Saved to wishlist');
        }
      },
      isVendorSaved: (id) => get().vendorIds.includes(id),
      isProductSaved: (id) => get().productIds.includes(id),
    }),
    { name: 'vs-wishlist' }
  )
);
