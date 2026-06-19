'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const floatingShapes = [
  { size: 300, x: '10%', y: '15%', duration: 20, delay: 0 },
  { size: 200, x: '75%', y: '20%', duration: 25, delay: 2 },
  { size: 150, x: '20%', y: '70%', duration: 18, delay: 1 },
  { size: 250, x: '80%', y: '65%', duration: 22, delay: 3 },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F0714] via-[#2D0A4E]/40 to-[#0F0714] grain-overlay" />

      {/* Floating shapes */}
      {floatingShapes.map((shape, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-[#BF6FFF]/5 border border-[#BF6FFF]/10"
          style={{
            width: shape.size,
            height: shape.size,
            left: shape.x,
            top: shape.y,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 15, 0],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            delay: shape.delay,
            ease: 'easeInOut',
          }}
        />
      ))}

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-[80px] leading-tight font-bold text-[#F5F0FF] mb-6">
            <span className="text-[#BF6FFF]">Style</span> Without Borders.
            <br />
            <span className="text-4xl sm:text-5xl md:text-6xl lg:text-[60px] font-normal italic text-[#A89BBE]">
              Wear Nepal. Feel the World.
            </span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="text-lg md:text-xl text-[#A89BBE] max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Clothing for every body, every age, every story — delivered across Nepal.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/men"
            className="px-8 py-3.5 rounded-xl border-2 border-[#BF6FFF] text-[#BF6FFF] font-semibold hover:bg-[#BF6FFF]/10 transition-all duration-300 text-lg"
          >
            Shop Men
          </Link>
          <Link
            href="/women"
            className="px-8 py-3.5 rounded-xl bg-[#BF6FFF] text-[#0F0714] font-semibold hover:bg-[#D49FFF] transition-all duration-300 text-lg"
          >
            Shop Women
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown size={28} className="text-[#BF6FFF]" />
        </motion.div>
      </motion.div>
    </section>
  );
}