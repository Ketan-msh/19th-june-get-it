'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface WishlistStore {
  items: string[];
  toggle: (id: string) => void;
  isWishlisted: (id: string) => boolean;
  remove: (id: string) => void;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      toggle: (id) => {
        const items = get().items;
        if (items.includes(id)) {
          set({ items: items.filter((i) => i !== id) });
        } else {
          set({ items: [...items, id] });
        }
      },
      isWishlisted: (id) => get().items.includes(id),
      remove: (id) => set({ items: get().items.filter((i) => i !== id) }),
    }),
    { name: 'get-it-nepal-wishlist' }
  )
);