import type { Metadata } from 'next';
import { Playfair_Display, Inter, DM_Mono } from 'next/font/google';
import './globals.css';
import { ClientLayout } from '@/components/layout/ClientLayout';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Get It Nepal — Shop Fashion Online in Nepal | Free Delivery',
  description: 'Clothing for every body, every age, every story — delivered across Nepal. Shop men\'s and women\'s fashion at Get It Nepal.',
  openGraph: {
    title: 'Get It Nepal — Style Without Borders',
    description: 'Clothing for every body, every age, every story — delivered across Nepal.',
    siteName: 'Get It Nepal',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} ${dmMono.variable}`}>
      <body className="min-h-screen bg-[#0F0714] text-[#F5F0FF] font-body antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}