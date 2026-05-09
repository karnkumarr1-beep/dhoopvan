'use client';
// src/app/products/page.tsx
import { motion } from 'framer-motion';
import { products } from '@/lib/products';
import { ProductCard } from '@/components/ui/ProductCard';
import { Footer } from '@/components/layout/Footer';

export default function ProductsPage() {
  return (
    <>
      <div className="min-h-screen bg-obsidian pt-28 pb-20">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-6 mb-20"
          >
            <div className="relative inline-block">
              <div className="absolute -inset-4 rounded-full bg-gold/5 blur-xl" />
              <p className="relative text-gold text-xs tracking-[0.4em] uppercase font-body">Sacred Collection 2025</p>
            </div>
            <h1 className="font-display text-6xl lg:text-7xl text-cream leading-none">
              All <span className="text-gold-gradient">Fragrances</span>
            </h1>
            <p className="text-cream/40 font-body max-w-lg mx-auto text-sm leading-relaxed">
              Five sacred fragrances, each telling the story of India's ancient herbal wisdom. 
              Choose the fragrance that speaks to your soul.
            </p>
          </motion.div>

          {/* Filter bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-3 justify-center mb-16"
          >
            {['All', 'Bestseller', 'Premium', 'Most Sacred', 'Pure & Natural'].map((tag) => (
              <button
                key={tag}
                className={`px-5 py-2 rounded-full text-xs tracking-wider font-body transition-all ${
                  tag === 'All'
                    ? 'btn-gold'
                    : 'glass text-cream/50 hover:text-gold hover:border-gold border border-white/10'
                }`}
              >
                {tag}
              </button>
            ))}
          </motion.div>

          {/* Products grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-24 space-y-6"
          >
            <div className="glass-gold rounded-3xl p-10 max-w-2xl mx-auto">
              <p className="font-display text-3xl text-cream mb-4">Can't decide? Try them all.</p>
              <p className="text-cream/40 text-sm font-body mb-6">Get our Sacred Collection Bundle — all 5 fragrances at a special price.</p>
              <button className="btn-gold px-10 py-4 rounded-full text-sm tracking-widest">
                Sacred Bundle — ₹599
              </button>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </>
  );
}
