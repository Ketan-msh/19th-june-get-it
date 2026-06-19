'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight } from 'lucide-react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { label: 'Home', href: '/' },
  { label: 'Shop All', href: '/shop' },
  { label: 'Men', href: '/men' },
  { label: 'Women', href: '/women' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const menLinks = [
  { label: 'Shirts', href: '/men/shirts' },
  { label: 'T-Shirts', href: '/men/tshirts' },
  { label: 'Pants', href: '/men/pants' },
  { label: 'Shorts', href: '/men/shorts' },
  { label: 'Jackets', href: '/men/jackets' },
];

const womenLinks = [
  { label: 'Kurtas', href: '/women/kurtas' },
  { label: 'Dresses', href: '/women/dresses' },
  { label: 'T-Shirts', href: '/women/tshirts' },
  { label: 'Pants', href: '/women/pants' },
  { label: 'Tops', href: '/women/tops' },
];

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-[80]"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 left-0 bottom-0 w-[300px] bg-[#1A0B2E] z-[90] p-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-8">
              <span className="font-heading text-xl font-bold text-[#BF6FFF]">GET IT NEPAL</span>
              <button onClick={onClose} className="p-2 hover:bg-[#2D0A4E] rounded-lg transition-colors" aria-label="Close menu">
                <X size={20} />
              </button>
            </div>

            <nav className="space-y-6">
              <div>
                <p className="text-xs text-[#A89BBE] uppercase tracking-wider mb-3 font-mono">Navigation</p>
                <div className="space-y-1">
                  {menuItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className="flex items-center justify-between px-3 py-2.5 text-[#F5F0FF] hover:bg-[#2D0A4E] rounded-lg transition-colors"
                    >
                      {item.label}
                      <ChevronRight size={16} className="text-[#A89BBE]" />
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs text-[#A89BBE] uppercase tracking-wider mb-3 font-mono">Men</p>
                <div className="space-y-1">
                  {menLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className="block px-3 py-2 text-sm text-[#A89BBE] hover:text-[#BF6FFF] hover:bg-[#2D0A4E] rounded-lg transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs text-[#A89BBE] uppercase tracking-wider mb-3 font-mono">Women</p>
                <div className="space-y-1">
                  {womenLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className="block px-3 py-2 text-sm text-[#A89BBE] hover:text-[#BF6FFF] hover:bg-[#2D0A4E] rounded-lg transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}