'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, ShoppingBag, Menu, ChevronDown } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { useWishlistStore } from '@/stores/wishlistStore';

const menSubcategories = [
  { label: 'Shirts', href: '/men/shirts' },
  { label: 'T-Shirts', href: '/men/tshirts' },
  { label: 'Pants', href: '/men/pants' },
  { label: 'Shorts', href: '/men/shorts' },
  { label: 'Jackets', href: '/men/jackets' },
  { label: 'View All Men', href: '/men' },
];

const womenSubcategories = [
  { label: 'Kurtas', href: '/women/kurtas' },
  { label: 'Dresses', href: '/women/dresses' },
  { label: 'T-Shirts', href: '/women/tshirts' },
  { label: 'Pants', href: '/women/pants' },
  { label: 'Tops', href: '/women/tops' },
  { label: 'View All Women', href: '/women' },
];

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenMobile: () => void;
}

export function Navbar({ onOpenSearch, onOpenMobile }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const { totalItems, openCart } = useCartStore();
  const { items: wishlistItems } = useWishlistStore();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cartCount = totalItems();
  const wishlistCount = wishlistItems.length;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0F0714]/80 backdrop-blur-xl shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Left: Mobile menu + Logo */}
          <div className="flex items-center gap-4">
            <button onClick={onOpenMobile} className="md:hidden p-2 hover:bg-[#2D0A4E] rounded-lg transition-colors" aria-label="Open menu">
              <Menu size={22} />
            </button>
            <Link href="/" className="font-heading text-2xl md:text-3xl font-bold text-[#BF6FFF] tracking-tight">
              GET IT <span className="text-[#F5F0FF]">NEPAL</span>
            </Link>
          </div>

          {/* Center: Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm text-[#A89BBE] hover:text-[#BF6FFF] transition-colors">
              Home
            </Link>
            {/* Men Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('men')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 text-sm text-[#A89BBE] hover:text-[#BF6FFF] transition-colors">
                Men <ChevronDown size={14} />
              </button>
              <AnimatePresence>
                {activeDropdown === 'men' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute top-full left-0 mt-2 w-48 bg-[#1A0B2E] border border-[#5C1F8A] rounded-xl p-2 shadow-xl"
                  >
                    {menSubcategories.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-3 py-2 text-sm text-[#A89BBE] hover:text-[#BF6FFF] hover:bg-[#2D0A4E] rounded-lg transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {/* Women Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('women')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 text-sm text-[#A89BBE] hover:text-[#BF6FFF] transition-colors">
                Women <ChevronDown size={14} />
              </button>
              <AnimatePresence>
                {activeDropdown === 'women' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute top-full left-0 mt-2 w-48 bg-[#1A0B2E] border border-[#5C1F8A] rounded-xl p-2 shadow-xl"
                  >
                    {womenSubcategories.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-3 py-2 text-sm text-[#A89BBE] hover:text-[#BF6FFF] hover:bg-[#2D0A4E] rounded-lg transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <Link href="/shop" className="text-sm text-[#A89BBE] hover:text-[#BF6FFF] transition-colors">
              Sale
            </Link>
            <Link href="/about" className="text-sm text-[#A89BBE] hover:text-[#BF6FFF] transition-colors">
              About
            </Link>
          </nav>

          {/* Right: Icons */}
          <div className="flex items-center gap-2">
            <button onClick={onOpenSearch} className="p-2 hover:bg-[#2D0A4E] rounded-lg transition-colors" aria-label="Search">
              <Search size={20} />
            </button>
            <Link href="/wishlist" className="relative p-2 hover:bg-[#2D0A4E] rounded-lg transition-colors" aria-label="Wishlist">
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#E53935] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <button onClick={openCart} className="relative p-2 hover:bg-[#2D0A4E] rounded-lg transition-colors" aria-label="Cart">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#BF6FFF] text-[#0F0714] text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}