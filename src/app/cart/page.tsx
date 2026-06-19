'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { formatPrice } from '@/utils/formatPrice';
import { Button } from '@/components/ui/Button';
import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { useState } from 'react';
import { useToastStore } from '@/stores/toastStore';

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice } = useCartStore();
  const [coupon, setCoupon] = useState('');
  const { addToast } = useToastStore();
  const deliveryFee = totalPrice() >= 2000 ? 0 : 100;

  const handleApplyCoupon = () => {
    if (coupon.trim()) {
      addToast('Coupon applied! (Demo only)', 'success');
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-28 pb-20 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag size={64} className="mx-auto text-[#5C1F8A] mb-4" />
          <h1 className="font-heading text-3xl text-[#F5F0FF] mb-2">Your cart is empty</h1>
          <p className="text-[#A89BBE] mb-6">Looks like you haven't added anything yet.</p>
          <Link href="/shop">
            <Button>Start Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 md:pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-[#F5F0FF] mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={`${item.id}-${item.size}-${item.color}`} className="flex gap-4 bg-[#1A0B2E] rounded-xl p-4 border border-[#5C1F8A]/20">
                <Link href={`/product/${item.slug}`} className="relative w-24 h-28 rounded-lg overflow-hidden shrink-0">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link href={`/product/${item.slug}`} className="text-base font-medium text-[#F5F0FF] hover:text-[#BF6FFF] line-clamp-1">
                    {item.name}
                  </Link>
                  <p className="text-xs text-[#A89BBE] mt-1">{item.size} / {item.color}</p>
                  <p className="text-sm font-semibold text-[#BF6FFF] mt-1">{formatPrice(item.price)}</p>
                  <div className="flex items-center justify-between mt-3">
                    <QuantityStepper
                      quantity={item.quantity}
                      onChange={(qty) => updateQuantity(item.id, item.size, item.color, qty)}
                    />
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-[#F5F0FF]">{formatPrice(item.price * item.quantity)}</span>
                      <button
                        onClick={() => removeItem(item.id, item.size, item.color)}
                        className="p-1.5 hover:text-[#E53935] transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#1A0B2E] rounded-xl p-6 border border-[#5C1F8A]/20 sticky top-28">
              <h2 className="font-heading text-lg text-[#F5F0FF] mb-4">Order Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#A89BBE]">Subtotal</span>
                  <span className="text-[#F5F0FF]">{formatPrice(totalPrice())}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#A89BBE]">Delivery</span>
                  <span className="text-[#F5F0FF]">{deliveryFee === 0 ? 'Free' : formatPrice(deliveryFee)}</span>
                </div>
                {deliveryFee > 0 && (
                  <p className="text-xs text-[#A89BBE]">Free delivery on orders above NPR 2,000</p>
                )}
                <div className="border-t border-[#5C1F8A]/30 pt-3">
                  <div className="flex justify-between font-semibold">
                    <span className="text-[#F5F0FF]">Total</span>
                    <span className="text-[#BF6FFF] text-lg">{formatPrice(totalPrice() + deliveryFee)}</span>
                  </div>
                </div>
              </div>

              {/* Coupon */}
              <div className="mt-6">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder="Coupon code"
                    className="flex-1 px-3 py-2 rounded-lg bg-[#0F0714] border border-[#5C1F8A] text-sm text-[#F5F0FF] placeholder:text-[#A89BBE] focus:outline-none focus:border-[#BF6FFF]"
                  />
                  <Button variant="outlined" size="sm" onClick={handleApplyCoupon}>Apply</Button>
                </div>
              </div>

              <Link href="/checkout">
                <Button fullWidth className="mt-4">Proceed to Checkout</Button>
              </Link>

              <Link href="/shop" className="flex items-center justify-center gap-1 mt-3 text-xs text-[#A89BBE] hover:text-[#BF6FFF] transition-colors">
                <ArrowLeft size={14} /> Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}