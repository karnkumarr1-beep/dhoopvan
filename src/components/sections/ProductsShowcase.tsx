'use client';
// src/components/sections/ProductsShowcase.tsx
import { motion } from 'framer-motion';
import { products } from '@/lib/products';
import { ProductCard } from '@/components/ui/ProductCard';
import Link from 'next/link';

export function ProductsShowcase() {
  return (
    <section className="py-32 bg-obsidian relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full bg-forest/8 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center space-y-4 mb-20"
        >
          <p className="text-gold text-xs tracking-[0.3em] uppercase font-body">Sacred Collection</p>
          <h2 className="font-display text-5xl lg:text-6xl text-cream">
            Five Fragrances,<br />
            <span className="text-gold-gradient">One Purpose</span>
          </h2>
          <p className="text-cream/40 font-body text-sm max-w-md mx-auto">
            Each dhoop cup is a unique journey — crafted to create the perfect ambiance for prayer, meditation, and sacred living.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link href="/products">
            <button className="btn-outline-gold px-10 py-4 rounded-full text-sm tracking-widest">
              View Full Collection
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
