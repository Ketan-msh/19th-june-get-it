'use client';

interface SizeSelectorProps {
  sizes: string[];
  selected: string;
  onChange: (size: string) => void;
}

export function SizeSelector({ sizes, selected, onChange }: SizeSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {sizes.map((size) => (
        <button
          key={size}
          onClick={() => onChange(size)}
          className={`px-4 py-2 rounded-lg border text-sm font-mono transition-all ${
            selected === size
              ? 'bg-[#BF6FFF] text-[#0F0714] border-[#BF6FFF] font-bold'
              : 'bg-transparent text-[#F5F0FF] border-[#5C1F8A] hover:border-[#BF6FFF]'
          }`}
        >
          {size}
        </button>
      ))}
    </div>
  );
}