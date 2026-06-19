'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export function SaleBanner() {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-16">
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#2D0A4E] via-[#5C1F8A] to-[#2D0A4E] p-10 md:p-16 text-center">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(191,111,255,0.1) 20px, rgba(191,111,255,0.1) 40px)',
          }} />
        </div>
        <div className="relative z-10">
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-[#F5F0FF] mb-3">
            UP TO 40% OFF — SALE IS LIVE
          </h2>
          <p className="text-lg text-[#A89BBE] mb-6">Limited time. Unlimited style.</p>
          <Link
            href="/shop?filter=sale"
            className="inline-block px-8 py-3.5 rounded-xl bg-[#BF6FFF] text-[#0F0714] font-semibold hover:bg-[#D49FFF] transition-all duration-300 text-lg"
          >
            Shop Sale
          </Link>
        </div>
        {/* Marquee */}
        <div className="mt-8 overflow-hidden">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="flex gap-8 whitespace-nowrap"
          >
            <span className="text-sm text-[#BF6FFF] font-mono tracking-widest">
              SHIRTS • TSHIRTS • PANTS • SHORTS • KURTAS • DRESSES • SHIRTS • TSHIRTS • PANTS • SHORTS • KURTAS • DRESSES •
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}