'use client';

import { useState } from 'react';
import Link from 'next/link';
import { SlidersHorizontal } from 'lucide-react';
import { ProductGrid } from '@/components/product/ProductGrid';
import { FilterSidebar } from '@/components/product/FilterSidebar';
import { FilterChips } from '@/components/product/FilterChips';
import { SortDropdown } from '@/components/product/SortDropdown';
import { getProductsByCategory, filterProducts, sortProducts } from '@/utils/products';
import { useFilterStore } from '@/stores/filterStore';
import type { ProductFilters } from '@/types';

export default function WomenPage() {
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const { subcategory, priceRange, sizes, colors, discount, sort } = useFilterStore();
  const womenProducts = getProductsByCategory('women');

  const filters: ProductFilters = {
    category: 'women',
    subcategory,
    priceRange,
    sizes: sizes.length > 0 ? sizes : undefined,
    colors: colors.length > 0 ? colors : undefined,
    discount: discount || undefined,
  };

  let filtered = filterProducts(womenProducts, filters);
  filtered = sortProducts(filtered, sort);

  const subcategories = [
    { label: 'Kurtas', href: '/women/kurtas' },
    { label: 'Dresses', href: '/women/dresses' },
    { label: 'T-Shirts', href: '/women/tshirts' },
    { label: 'Pants', href: '/women/pants' },
    { label: 'Tops', href: '/women/tops' },
  ];

  return (
    <div className="min-h-screen pt-24 md:pt-28 pb-20 md:pb-10">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-[#5C1F8A] to-[#1A0B2E] py-12 md:py-20 mb-8">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-[#F5F0FF] mb-2">Women</h1>
          <p className="text-xl text-[#A89BBE]">Wear Your Story</p>
        </div>
      </div>

      {/* Subcategory Pills */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-8">
        <div className="flex overflow-x-auto gap-3 pb-2">
          {subcategories.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className="shrink-0 px-5 py-2.5 bg-[#1A0B2E] border border-[#5C1F8A] rounded-full text-sm text-[#F5F0FF] hover:border-[#BF6FFF] hover:bg-[#2D0A4E] transition-all whitespace-nowrap"
            >
              {cat.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-[#A89BBE]">Showing {filtered.length} products</p>
          <div className="flex items-center gap-3">
            <SortDropdown />
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="md:hidden flex items-center gap-2 px-4 py-2 bg-[#1A0B2E] border border-[#5C1F8A] rounded-lg text-sm"
            >
              <SlidersHorizontal size={16} />
              Filters
            </button>
          </div>
        </div>

        <div className="flex gap-8">
          <FilterSidebar category="women" />
          {mobileFilterOpen && (
            <FilterSidebar category="women" isMobile onClose={() => setMobileFilterOpen(false)} />
          )}
          <div className="flex-1 min-w-0">
            <FilterChips />
            <ProductGrid products={filtered} />
          </div>
        </div>
      </div>
    </div>
  );
}