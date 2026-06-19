'use client';

import { formatPrice } from '@/utils/formatPrice';

interface PriceDisplayProps {
  price: number;
  originalPrice?: number | null;
  discount?: number;
  size?: 'sm' | 'md' | 'lg';
}

const sizeStyles = {
  sm: { price: 'text-sm', original: 'text-xs', discount: 'text-[10px]' },
  md: { price: 'text-base', original: 'text-sm', discount: 'text-xs' },
  lg: { price: 'text-2xl', original: 'text-lg', discount: 'text-sm' },
};

export function PriceDisplay({ price, originalPrice, discount, size = 'md' }: PriceDisplayProps) {
  const s = sizeStyles[size];
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className={`font-semibold text-[#BF6FFF] ${s.price}`}>
        {formatPrice(price)}
      </span>
      {originalPrice && originalPrice > price && (
        <>
          <span className={`text-[#A89BBE] line-through ${s.original}`}>
            {formatPrice(originalPrice)}
          </span>
          {discount && discount > 0 && (
            <span className={`bg-[#4CAF50] text-white px-1.5 py-0.5 rounded font-mono font-bold ${s.discount}`}>
              {discount}% OFF
            </span>
          )}
        </>
      )}
    </div>
  );
}