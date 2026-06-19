'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function CategoryTiles() {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
      <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#F5F0FF] mb-8">
        Shop by Category
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="group relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#2D0A4E] to-[#1A0B2E] border border-[#5C1F8A]/30"
        >
          <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/men-category/800/1000')] bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F0714] via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
            <h3 className="font-heading text-4xl md:text-5xl font-bold text-[#F5F0FF] mb-2">Men</h3>
            <p className="text-[#A89BBE] mb-4">Built for the Bold</p>
            <Link
              href="/men"
              className="inline-flex items-center gap-2 text-[#BF6FFF] font-semibold group-hover:underline"
            >
              Explore <ArrowRight size={18} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="group relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#5C1F8A] to-[#1A0B2E] border border-[#5C1F8A]/30"
        >
          <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/women-category/800/1000')] bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F0714] via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
            <h3 className="font-heading text-4xl md:text-5xl font-bold text-[#F5F0FF] mb-2">Women</h3>
            <p className="text-[#A89BBE] mb-4">Wear Your Story</p>
            <Link
              href="/women"
              className="inline-flex items-center gap-2 text-[#BF6FFF] font-semibold group-hover:underline"
            >
              Explore <ArrowRight size={18} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}