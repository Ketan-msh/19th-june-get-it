'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { useToastStore } from '@/stores/toastStore';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const { addToast } = useToastStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      addToast("You're in! 🎉 Welcome to the Get It Nepal community.", 'success');
      setEmail('');
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-16">
      <div className="bg-[#1A0B2E] rounded-2xl border border-[#5C1F8A]/30 p-10 md:p-16 text-center">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#F5F0FF] mb-3">
          Get Exclusive Drops First
        </h2>
        <p className="text-[#A89BBE] mb-8 max-w-md mx-auto">
          Join 10,000+ style-forward Nepalis. No spam, just fits.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="flex-1 px-4 py-3 rounded-xl bg-[#0F0714] border border-[#5C1F8A] text-[#F5F0FF] placeholder:text-[#A89BBE] focus:outline-none focus:border-[#BF6FFF]"
          />
          <Button type="submit">Subscribe</Button>
        </form>
      </div>
    </section>
  );
}