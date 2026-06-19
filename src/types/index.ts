export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  subcategory: string;
  price: number;
  originalPrice: number | null;
  currency: string;
  discount: number;
  rating: number;
  reviews: number;
  sizes: string[];
  colors: string[];
  images: string[];
  tags: string[];
  description: string;
  material: string;
  inStock: boolean;
  featured: boolean;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  size: string;
  color: string;
  quantity: number;
  image: string;
  slug: string;
}

export interface ProductFilters {
  category?: string;
  subcategory?: string;
  priceRange?: [number, number];
  sizes?: string[];
  colors?: string[];
  discount?: number;
  search?: string;
  sort?: SortOption;
}

export type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'bestseller' | 'rating';