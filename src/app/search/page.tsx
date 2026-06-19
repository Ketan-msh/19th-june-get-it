'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Search, ArrowLeft } from 'lucide-react';
import { ProductGrid } from '@/components/product/ProductGrid';
import { getAllProducts } from '@/utils/products';

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';

  const allProducts = getAllProducts();
  const q = query.toLowerCase();
  const results = allProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.subcategory.toLowerCase().includes(q)
  );

  return (
    <>
      <div className="flex items-center gap-3 mb-6">
        <Link href="/" className="p-2 hover:bg-[#1A0B2E] rounded-lg transition-colors">
          <ArrowLeft size={20} className="text-[#A89BBE]" />
        </Link>
        <div className="flex-1">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A89BBE]" />
            <input
              type="text"
              defaultValue={query}
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#1A0B2E] border border-[#5C1F8A] text-[#F5F0FF] placeholder:text-[#A89BBE] focus:outline-none focus:border-[#BF6FFF]"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  const target = e.target as HTMLInputElement;
                  if (target.value.trim()) {
                    window.location.href = `/search?q=${encodeURIComponent(target.value)}`;
                  }
                }
              }}
            />
          </div>
        </div>
      </div>

      {query ? (
        <>
          <p className="text-sm text-[#A89BBE] mb-6">
            {results.length} result{results.length !== 1 ? 's' : ''} for &ldquo;<span className="text-[#F5F0FF]">{query}</span>&rdquo;
          </p>
          {results.length > 0 ? (
            <ProductGrid products={results} />
          ) : (
            <div className="text-center py-16">
              <Search size={48} className="mx-auto text-[#5C1F8A] mb-4" />
              <h2 className="font-heading text-2xl text-[#F5F0FF] mb-2">No results found</h2>
              <p className="text-[#A89BBE] mb-4">Try different keywords or browse our categories.</p>
              <div className="flex items-center justify-center gap-3">
                <Link href="/shop" className="px-4 py-2 bg-[#BF6FFF] text-[#0F0714] rounded-lg text-sm font-semibold">Browse All</Link>
                <Link href="/men" className="px-4 py-2 border border-[#BF6FFF] text-[#BF6FFF] rounded-lg text-sm">Men</Link>
                <Link href="/women" className="px-4 py-2 border border-[#BF6FFF] text-[#BF6FFF] rounded-lg text-sm">Women</Link>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-16">
          <Search size={48} className="mx-auto text-[#5C1F8A] mb-4" />
          <h2 className="font-heading text-2xl text-[#F5F0FF] mb-2">Search our store</h2>
          <p className="text-[#A89BBE]">Type above to find the perfect piece.</p>
        </div>
      )}
    </>
  );
}

function SearchFallback() {
  return (
    <div className="text-center py-16">
      <div className="skeleton-shimmer w-12 h-12 rounded-full mx-auto mb-4" />
      <div className="skeleton-shimmer h-6 w-48 mx-auto mb-2 rounded" />
      <div className="skeleton-shimmer h-4 w-64 mx-auto rounded" />
    </div>
  );
}

export default function SearchPage() {
  return (
    <div className="min-h-screen pt-24 md:pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <Suspense fallback={<SearchFallback />}>
          <SearchContent />
        </Suspense>
      </div>
    </div>
  );
}