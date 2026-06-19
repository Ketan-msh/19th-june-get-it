'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { ChevronRight, SlidersHorizontal } from 'lucide-react';
import { ProductGrid } from '@/components/product/ProductGrid';
import { FilterSidebar } from '@/components/product/FilterSidebar';
import { FilterChips } from '@/components/product/FilterChips';
import { SortDropdown } from '@/components/product/SortDropdown';
import { getProductsBySubcategory, filterProducts, sortProducts } from '@/utils/products';
import { useFilterStore } from '@/stores/filterStore';
import type { ProductFilters } from '@/types';

const subcategoryLabels: Record<string, string> = {
  kurtas: "Women's Kurtas",
  dresses: "Women's Dresses",
  tshirts: "Women's T-Shirts",
  pants: "Women's Pants",
  tops: "Women's Tops",
};

export default function WomenSubcategoryPage() {
  const params = useParams();
  const subcategory = params.subcategory as string;
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const { priceRange, sizes, colors, discount, sort } = useFilterStore();

  const products = getProductsBySubcategory('women', subcategory);
  const filters: ProductFilters = {
    category: 'women',
    subcategory,
    priceRange,
    sizes: sizes.length > 0 ? sizes : undefined,
    colors: colors.length > 0 ? colors : undefined,
    discount: discount || undefined,
  };

  let filtered = filterProducts(products, filters);
  filtered = sortProducts(filtered, sort);

  const label = subcategoryLabels[subcategory] || `Women's ${subcategory.charAt(0).toUpperCase() + subcategory.slice(1)}`;

  const subcategories = [
    { label: 'Kurtas', href: '/women/kurtas' },
    { label: 'Dresses', href: '/women/dresses' },
    { label: 'T-Shirts', href: '/women/tshirts' },
    { label: 'Pants', href: '/women/pants' },
    { label: 'Tops', href: '/women/tops' },
  ];

  return (
    <div className="min-h-screen pt-24 md:pt-28 pb-20 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-[#A89BBE] mb-6">
          <Link href="/" className="hover:text-[#BF6FFF]">Home</Link>
          <ChevronRight size={14} />
          <Link href="/women" className="hover:text-[#BF6FFF]">Women</Link>
          <ChevronRight size={14} />
          <span className="text-[#F5F0FF] capitalize">{subcategory}</span>
        </nav>

        <h1 className="font-heading text-3xl md:text-4xl font-bold text-[#F5F0FF] mb-6">{label}</h1>

        {/* Subcategory Pills */}
        <div className="flex overflow-x-auto gap-3 pb-2 mb-8">
          {subcategories.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className={`shrink-0 px-5 py-2.5 rounded-full text-sm transition-all whitespace-nowrap ${
                cat.href === `/women/${subcategory}`
                  ? 'bg-[#BF6FFF] text-[#0F0714] font-semibold'
                  : 'bg-[#1A0B2E] border border-[#5C1F8A] text-[#F5F0FF] hover:border-[#BF6FFF]'
              }`}
            >
              {cat.label}
            </Link>
          ))}
        </div>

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