'use client';

import Link from 'next/link';
import { Home, Heart, ShoppingBag, Search } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { useWishlistStore } from '@/stores/wishlistStore';

interface MobileBottomBarProps {
  onOpenSearch: () => void;
}

export function MobileBottomBar({ onOpenSearch }: MobileBottomBarProps) {
  const { totalItems, openCart } = useCartStore();
  const { items: wishlistItems } = useWishlistStore();

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[#1A0B2E] border-t border-[#5C1F8A]/30 z-50 px-4 py-2">
      <div className="flex items-center justify-around">
        <Link href="/" className="flex flex-col items-center gap-0.5 p-2 text-[#A89BBE] hover:text-[#BF6FFF] transition-colors">
          <Home size={20} />
          <span className="text-[10px]">Home</span>
        </Link>
        <button onClick={onOpenSearch} className="flex flex-col items-center gap-0.5 p-2 text-[#A89BBE] hover:text-[#BF6FFF] transition-colors">
          <Search size={20} />
          <span className="text-[10px]">Search</span>
        </button>
        <Link href="/wishlist" className="relative flex flex-col items-center gap-0.5 p-2 text-[#A89BBE] hover:text-[#BF6FFF] transition-colors">
          <Heart size={20} />
          <span className="text-[10px]">Wishlist</span>
          {wishlistItems.length > 0 && (
            <span className="absolute -top-0.5 right-0 w-4 h-4 bg-[#E53935] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {wishlistItems.length}
            </span>
          )}
        </Link>
        <button onClick={openCart} className="relative flex flex-col items-center gap-0.5 p-2 text-[#A89BBE] hover:text-[#BF6FFF] transition-colors">
          <ShoppingBag size={20} />
          <span className="text-[10px]">Cart</span>
          {totalItems() > 0 && (
            <span className="absolute -top-0.5 right-0 w-4 h-4 bg-[#BF6FFF] text-[#0F0714] text-[10px] font-bold rounded-full flex items-center justify-center">
              {totalItems()}
            </span>
          )}
        </button>
      </div>
    </div>
  );
}