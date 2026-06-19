export function ProductCardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-[#1A0B2E] mb-3 skeleton-shimmer" />
      <div className="space-y-2">
        <div className="h-3 w-20 bg-[#1A0B2E] rounded skeleton-shimmer" />
        <div className="h-4 w-40 bg-[#1A0B2E] rounded skeleton-shimmer" />
        <div className="h-3 w-24 bg-[#1A0B2E] rounded skeleton-shimmer" />
        <div className="h-4 w-28 bg-[#1A0B2E] rounded skeleton-shimmer" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}