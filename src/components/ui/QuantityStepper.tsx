'use client';

import { Minus, Plus } from 'lucide-react';

interface QuantityStepperProps {
  quantity: number;
  onChange: (qty: number) => void;
  min?: number;
  max?: number;
}

export function QuantityStepper({ quantity, onChange, min = 1, max = 99 }: QuantityStepperProps) {
  return (
    <div className="flex items-center gap-0 border border-[#5C1F8A] rounded-lg overflow-hidden">
      <button
        onClick={() => onChange(quantity - 1)}
        disabled={quantity <= min}
        className="p-2 hover:bg-[#2D0A4E] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        aria-label="Decrease quantity"
      >
        <Minus size={16} />
      </button>
      <span className="w-10 text-center font-mono text-sm bg-[#1A0B2E] py-2">{quantity}</span>
      <button
        onClick={() => onChange(quantity + 1)}
        disabled={quantity >= max}
        className="p-2 hover:bg-[#2D0A4E] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        aria-label="Increase quantity"
      >
        <Plus size={16} />
      </button>
    </div>
  );
}