'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { PriceDisplay } from '@/components/ui/PriceDisplay';
import { StarRating } from '@/components/ui/StarRating';
import { useWishlistStore } from '@/stores/wishlistStore';
import { useCartStore } from '@/stores/cartStore';
import { useToastStore } from '@/stores/toastStore';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { isWishlisted, toggle } = useWishlistStore();
  const { addItem, openCart } = useCartStore();
  const { addToast } = useToastStore();
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      size: product.sizes[0],
      color: product.colors[0],
      quantity: 1,
      image: product.images[0],
      slug: product.slug,
    });
    addToast(`${product.name} added to cart!`, 'success');
    openCart();
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(product.id);
    if (!wishlisted) {
      addToast(`${product.name} added to wishlist!`, 'success');
    }
  };

  const bestTag = product.tags.includes('bestseller')
    ? 'bestseller'
    : product.tags.includes('new')
    ? 'new'
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="group relative"
    >
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-[#1A0B2E] mb-3">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
          {bestTag && (
            <div className="absolute top-2 left-2 z-10">
              <Badge variant={bestTag}>{bestTag === 'bestseller' ? 'BESTSELLER' : 'NEW'}</Badge>
            </div>
          )}
          {product.discount > 0 && (
            <div className="absolute top-2 right-2 z-10">
              <Badge variant="discount">-{product.discount}%</Badge>
            </div>
          )}
          {/* Wishlist button */}
          <button
            onClick={handleWishlist}
            className="absolute top-2 right-2 z-20 p-2 rounded-full bg-black/40 backdrop-blur-sm hover:bg-black/60 transition-all opacity-0 group-hover:opacity-100"
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart
              size={18}
              className={wishlisted ? 'fill-[#E53935] text-[#E53935]' : 'text-white'}
            />
          </button>
          {/* Add to cart overlay */}
          <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={handleAddToCart}
              className="w-full bg-[#BF6FFF] text-[#0F0714] py-2.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#D49FFF] transition-colors"
            >
              <ShoppingBag size={16} />
              Add to Cart
            </button>
          </div>
        </div>
        <div>
          <p className="text-xs text-[#A89BBE] uppercase tracking-wider mb-1 font-mono">
            {product.category} • {product.subcategory}
          </p>
          <h3 className="font-medium text-[#F5F0FF] text-sm mb-1 line-clamp-1">{product.name}</h3>
          <StarRating rating={product.rating} reviews={product.reviews} size={12} />
          <div className="mt-1.5">
            <PriceDisplay price={product.price} originalPrice={product.originalPrice} discount={product.discount} size="sm" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}