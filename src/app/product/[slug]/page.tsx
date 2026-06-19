'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronRight, Heart, ShoppingBag, Ruler, Shield, Truck } from 'lucide-react';
import { getProductBySlug, getProductsBySubcategory } from '@/utils/products';
import { formatPrice } from '@/utils/formatPrice';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { StarRating } from '@/components/ui/StarRating';
import { SizeSelector } from '@/components/ui/SizeSelector';
import { ColorSwatch } from '@/components/ui/ColorSwatch';
import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { PriceDisplay } from '@/components/ui/PriceDisplay';
import { ProductCard } from '@/components/product/ProductCard';
import { Modal } from '@/components/ui/Modal';
import { useCartStore } from '@/stores/cartStore';
import { useWishlistStore } from '@/stores/wishlistStore';
import { useToastStore } from '@/stores/toastStore';

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const product = getProductBySlug(slug);
  const { addItem, openCart } = useCartStore();
  const { isWishlisted, toggle } = useWishlistStore();
  const { addToast } = useToastStore();

  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || '');
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen pt-28 flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-heading text-3xl text-[#F5F0FF] mb-4">Product Not Found</h1>
          <Link href="/shop" className="text-[#BF6FFF] hover:underline">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const relatedProducts = getProductsBySubcategory(product.category, product.subcategory)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      size: selectedSize,
      color: selectedColor,
      quantity,
      image: product.images[0],
      slug: product.slug,
    });
    addToast(`${product.name} added to cart!`, 'success');
    openCart();
  };

  const handleWishlist = () => {
    toggle(product.id);
    if (!wishlisted) {
      addToast(`${product.name} added to wishlist!`, 'success');
    }
  };

  const bestTag = product.tags.includes('bestseller')
    ? 'bestseller'
    : product.tags.includes('new')
    ? 'new'
    : null;

  const reviews = [
    { name: 'Anish T.', rating: 5, date: '2 weeks ago', text: 'Absolutely love this piece! The fabric is amazing and the fit is perfect. Highly recommend!' },
    { name: 'Priya S.', rating: 4, date: '1 month ago', text: 'Great quality and fast delivery. Sizing runs slightly large but overall very happy.' },
    { name: 'Rajan K.', rating: 5, date: '3 weeks ago', text: 'Perfect for the Kathmandu weather. Bought two more colors after this one!' },
  ];

  return (
    <div className="min-h-screen pt-24 md:pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-[#A89BBE] mb-6">
          <Link href="/" className="hover:text-[#BF6FFF]">Home</Link>
          <ChevronRight size={14} />
          <Link href={`/${product.category}`} className="hover:text-[#BF6FFF] capitalize">{product.category}</Link>
          <ChevronRight size={14} />
          <Link href={`/${product.category}/${product.subcategory}`} className="hover:text-[#BF6FFF] capitalize">{product.subcategory}</Link>
          <ChevronRight size={14} />
          <span className="text-[#F5F0FF] truncate">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left: Images */}
          <div>
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#1A0B2E] mb-4">
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {bestTag && (
                <div className="absolute top-3 left-3 z-10">
                  <Badge variant={bestTag}>{bestTag === 'bestseller' ? 'BESTSELLER' : 'NEW'}</Badge>
                </div>
              )}
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative w-20 h-24 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                    i === selectedImage ? 'border-[#BF6FFF]' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <Image src={img} alt={`${product.name} view ${i + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Details */}
          <div>
            <p className="text-xs text-[#A89BBE] uppercase tracking-wider font-mono mb-2">
              {product.category.toUpperCase()} • {product.subcategory.toUpperCase()}
            </p>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-[#F5F0FF] mb-3">
              {product.name}
            </h1>
            <div className="mb-4">
              <StarRating rating={product.rating} reviews={product.reviews} size={18} />
            </div>
            <PriceDisplay price={product.price} originalPrice={product.originalPrice} discount={product.discount} size="lg" />

            <p className="text-sm text-[#A89BBE] mt-4 leading-relaxed">{product.description}</p>

            {/* Color Selection */}
            <div className="mt-6">
              <p className="text-sm font-semibold text-[#F5F0FF] mb-2">Color: <span className="text-[#A89BBE] font-normal">{selectedColor}</span></p>
              <div className="flex gap-2">
                {product.colors.map((color) => (
                  <ColorSwatch
                    key={color}
                    color={color}
                    selected={selectedColor === color}
                    onClick={() => setSelectedColor(color)}
                  />
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold text-[#F5F0FF]">Size: <span className="text-[#A89BBE] font-normal">{selectedSize}</span></p>
                <button onClick={() => setShowSizeGuide(true)} className="text-xs text-[#BF6FFF] hover:underline flex items-center gap-1">
                  <Ruler size={14} /> Size Guide
                </button>
              </div>
              <SizeSelector sizes={product.sizes} selected={selectedSize} onChange={setSelectedSize} />
            </div>

            {/* Quantity */}
            <div className="mt-6">
              <p className="text-sm font-semibold text-[#F5F0FF] mb-2">Quantity</p>
              <QuantityStepper quantity={quantity} onChange={setQuantity} />
            </div>

            {/* Action Buttons */}
            <div className="mt-8 space-y-3">
              <Button fullWidth size="lg" onClick={handleAddToCart}>
                <ShoppingBag size={20} className="mr-2" />
                Add to Cart — {formatPrice(product.price * quantity)}
              </Button>
              <Button variant="outlined" fullWidth size="lg" onClick={handleWishlist}>
                <Heart size={20} className={`mr-2 ${wishlisted ? 'fill-[#E53935] text-[#E53935]' : ''}`} />
                {wishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
              </Button>
            </div>

            {/* Product Highlights */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 p-3 bg-[#1A0B2E] rounded-lg text-xs text-[#A89BBE]">
                <span className="text-[#BF6FFF]">◆</span> Material: {product.material}
              </div>
              <div className="flex items-center gap-2 p-3 bg-[#1A0B2E] rounded-lg text-xs text-[#A89BBE]">
                <span className="text-[#BF6FFF]">◆</span> Relaxed Fit
              </div>
              <div className="flex items-center gap-2 p-3 bg-[#1A0B2E] rounded-lg text-xs text-[#A89BBE]">
                <span className="text-[#BF6FFF]">◆</span> Machine Washable
              </div>
              <div className="flex items-center gap-2 p-3 bg-[#1A0B2E] rounded-lg text-xs text-[#A89BBE]">
                <span className="text-[#BF6FFF]">◆</span> Premium Quality
              </div>
            </div>

            {/* Accordion Info */}
            <div className="mt-8 space-y-3">
              <details className="group">
                <summary className="flex items-center justify-between p-3 bg-[#1A0B2E] rounded-lg cursor-pointer text-sm text-[#F5F0FF] font-semibold">
                  Description
                  <ChevronRight size={16} className="group-open:rotate-90 transition-transform" />
                </summary>
                <p className="p-3 text-sm text-[#A89BBE]">{product.description}</p>
              </details>
              <details className="group">
                <summary className="flex items-center justify-between p-3 bg-[#1A0B2E] rounded-lg cursor-pointer text-sm text-[#F5F0FF] font-semibold">
                  Material & Care
                  <ChevronRight size={16} className="group-open:rotate-90 transition-transform" />
                </summary>
                <div className="p-3 text-sm text-[#A89BBE] space-y-1">
                  <p>Material: {product.material}</p>
                  <p>Care: Machine wash cold, tumble dry low, do not bleach.</p>
                </div>
              </details>
              <details className="group">
                <summary className="flex items-center justify-between p-3 bg-[#1A0B2E] rounded-lg cursor-pointer text-sm text-[#F5F0FF] font-semibold">
                  Shipping & Returns
                  <ChevronRight size={16} className="group-open:rotate-90 transition-transform" />
                </summary>
                <div className="p-3 text-sm text-[#A89BBE] space-y-1">
                  <p className="flex items-center gap-2"><Truck size={14} /> Free delivery on orders above NPR 2,000</p>
                  <p className="flex items-center gap-2"><Shield size={14} /> 7-day hassle-free return policy</p>
                </div>
              </details>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <section className="mt-16">
          <h2 className="font-heading text-2xl font-bold text-[#F5F0FF] mb-6">Customer Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {reviews.map((review, i) => (
              <div key={i} className="bg-[#1A0B2E] rounded-xl p-4 border border-[#5C1F8A]/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-[#F5F0FF]">{review.name}</span>
                  <span className="text-xs text-[#A89BBE]">{review.date}</span>
                </div>
                <StarRating rating={review.rating} size={14} />
                <p className="text-sm text-[#A89BBE] mt-2">{review.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <h2 className="font-heading text-2xl font-bold text-[#F5F0FF] mb-6">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Size Guide Modal */}
      <Modal isOpen={showSizeGuide} onClose={() => setShowSizeGuide(false)} title="Size Guide">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#5C1F8A]">
                <th className="py-2 px-3 text-left text-[#F5F0FF]">Size</th>
                <th className="py-2 px-3 text-left text-[#F5F0FF]">Chest (inches)</th>
                <th className="py-2 px-3 text-left text-[#F5F0FF]">Waist (inches)</th>
                <th className="py-2 px-3 text-left text-[#F5F0FF]">Length (inches)</th>
              </tr>
            </thead>
            <tbody>
              {[
                { size: 'S', chest: '36-38', waist: '28-30', length: '27' },
                { size: 'M', chest: '38-40', waist: '30-32', length: '28' },
                { size: 'L', chest: '40-42', waist: '32-34', length: '29' },
                { size: 'XL', chest: '42-44', waist: '34-36', length: '30' },
                { size: 'XXL', chest: '44-46', waist: '36-38', length: '31' },
              ].map((row) => (
                <tr key={row.size} className="border-b border-[#5C1F8A]/20">
                  <td className="py-2 px-3 font-semibold text-[#BF6FFF]">{row.size}</td>
                  <td className="py-2 px-3 text-[#A89BBE]">{row.chest}</td>
                  <td className="py-2 px-3 text-[#A89BBE]">{row.waist}</td>
                  <td className="py-2 px-3 text-[#A89BBE]">{row.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-[#A89BBE] mt-4">Measurements may vary by style. For the best fit, we recommend checking the specific product measurements.</p>
      </Modal>
    </div>
  );
}