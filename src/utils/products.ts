import productsData from '@/data/products.json';
import type { Product, ProductFilters, SortOption } from '@/types';

export function getAllProducts(): Product[] {
  return productsData as Product[];
}

export function getProductBySlug(slug: string): Product | undefined {
  return (productsData as Product[]).find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return (productsData as Product[]).filter((p) => p.featured);
}

export function getProductsByCategory(category: string): Product[] {
  return (productsData as Product[]).filter((p) => p.category === category);
}

export function getProductsBySubcategory(category: string, subcategory: string): Product[] {
  return (productsData as Product[]).filter(
    (p) => p.category === category && p.subcategory === subcategory
  );
}

export function getCategories(): string[] {
  const cats = new Set((productsData as Product[]).map((p) => p.category));
  return Array.from(cats);
}

export function getSubcategories(category: string): string[] {
  const subs = new Set(
    (productsData as Product[]).filter((p) => p.category === category).map((p) => p.subcategory)
  );
  return Array.from(subs);
}

export function filterProducts(products: Product[], filters: ProductFilters): Product[] {
  let result = [...products];

  if (filters.category && filters.category !== 'all') {
    result = result.filter((p) => p.category === filters.category);
  }

  if (filters.subcategory && filters.subcategory !== 'all') {
    result = result.filter((p) => p.subcategory === filters.subcategory);
  }

  if (filters.priceRange) {
    result = result.filter(
      (p) => p.price >= filters.priceRange![0] && p.price <= filters.priceRange![1]
    );
  }

  if (filters.sizes && filters.sizes.length > 0) {
    result = result.filter((p) => filters.sizes!.some((s: string) => p.sizes.includes(s)));
  }

  if (filters.colors && filters.colors.length > 0) {
    result = result.filter((p) =>
      filters.colors!.some((c: string) => p.colors.map((pc) => pc.toLowerCase()).includes(c.toLowerCase()))
    );
  }

  if (filters.discount) {
    result = result.filter((p) => p.discount >= filters.discount!);
  }

  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q)
    );
  }

  return result;
}

export function sortProducts(products: Product[], sort: SortOption): Product[] {
  const result = [...products];
  switch (sort) {
    case 'price-asc':
      return result.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return result.sort((a, b) => b.price - a.price);
    case 'rating':
      return result.sort((a, b) => b.rating - a.rating);
    case 'bestseller':
      return result.sort((a, b) => b.reviews - a.reviews);
    case 'newest':
    default:
      return result.sort((a, b) => parseInt(b.id.split('-')[1]) - parseInt(a.id.split('-')[1]));
  }
}