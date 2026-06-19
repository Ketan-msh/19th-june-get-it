'use client';

import { useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { ProductGrid } from '@/components/product/ProductGrid';
import { FilterSidebar } from '@/components/product/FilterSidebar';
import { FilterChips } from '@/components/product/FilterChips';
import { SortDropdown } from '@/components/product/SortDropdown';
import { getAllProducts, filterProducts, sortProducts } from '@/utils/products';
import { useFilterStore } from '@/stores/filterStore';
import type { ProductFilters } from '@/types';

export default function ShopPage() {
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const { category, subcategory, priceRange, sizes, colors, discount, sort, search } = useFilterStore();
  const allProducts = getAllProducts();

  const filters: ProductFilters = {
    category,
    subcategory,
    priceRange,
    sizes: sizes.length > 0 ? sizes : undefined,
    colors: colors.length > 0 ? colors : undefined,
    discount: discount || undefined,
  };

  let filtered = filterProducts(allProducts, filters);
  filtered = sortProducts(filtered, sort);

  return (
    <div className="min-h-screen pt-24 md:pt-28 pb-20 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-[#F5F0FF]">Shop All</h1>
            <p className="text-sm text-[#A89BBE] mt-1">Showing {filtered.length} products</p>
          </div>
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
          {/* Desktop Filter Sidebar */}
          <FilterSidebar />

          {/* Mobile Filter Sidebar */}
          {mobileFilterOpen && (
            <FilterSidebar isMobile onClose={() => setMobileFilterOpen(false)} />
          )}

          {/* Product Grid */}
          <div className="flex-1 min-w-0">
            <FilterChips />
            <ProductGrid products={filtered} />
          </div>
        </div>
      </div>
    </div>
  );
}