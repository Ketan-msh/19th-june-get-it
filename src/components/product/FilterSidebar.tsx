'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { useFilterStore } from '@/stores/filterStore';
import { getSubcategories } from '@/utils/products';
import { ColorSwatch } from '@/components/ui/ColorSwatch';
import { Button } from '@/components/ui/Button';

const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const allColors = ['Black', 'White', 'Navy', 'Grey', 'Olive', 'Beige', 'Red', 'Blue', 'Green', 'Pink', 'Lavender', 'Maroon', 'Indigo', 'Khaki'];
const discountOptions = [10, 20, 30];

interface FilterSidebarProps {
  category?: string;
  isMobile?: boolean;
  onClose?: () => void;
}

export function FilterSidebar({ category: initialCategory, isMobile, onClose }: FilterSidebarProps) {
  const { category, subcategory, sizes: selectedSizes, colors: selectedColors, discount, sort, setFilter, resetFilters } = useFilterStore();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    category: true,
    subcategory: true,
    size: true,
    color: true,
    discount: false,
  });

  const toggleExpanded = (key: string) => setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));

  const subcategories = getSubcategories(category !== 'all' ? category : initialCategory || 'men');

  const handleCategoryChange = (cat: string) => {
    setFilter('category', cat);
    setFilter('subcategory', 'all');
  };

  const toggleSize = (size: string) => {
    const newSizes = selectedSizes.includes(size)
      ? selectedSizes.filter((s) => s !== size)
      : [...selectedSizes, size];
    setFilter('sizes', newSizes);
  };

  const toggleColor = (color: string) => {
    const newColors = selectedColors.includes(color)
      ? selectedColors.filter((c) => c !== color)
      : [...selectedColors, color];
    setFilter('colors', newColors);
  };

  const content = (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={18} className="text-[#BF6FFF]" />
          <h3 className="font-heading text-lg text-[#F5F0FF]">Filters</h3>
        </div>
        <button onClick={resetFilters} className="text-xs text-[#BF6FFF] hover:underline">
          Clear All
        </button>
      </div>

      {/* Category */}
      {!initialCategory && (
        <div>
          <button onClick={() => toggleExpanded('category')} className="flex items-center justify-between w-full mb-2">
            <span className="text-sm font-semibold text-[#F5F0FF]">Category</span>
            <ChevronDown size={16} className={`transition-transform ${expanded.category ? 'rotate-180' : ''}`} />
          </button>
          {expanded.category && (
            <div className="space-y-1.5">
              {['all', 'men', 'women'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`block w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors ${
                    category === cat ? 'bg-[#BF6FFF]/20 text-[#BF6FFF]' : 'text-[#A89BBE] hover:text-white'
                  }`}
                >
                  {cat === 'all' ? 'All' : cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Subcategory */}
      <div>
        <button onClick={() => toggleExpanded('subcategory')} className="flex items-center justify-between w-full mb-2">
          <span className="text-sm font-semibold text-[#F5F0FF]">Subcategory</span>
          <ChevronDown size={16} className={`transition-transform ${expanded.subcategory ? 'rotate-180' : ''}`} />
        </button>
        {expanded.subcategory && (
          <div className="space-y-1.5">
            <button
              onClick={() => setFilter('subcategory', 'all')}
              className={`block w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors ${
                subcategory === 'all' ? 'bg-[#BF6FFF]/20 text-[#BF6FFF]' : 'text-[#A89BBE] hover:text-white'
              }`}
            >
              All
            </button>
            {subcategories.map((sub) => (
              <button
                key={sub}
                onClick={() => setFilter('subcategory', sub)}
                className={`block w-full text-left px-3 py-1.5 rounded-lg text-sm capitalize transition-colors ${
                  subcategory === sub ? 'bg-[#BF6FFF]/20 text-[#BF6FFF]' : 'text-[#A89BBE] hover:text-white'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Size */}
      <div>
        <button onClick={() => toggleExpanded('size')} className="flex items-center justify-between w-full mb-2">
          <span className="text-sm font-semibold text-[#F5F0FF]">Size</span>
          <ChevronDown size={16} className={`transition-transform ${expanded.size ? 'rotate-180' : ''}`} />
        </button>
        {expanded.size && (
          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => toggleSize(size)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-mono transition-all ${
                  selectedSizes.includes(size)
                    ? 'bg-[#BF6FFF] text-[#0F0714] border-[#BF6FFF]'
                    : 'bg-transparent text-[#A89BBE] border-[#5C1F8A] hover:border-[#BF6FFF]'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Color */}
      <div>
        <button onClick={() => toggleExpanded('color')} className="flex items-center justify-between w-full mb-2">
          <span className="text-sm font-semibold text-[#F5F0FF]">Color</span>
          <ChevronDown size={16} className={`transition-transform ${expanded.color ? 'rotate-180' : ''}`} />
        </button>
        {expanded.color && (
          <div className="flex flex-wrap gap-2">
            {allColors.map((color) => (
              <ColorSwatch
                key={color}
                color={color}
                selected={selectedColors.includes(color)}
                onClick={() => toggleColor(color)}
                size="sm"
              />
            ))}
          </div>
        )}
      </div>

      {/* Discount */}
      <div>
        <button onClick={() => toggleExpanded('discount')} className="flex items-center justify-between w-full mb-2">
          <span className="text-sm font-semibold text-[#F5F0FF]">Discount</span>
          <ChevronDown size={16} className={`transition-transform ${expanded.discount ? 'rotate-180' : ''}`} />
        </button>
        {expanded.discount && (
          <div className="space-y-1.5">
            {discountOptions.map((d) => (
              <button
                key={d}
                onClick={() => setFilter('discount', discount === d ? 0 : d)}
                className={`block w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors ${
                  discount === d ? 'bg-[#BF6FFF]/20 text-[#BF6FFF]' : 'text-[#A89BBE] hover:text-white'
                }`}
              >
                {d}% or more
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <AnimatePresence>
        <div className="fixed inset-0 z-50 md:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className="absolute bottom-0 left-0 right-0 bg-[#1A0B2E] rounded-t-2xl p-6 max-h-[85vh] overflow-y-auto"
          >
            <div className="flex justify-end mb-4">
              <button onClick={onClose} className="p-1 hover:bg-[#2D0A4E] rounded-lg">
                <X size={20} />
              </button>
            </div>
            {content}
          </motion.div>
        </div>
      </AnimatePresence>
    );
  }

  return (
    <div className="hidden md:block w-64 shrink-0 sticky top-24 h-fit bg-[#1A0B2E] rounded-xl p-5 border border-[#5C1F8A]/30">
      {content}
    </div>
  );
}