'use client';

import Link from 'next/link';
import { Globe, Music2, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0F0714] border-t border-[#5C1F8A]/20 mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Column 1: Brand */}
          <div>
            <Link href="/" className="font-heading text-2xl font-bold text-[#BF6FFF]">
              GET IT <span className="text-[#F5F0FF]">NEPAL</span>
            </Link>
            <p className="text-sm text-[#A89BBE] mt-3 leading-relaxed">
              Clothing for every body, every age, every story — delivered across Nepal.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a href="#" className="p-2 bg-[#1A0B2E] rounded-lg hover:bg-[#2D0A4E] transition-colors" aria-label="Instagram">
                <Globe size={18} className="text-[#A89BBE] hover:text-[#BF6FFF]" />
              </a>
              <a href="#" className="p-2 bg-[#1A0B2E] rounded-lg hover:bg-[#2D0A4E] transition-colors" aria-label="Facebook">
                <Globe size={18} className="text-[#A89BBE] hover:text-[#BF6FFF]" />
              </a>
              <a href="#" className="p-2 bg-[#1A0B2E] rounded-lg hover:bg-[#2D0A4E] transition-colors" aria-label="TikTok">
                <Music2 size={18} className="text-[#A89BBE] hover:text-[#BF6FFF]" />
              </a>
            </div>
          </div>

          {/* Column 2: Shop */}
          <div>
            <h4 className="font-heading text-sm font-semibold text-[#F5F0FF] mb-4">Shop</h4>
            <ul className="space-y-2.5">
              {['Men', 'Women', 'Sale', 'New Arrivals'].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase().replace(' ', '')}`}
                    className="text-sm text-[#A89BBE] hover:text-[#BF6FFF] transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Help */}
          <div>
            <h4 className="font-heading text-sm font-semibold text-[#F5F0FF] mb-4">Help</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Contact Us', href: '/contact' },
                { label: 'Size Guide', href: '#' },
                { label: 'Returns Policy', href: '#' },
                { label: 'FAQs', href: '#' },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#A89BBE] hover:text-[#BF6FFF] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="font-heading text-sm font-semibold text-[#F5F0FF] mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-[#A89BBE]">
                <Mail size={16} className="mt-0.5 shrink-0 text-[#BF6FFF]" />
                hello@getitnepal.com
              </li>
              <li className="flex items-start gap-2 text-sm text-[#A89BBE]">
                <Phone size={16} className="mt-0.5 shrink-0 text-[#BF6FFF]" />
                +977-1-4XXXXXX
              </li>
              <li className="flex items-start gap-2 text-sm text-[#A89BBE]">
                <MapPin size={16} className="mt-0.5 shrink-0 text-[#BF6FFF]" />
                Kathmandu, Nepal
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#5C1F8A]/20 mt-10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#A89BBE]">
            &copy; 2025 Get It Nepal. All rights reserved.
          </p>
          <p className="text-xs text-[#A89BBE]">
            Made with ❤️ in Nepal
          </p>
        </div>
      </div>
    </footer>
  );
}