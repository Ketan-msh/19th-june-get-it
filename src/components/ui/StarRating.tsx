'use client';

import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  reviews?: number;
  size?: number;
}

export function StarRating({ rating, reviews, size = 16 }: StarRatingProps) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={size}
            fill={star <= Math.round(rating) ? '#BF6FFF' : 'transparent'}
            color={star <= Math.round(rating) ? '#BF6FFF' : '#A89BBE'}
            strokeWidth={1.5}
          />
        ))}
      </div>
      {reviews !== undefined && (
        <span className="text-xs text-[#A89BBE]">({reviews})</span>
      )}
    </div>
  );
}