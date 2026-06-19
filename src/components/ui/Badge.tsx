'use client';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'new' | 'bestseller' | 'sale' | 'discount';
  className?: string;
}

const variantStyles = {
  new: 'bg-[#4CAF50] text-white',
  bestseller: 'bg-[#BF6FFF] text-[#0F0714]',
  sale: 'bg-[#E53935] text-white',
  discount: 'bg-[#E53935] text-white',
};

export function Badge({ children, variant = 'new', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded font-mono ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}