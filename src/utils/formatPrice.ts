export const formatPrice = (price: number): string => {
  return `NPR ${price.toLocaleString('en-IN')}`;
};

export const getDiscountPercent = (original: number, current: number): number => {
  if (!original) return 0;
  return Math.round(((original - current) / original) * 100);
};