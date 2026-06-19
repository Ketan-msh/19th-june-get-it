'use client';

import { useState } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { CartDrawer } from './CartDrawer';
import { MobileMenu } from './MobileMenu';
import { SearchOverlay } from './SearchOverlay';
import { MobileBottomBar } from './MobileBottomBar';
import { ToastContainer } from '@/components/ui/Toast';

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <Navbar
        onOpenSearch={() => setSearchOpen(true)}
        onOpenMobile={() => setMobileOpen(true)}
      />
      <main className="flex-1">{children}</main>
      <Footer />
      <CartDrawer />
      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <MobileBottomBar onOpenSearch={() => setSearchOpen(true)} />
      <ToastContainer />
    </>
  );
}