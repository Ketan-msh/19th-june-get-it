'use client';

import { useFilterStore } from '@/stores/filterStore';
import type { SortOption } from '@/types';

const options: { value: SortOption; label: string }[] = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'bestseller', label: 'Bestseller' },
  { value: 'rating', label: 'Rating' },
];

export function SortDropdown() {
  const { sort, setFilter } = useFilterStore();

  return (
    <select
      value={sort}
      onChange={(e) => setFilter('sort', e.target.value)}
      className="bg-[#1A0B2E] border border-[#5C1F8A] rounded-lg px-3 py-2 text-sm text-[#F5F0FF] focus:outline-none focus:border-[#BF6FFF] appearance-none cursor-pointer"
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}