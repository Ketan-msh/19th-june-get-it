'use client';

import { Truck, RefreshCw, ShieldCheck, MapPin } from 'lucide-react';

const signals = [
  { icon: Truck, title: 'Free Delivery', desc: 'Orders above NPR 2,000 across Nepal' },
  { icon: RefreshCw, title: 'Easy Returns', desc: '7-day hassle-free return policy' },
  { icon: ShieldCheck, title: 'Secure Checkout', desc: 'Safe & encrypted transactions' },
  { icon: MapPin, title: "Nepal's Own", desc: 'Proudly Nepali, globally inspired' },
];

export function TrustSignals() {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {signals.map((signal) => {
          const Icon = signal.icon;
          return (
            <div key={signal.title} className="text-center p-6 bg-[#1A0B2E] rounded-xl border border-[#5C1F8A]/20">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[#BF6FFF]/10 flex items-center justify-center">
                <Icon size={24} className="text-[#BF6FFF]" />
              </div>
              <h4 className="font-semibold text-sm text-[#F5F0FF] mb-1">{signal.title}</h4>
              <p className="text-xs text-[#A89BBE]">{signal.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}