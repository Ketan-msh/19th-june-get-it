'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2 } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { formatPrice } from '@/utils/formatPrice';
import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { Button } from '@/components/ui/Button';

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalPrice } = useCartStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            onClick={closeCart}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-[#1A0B2E] border-l border-[#5C1F8A] z-[70] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-[#5C1F8A]/30">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} className="text-[#BF6FFF]" />
                <h2 className="font-heading text-lg text-[#F5F0FF]">Cart ({items.length})</h2>
              </div>
              <button onClick={closeCart} className="p-2 hover:bg-[#2D0A4E] rounded-lg transition-colors" aria-label="Close cart">
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag size={48} className="text-[#5C1F8A] mb-4" />
                  <p className="text-[#A89BBE] mb-2">Your cart is empty</p>
                  <Link
                    href="/shop"
                    onClick={closeCart}
                    className="text-[#BF6FFF] hover:underline text-sm"
                  >
                    Start Shopping
                  </Link>
                </div>
              ) : (
                items.map((item) => (
                  <div key={`${item.id}-${item.size}-${item.color}`} className="flex gap-3 bg-[#0F0714] rounded-xl p-3">
                    <div className="relative w-20 h-24 rounded-lg overflow-hidden shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link href={`/product/${item.slug}`} onClick={closeCart} className="text-sm font-medium text-[#F5F0FF] hover:text-[#BF6FFF] line-clamp-1">
                        {item.name}
                      </Link>
                      <p className="text-xs text-[#A89BBE] mt-0.5">
                        {item.size} / {item.color}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <QuantityStepper
                          quantity={item.quantity}
                          onChange={(qty) => updateQuantity(item.id, item.size, item.color, qty)}
                        />
                        <span className="text-sm font-semibold text-[#BF6FFF]">{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(item.id, item.size, item.color)}
                      className="p-1 hover:text-[#E53935] transition-colors self-start"
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[#5C1F8A]/30 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#A89BBE]">Subtotal</span>
                  <span className="text-lg font-bold text-[#F5F0FF]">{formatPrice(totalPrice())}</span>
                </div>
                <p className="text-xs text-[#A89BBE]">Delivery calculated at checkout</p>
                <Link href="/checkout" onClick={closeCart}>
                  <Button fullWidth>Proceed to Checkout</Button>
                </Link>
                <button onClick={closeCart} className="block w-full text-center text-sm text-[#A89BBE] hover:text-[#BF6FFF] transition-colors">
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}