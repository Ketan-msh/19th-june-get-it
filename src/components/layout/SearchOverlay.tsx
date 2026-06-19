'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { getAllProducts } from '@/utils/products';
import { formatPrice } from '@/utils/formatPrice';
import type { Product } from '@/types';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setQuery('');
      setResults([]);
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    if (query.trim().length < 1) {
      setResults([]);
      return;
    }
    const q = query.toLowerCase();
    const all = getAllProducts();
    const filtered = all.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q)
    );
    setResults(filtered.slice(0, 8));
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(query)}`;
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-[#0F0714]/95 backdrop-blur-xl z-[100] flex flex-col"
        >
          <div className="max-w-3xl mx-auto w-full px-4 pt-20">
            <form onSubmit={handleSubmit} className="relative">
              <Search size={24} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A89BBE]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products, categories, styles..."
                className="w-full bg-transparent border-b-2 border-[#5C1F8A] text-2xl md:text-3xl text-[#F5F0FF] py-4 pl-14 pr-12 focus:outline-none focus:border-[#BF6FFF] placeholder:text-[#5C1F8A]"
              />
              <button
                type="button"
                onClick={onClose}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 hover:text-[#BF6FFF] transition-colors"
                aria-label="Close search"
              >
                <X size={24} />
              </button>
            </form>

            {/* Results */}
            <div className="mt-8 space-y-4">
              {query.length > 0 && results.length === 0 && (
                <p className="text-center text-[#A89BBE] py-12">
                  No results found for &ldquo;{query}&rdquo;
                </p>
              )}
              {results.length > 0 && (
                <>
                  <p className="text-sm text-[#A89BBE]">
                    Showing top {results.length} results for &ldquo;{query}&rdquo;
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {results.map((product) => (
                      <Link
                        key={product.id}
                        href={`/product/${product.slug}`}
                        onClick={onClose}
                        className="flex items-center gap-4 p-3 rounded-xl hover:bg-[#1A0B2E] transition-colors group"
                      >
                        <div className="relative w-16 h-20 rounded-lg overflow-hidden shrink-0 bg-[#1A0B2E]">
                          <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#F5F0FF] group-hover:text-[#BF6FFF] transition-colors line-clamp-1">
                            {product.name}
                          </p>
                          <p className="text-xs text-[#A89BBE] capitalize">{product.category} • {product.subcategory}</p>
                          <p className="text-sm font-semibold text-[#BF6FFF] mt-0.5">{formatPrice(product.price)}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                  {results.length >= 8 && (
                    <div className="text-center pt-4">
                      <Link
                        href={`/search?q=${encodeURIComponent(query)}`}
                        onClick={onClose}
                        className="text-[#BF6FFF] hover:underline text-sm"
                      >
                        View all results →
                      </Link>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-3 hover:bg-[#1A0B2E] rounded-xl transition-colors"
            aria-label="Close search"
          >
            <X size={24} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}