'use client';

import { X } from 'lucide-react';
import { useFilterStore } from '@/stores/filterStore';

export function FilterChips() {
  const { category, subcategory, sizes, colors, discount, setFilter } = useFilterStore();
  const chips: { label: string; onRemove: () => void }[] = [];

  if (category !== 'all') {
    chips.push({ label: `Category: ${category}`, onRemove: () => setFilter('category', 'all') });
  }
  if (subcategory !== 'all') {
    chips.push({ label: `Sub: ${subcategory}`, onRemove: () => setFilter('subcategory', 'all') });
  }
  sizes.forEach((s) => {
    chips.push({
      label: `Size: ${s}`,
      onRemove: () => setFilter('sizes', sizes.filter((x) => x !== s)),
    });
  });
  colors.forEach((c) => {
    chips.push({
      label: `Color: ${c}`,
      onRemove: () => setFilter('colors', colors.filter((x) => x !== c)),
    });
  });
  if (discount > 0) {
    chips.push({ label: `${discount}%+ off`, onRemove: () => setFilter('discount', 0) });
  }

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {chips.map((chip, i) => (
        <span
          key={i}
          className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#1A0B2E] border border-[#5C1F8A] rounded-full text-xs text-[#F5F0FF]"
        >
          {chip.label}
          <button onClick={chip.onRemove} className="hover:text-[#BF6FFF] transition-colors">
            <X size={12} />
          </button>
        </span>
      ))}
    </div>
  );
}