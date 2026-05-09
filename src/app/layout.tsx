// src/app/layout.tsx
import type { Metadata } from 'next';
import '@/styles/globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { CartDrawer } from '@/components/layout/CartDrawer';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@/components/layout/AuthProvider';

export const metadata: Metadata = {
  title: 'DHOOPVAN — Purity of Nature, Fragrance of Devotion',
  description: 'Premium Sambrani Dhoop Cups crafted from pure herbal ingredients. Rose, Mogra, Guggal, Loban, Sandal — sacred fragrances for your spiritual practice.',
  keywords: 'sambrani dhoop, herbal incense, spiritual fragrance, puja dhoop, natural incense, dhoopvan',
  openGraph: {
    title: 'DHOOPVAN',
    description: 'Purity of Nature, Fragrance of Devotion',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-obsidian text-cream font-body antialiased">
        <AuthProvider>
          <CustomCursor />
          <Navbar />
          <CartDrawer />
          <main>{children}</main>
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: '#1C3A2D',
                color: '#F5EDD6',
                border: '1px solid rgba(201,168,76,0.3)',
                fontFamily: 'var(--font-body)',
              },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
