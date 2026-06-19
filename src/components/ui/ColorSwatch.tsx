'use client';

const colorMap: Record<string, string> = {
  'Black': '#000000',
  'Navy': '#1B2A4A',
  'Charcoal': '#36454F',
  'Slate Grey': '#708090',
  'White': '#FFFFFF',
  'Olive': '#556B2F',
  'Purple': '#800080',
  'Blue': '#0000FF',
  'Red/Black': '#8B0000',
  'Green/Black': '#006400',
  'Beige': '#F5F5DC',
  'Light Blue': '#ADD8E6',
  'Grey': '#808080',
  'Tropical': '#FF6B35',
  'Abstract': '#E0115F',
  'Indigo': '#4B0082',
  'Khaki': '#C3B091',
  'Sand': '#C2B280',
  'Orange': '#FFA500',
  'Red': '#FF0000',
  'Green': '#008000',
  'Mustard': '#FFDB58',
  'Teal': '#008080',
  'Pink': '#FFC0CB',
  'Lavender': '#E6E6FA',
  'Maroon': '#800000',
  'Floral': '#FF69B4',
  'Sage': '#BCB88A',
  'Burgundy': '#800020',
  'Earthy Tones': '#8B7355',
  'Cream': '#FFFDD0',
  'Lilac': '#C8A2C8',
  'Brown': '#A52A2A',
  'Rust': '#B7410E',
  'Coral': '#FF7F50',
  'Ivory': '#FFFFF0',
};

interface ColorSwatchProps {
  color: string;
  selected?: boolean;
  onClick?: () => void;
  size?: 'sm' | 'md';
}

export function ColorSwatch({ color, selected, onClick, size = 'md' }: ColorSwatchProps) {
  const hex = colorMap[color] || '#ccc';
  const s = size === 'md' ? 'w-8 h-8' : 'w-6 h-6';
  return (
    <button
      onClick={onClick}
      className={`${s} rounded-full border-2 transition-all ${
        selected ? 'border-[#BF6FFF] scale-110' : 'border-transparent hover:scale-110'
      }`}
      style={{ backgroundColor: hex }}
      title={color}
      aria-label={`Select color: ${color}`}
    />
  );
}