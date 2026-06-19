'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { HeroSection } from '@/components/sections/HeroSection';
import { CategoryTiles } from '@/components/sections/CategoryTiles';
import { SaleBanner } from '@/components/sections/SaleBanner';
import { TrustSignals } from '@/components/sections/TrustSignals';
import { Newsletter } from '@/components/sections/Newsletter';
import { ProductCard } from '@/components/product/ProductCard';
import { getFeaturedProducts, getProductsByCategory } from '@/utils/products';

export default function HomePage() {
  const featured = getFeaturedProducts();
  const womenProducts = getProductsByCategory('women').slice(0, 8);

  const menSubcategories = [
    { label: 'Shirts', href: '/men/shirts' },
    { label: 'T-Shirts', href: '/men/tshirts' },
    { label: 'Pants', href: '/men/pants' },
    { label: 'Shorts', href: '/men/shorts' },
    { label: 'Jackets', href: '/men/jackets' },
  ];

  return (
    <div>
      <HeroSection />
      <CategoryTiles />

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#F5F0FF] mb-8">
          Trending Right Now
        </h2>
        <div className="flex overflow-x-auto gap-4 pb-4 -mx-4 px-4 snap-x snap-mandatory scrollbar-none">
          {featured.slice(0, 8).map((product, i) => (
            <div key={product.id} className="min-w-[250px] md:min-w-[280px] snap-start">
              <ProductCard product={product} index={i} />
            </div>
          ))}
        </div>
      </section>

      {/* Men Subcategories Strip */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#F5F0FF] mb-6">
          For Him
        </h2>
        <div className="flex overflow-x-auto gap-3 pb-2">
          {menSubcategories.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className="shrink-0 px-5 py-2.5 bg-[#1A0B2E] border border-[#5C1F8A] rounded-full text-sm text-[#F5F0FF] hover:border-[#BF6FFF] hover:bg-[#2D0A4E] transition-all whitespace-nowrap"
            >
              {cat.label}
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals - Women */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#F5F0FF] mb-8">
          New for Her
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {womenProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/women"
            className="inline-block px-6 py-3 border-2 border-[#BF6FFF] text-[#BF6FFF] rounded-xl font-semibold hover:bg-[#BF6FFF]/10 transition-colors"
          >
            View All Women
          </Link>
        </div>
      </section>

      <SaleBanner />
      <TrustSignals />
      <Newsletter />
    </div>
  );
}