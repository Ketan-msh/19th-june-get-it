'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useToastStore } from '@/stores/toastStore';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const { addToast } = useToastStore();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Message sent! We\'ll get back to you soon.', 'success');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen pt-24 md:pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-[#F5F0FF] mb-2">Get in Touch</h1>
        <p className="text-[#A89BBE] mb-10">We'd love to hear from you. Drop us a message anytime.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Form */}
          <div className="md:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-[#A89BBE] mb-1 block">Name *</label>
                  <input type="text" name="name" required value={form.name} onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg bg-[#0F0714] border border-[#5C1F8A] text-[#F5F0FF] placeholder:text-[#A89BBE] focus:outline-none focus:border-[#BF6FFF]" />
                </div>
                <div>
                  <label className="text-sm text-[#A89BBE] mb-1 block">Email *</label>
                  <input type="email" name="email" required value={form.email} onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg bg-[#0F0714] border border-[#5C1F8A] text-[#F5F0FF] placeholder:text-[#A89BBE] focus:outline-none focus:border-[#BF6FFF]" />
                </div>
              </div>
              <div>
                <label className="text-sm text-[#A89BBE] mb-1 block">Subject *</label>
                <input type="text" name="subject" required value={form.subject} onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-[#0F0714] border border-[#5C1F8A] text-[#F5F0FF] placeholder:text-[#A89BBE] focus:outline-none focus:border-[#BF6FFF]" />
              </div>
              <div>
                <label className="text-sm text-[#A89BBE] mb-1 block">Message *</label>
                <textarea name="message" required value={form.message} onChange={handleChange} rows={5}
                  className="w-full px-4 py-2.5 rounded-lg bg-[#0F0714] border border-[#5C1F8A] text-[#F5F0FF] placeholder:text-[#A89BBE] focus:outline-none focus:border-[#BF6FFF]" />
              </div>
              <Button type="submit">
                <Send size={16} className="mr-2" /> Send Message
              </Button>
            </form>
          </div>

          {/* Info Sidebar */}
          <div className="space-y-6">
            <div className="bg-[#1A0B2E] rounded-xl p-6 border border-[#5C1F8A]/20">
              <h3 className="font-heading text-lg text-[#F5F0FF] mb-4">Contact Info</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3 text-sm">
                  <Mail size={18} className="mt-0.5 text-[#BF6FFF] shrink-0" />
                  <div>
                    <p className="text-[#F5F0FF] font-medium">Email</p>
                    <p className="text-[#A89BBE]">hello@getitnepal.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-sm">
                  <Phone size={18} className="mt-0.5 text-[#BF6FFF] shrink-0" />
                  <div>
                    <p className="text-[#F5F0FF] font-medium">Phone / WhatsApp</p>
                    <p className="text-[#A89BBE]">+977-1-4XXXXXX</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-sm">
                  <MapPin size={18} className="mt-0.5 text-[#BF6FFF] shrink-0" />
                  <div>
                    <p className="text-[#F5F0FF] font-medium">Address</p>
                    <p className="text-[#A89BBE]">Kathmandu, Nepal</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="aspect-[4/3] rounded-xl bg-[#1A0B2E] border border-[#5C1F8A]/20 flex items-center justify-center">
              <div className="text-center">
                <MapPin size={32} className="mx-auto text-[#BF6FFF] mb-2" />
                <p className="text-sm text-[#A89BBE]">Get It Nepal HQ</p>
                <p className="text-xs text-[#A89BBE]">Kathmandu, Nepal</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}