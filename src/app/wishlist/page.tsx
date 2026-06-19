'use client';

import Link from 'next/link';
import { Heart, ShoppingBag } from 'lucide-react';
import { ProductCard } from '@/components/product/ProductCard';
import { Button } from '@/components/ui/Button';
import { getAllProducts } from '@/utils/products';
import { useWishlistStore } from '@/stores/wishlistStore';

export default function WishlistPage() {
  const { items: wishlistIds } = useWishlistStore();
  const allProducts = getAllProducts();
  const wishlistProducts = allProducts.filter((p) => wishlistIds.includes(p.id));

  if (wishlistProducts.length === 0) {
    return (
      <div className="min-h-screen pt-28 pb-20 flex items-center justify-center">
        <div className="text-center">
          <Heart size={64} className="mx-auto text-[#5C1F8A] mb-4" />
          <h1 className="font-heading text-3xl text-[#F5F0FF] mb-2">No saved items yet</h1>
          <p className="text-[#A89BBE] mb-6">Save your favorite pieces and they'll show up here.</p>
          <Link href="/shop">
            <Button>Explore Products</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 md:pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center gap-3 mb-8">
          <Heart size={24} className="text-[#BF6FFF]" />
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-[#F5F0FF]">
            My Wishlist ({wishlistProducts.length})
          </h1>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {wishlistProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}