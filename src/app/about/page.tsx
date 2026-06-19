'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Users, Heart, Award, Globe } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const values = [
  { icon: Users, title: 'Inclusive', desc: 'Fashion for every body, every gender, every age.' },
  { icon: Heart, title: 'Affordable', desc: 'Premium quality at prices that respect your wallet.' },
  { icon: Award, title: 'Quality', desc: 'Every stitch, every fabric — nothing but the best.' },
  { icon: Globe, title: 'Nepal-Proud', desc: 'Rooted in Nepal, inspired by the world.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 md:pt-28 pb-20">
      {/* Hero */}
      <div className="bg-gradient-to-b from-[#2D0A4E] to-[#0F0714] py-16 md:py-24 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-[#F5F0FF] mb-4">
            More Than Clothes. <span className="text-[#BF6FFF]">A Movement.</span>
          </h1>
          <p className="text-lg text-[#A89BBE] max-w-2xl mx-auto">
            Get It Nepal was born from a simple belief: style has no borders, and everyone deserves to look and feel their best.
          </p>
        </div>
      </div>

      {/* Story Section */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="font-heading text-3xl font-bold text-[#F5F0FF] mb-4">Our Story</h2>
            <p className="text-[#A89BBE] leading-relaxed mb-4">
              It started on the streets of Thamel, Kathmandu — where traditional craftsmanship meets modern street style. 
              We saw a gap: amazing Nepali talent, but no platform that brought global fashion home.
            </p>
            <p className="text-[#A89BBE] leading-relaxed mb-4">
              So we built Get It Nepal. A fashion destination that's proudly Nepali but globally inspired. 
              We work with local artisans and manufacturers to bring you clothing that tells a story.
            </p>
            <p className="text-[#A89BBE] leading-relaxed">
              From the hills of Pokhara to the streets of Kathmandu, we dress Nepal with style, purpose, and pride.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-[#2D0A4E] to-[#5C1F8A] flex items-center justify-center"
          >
            <span className="font-heading text-6xl text-[#BF6FFF]/30 font-bold">GIN</span>
          </motion.div>
        </div>
      </div>

      {/* Values */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <h2 className="font-heading text-3xl font-bold text-[#F5F0FF] text-center mb-12">What We Stand For</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-[#1A0B2E] rounded-xl border border-[#5C1F8A]/20"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#BF6FFF]/10 flex items-center justify-center">
                  <Icon size={28} className="text-[#BF6FFF]" />
                </div>
                <h3 className="font-heading text-lg text-[#F5F0FF] mb-2">{value.title}</h3>
                <p className="text-sm text-[#A89BBE]">{value.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Team Placeholder */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 text-center">
        <h2 className="font-heading text-3xl font-bold text-[#F5F0FF] mb-4">Meet the Team</h2>
        <p className="text-[#A89BBE] mb-8">The passionate people behind Get It Nepal.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="p-6 bg-[#1A0B2E] rounded-xl border border-[#5C1F8A]/20">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-[#2D0A4E] flex items-center justify-center">
                <Users size={32} className="text-[#BF6FFF]" />
              </div>
              <h4 className="font-heading text-lg text-[#F5F0FF]">Team Member</h4>
              <p className="text-sm text-[#A89BBE]">Role</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 text-center">
        <h2 className="font-heading text-3xl font-bold text-[#F5F0FF] mb-4">Ready to Find Your Style?</h2>
        <p className="text-[#A89BBE] mb-6">Join thousands of style-forward Nepalis.</p>
        <Link href="/shop"><Button size="lg">Shop the Collection</Button></Link>
      </div>
    </div>
  );
}