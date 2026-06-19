'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { formatPrice } from '@/utils/formatPrice';
import { Button } from '@/components/ui/Button';
import { useToastStore } from '@/stores/toastStore';

const provinces = [
  'Province No. 1', 'Province No. 2', 'Bagmati Province',
  'Gandaki Province', 'Lumbini Province', 'Karnali Province', 'Sudurpashchim Province',
];

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCartStore();
  const { addToast } = useToastStore();
  const [step, setStep] = useState(1);
  const [placed, setPlaced] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    province: '',
    city: '',
    area: '',
    street: '',
    postalCode: '',
    paymentMethod: 'cod',
    notes: '',
  });

  const deliveryFee = totalPrice() >= 2000 ? 0 : 100;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setPlaced(true);
    clearCart();
    addToast('Order placed successfully! 🎉', 'success');
  };

  if (placed) {
    return (
      <div className="min-h-screen pt-28 pb-20 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md mx-auto px-4"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
          >
            <CheckCircle size={80} className="mx-auto text-[#4CAF50] mb-6" />
          </motion.div>
          <h1 className="font-heading text-3xl text-[#F5F0FF] mb-2">Order Confirmed! 🎉</h1>
          <p className="text-[#A89BBE] mb-2">Thank you for shopping with Get It Nepal.</p>
          <p className="text-sm text-[#A89BBE] mb-6">
            Order #GIN-{Date.now().toString().slice(-6)}<br />
            Expected delivery: 5-7 business days
          </p>
          <Link href="/shop">
            <Button>Continue Shopping</Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-28 pb-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-heading text-3xl text-[#F5F0FF] mb-4">Your cart is empty</h1>
          <Link href="/shop"><Button>Start Shopping</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 md:pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                step >= s ? 'bg-[#BF6FFF] text-[#0F0714]' : 'bg-[#1A0B2E] text-[#A89BBE]'
              }`}>
                {s}
              </div>
              <span className={`text-sm hidden md:inline ${step >= s ? 'text-[#F5F0FF]' : 'text-[#A89BBE]'}`}>
                {s === 1 ? 'Cart' : s === 2 ? 'Details' : 'Confirm'}
              </span>
              {s < 3 && <div className={`w-8 h-0.5 ${step > s ? 'bg-[#BF6FFF]' : 'bg-[#5C1F8A]'}`} />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-2xl text-[#F5F0FF] mb-6">Delivery Details</h2>
            <form onSubmit={handlePlaceOrder} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-[#A89BBE] mb-1 block">Full Name *</label>
                  <input type="text" name="fullName" required value={form.fullName} onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg bg-[#0F0714] border border-[#5C1F8A] text-[#F5F0FF] placeholder:text-[#A89BBE] focus:outline-none focus:border-[#BF6FFF]" />
                </div>
                <div>
                  <label className="text-sm text-[#A89BBE] mb-1 block">Email *</label>
                  <input type="email" name="email" required value={form.email} onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg bg-[#0F0714] border border-[#5C1F8A] text-[#F5F0FF] placeholder:text-[#A89BBE] focus:outline-none focus:border-[#BF6FFF]" />
                </div>
              </div>
              <div>
                <label className="text-sm text-[#A89BBE] mb-1 block">Phone *</label>
                <input type="tel" name="phone" required value={form.phone} onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-[#0F0714] border border-[#5C1F8A] text-[#F5F0FF] placeholder:text-[#A89BBE] focus:outline-none focus:border-[#BF6FFF]" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-[#A89BBE] mb-1 block">Province *</label>
                  <select name="province" required value={form.province} onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg bg-[#0F0714] border border-[#5C1F8A] text-[#F5F0FF] focus:outline-none focus:border-[#BF6FFF]">
                    <option value="">Select province</option>
                    {provinces.map((p) => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm text-[#A89BBE] mb-1 block">City/District *</label>
                  <input type="text" name="city" required value={form.city} onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg bg-[#0F0714] border border-[#5C1F8A] text-[#F5F0FF] placeholder:text-[#A89BBE] focus:outline-none focus:border-[#BF6FFF]" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-[#A89BBE] mb-1 block">Area/Ward *</label>
                  <input type="text" name="area" required value={form.area} onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg bg-[#0F0714] border border-[#5C1F8A] text-[#F5F0FF] placeholder:text-[#A89BBE] focus:outline-none focus:border-[#BF6FFF]" />
                </div>
                <div>
                  <label className="text-sm text-[#A89BBE] mb-1 block">Postal Code</label>
                  <input type="text" name="postalCode" value={form.postalCode} onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg bg-[#0F0714] border border-[#5C1F8A] text-[#F5F0FF] placeholder:text-[#A89BBE] focus:outline-none focus:border-[#BF6FFF]" />
                </div>
              </div>
              <div>
                <label className="text-sm text-[#A89BBE] mb-1 block">Street Address *</label>
                <input type="text" name="street" required value={form.street} onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-[#0F0714] border border-[#5C1F8A] text-[#F5F0FF] placeholder:text-[#A89BBE] focus:outline-none focus:border-[#BF6FFF]" />
              </div>

              <div className="mt-8">
                <h3 className="font-heading text-lg text-[#F5F0FF] mb-3">Payment Method</h3>
                <div className="space-y-2">
                  {[
                    { value: 'cod', label: 'Cash on Delivery', desc: 'Pay when you receive' },
                    { value: 'esewa', label: 'eSewa', desc: 'Pay via eSewa wallet' },
                    { value: 'khalti', label: 'Khalti', desc: 'Pay via Khalti wallet' },
                  ].map((method) => (
                    <label key={method.value} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                      form.paymentMethod === method.value ? 'border-[#BF6FFF] bg-[#BF6FFF]/5' : 'border-[#5C1F8A] hover:border-[#BF6FFF]'
                    }`}>
                      <input type="radio" name="paymentMethod" value={method.value} checked={form.paymentMethod === method.value} onChange={handleChange} className="accent-[#BF6FFF]" />
                      <div>
                        <span className="text-sm text-[#F5F0FF]">{method.label}</span>
                        <p className="text-xs text-[#A89BBE]">{method.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm text-[#A89BBE] mb-1 block">Order Notes (optional)</label>
                <textarea name="notes" value={form.notes} onChange={handleChange} rows={3}
                  className="w-full px-4 py-2.5 rounded-lg bg-[#0F0714] border border-[#5C1F8A] text-[#F5F0FF] placeholder:text-[#A89BBE] focus:outline-none focus:border-[#BF6FFF]" />
              </div>

              <Button type="submit" fullWidth size="lg">
                Place Order — {formatPrice(totalPrice() + deliveryFee)}
              </Button>
            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-2">
            <div className="bg-[#1A0B2E] rounded-xl p-6 border border-[#5C1F8A]/20 sticky top-28">
              <h3 className="font-heading text-lg text-[#F5F0FF] mb-4">Your Order</h3>
              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div key={`${item.id}-${item.size}-${item.color}`} className="flex gap-3">
                    <div className="relative w-14 h-16 rounded-lg overflow-hidden shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[#F5F0FF] line-clamp-1">{item.name}</p>
                      <p className="text-xs text-[#A89BBE]">{item.size} / {item.color} × {item.quantity}</p>
                      <p className="text-sm font-semibold text-[#BF6FFF]">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-[#5C1F8A]/30 pt-3 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#A89BBE]">Subtotal</span>
                  <span className="text-[#F5F0FF]">{formatPrice(totalPrice())}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#A89BBE]">Delivery</span>
                  <span className="text-[#F5F0FF]">{deliveryFee === 0 ? 'Free' : formatPrice(deliveryFee)}</span>
                </div>
                <div className="border-t border-[#5C1F8A]/30 pt-2 flex justify-between font-semibold">
                  <span className="text-[#F5F0FF]">Total</span>
                  <span className="text-[#BF6FFF] text-lg">{formatPrice(totalPrice() + deliveryFee)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}