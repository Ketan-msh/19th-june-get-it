'use client';

import { create } from 'zustand';
import type { SortOption } from '@/types';

interface FilterStore {
  category: string;
  subcategory: string;
  priceRange: [number, number];
  sizes: string[];
  colors: string[];
  sort: SortOption;
  search: string;
  discount: number;
  setFilter: (key: string, value: any) => void;
  resetFilters: () => void;
}

const initialState = {
  category: 'all',
  subcategory: 'all',
  priceRange: [0, 5000] as [number, number],
  sizes: [] as string[],
  colors: [] as string[],
  sort: 'newest' as SortOption,
  search: '',
  discount: 0,
};

export const useFilterStore = create<FilterStore>()((set) => ({
  ...initialState,
  setFilter: (key, value) => set({ [key]: value } as any),
  resetFilters: () => set(initialState),
}));