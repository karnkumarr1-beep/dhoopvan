'use client';
// src/components/ui/ProductCard.tsx
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Star, ShoppingBag, ArrowUpRight } from 'lucide-react';
import { Product } from '@/lib/products';
import { useCartStore } from '@/store/cartStore';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem, openCart } = useCartStore();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
    toast.success(`${product.name} added to cart 🙏`, {
      icon: product.emoji,
    });
    setTimeout(openCart, 300);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link href={`/product/${product.id}`}>
        <motion.div
          whileHover={{ y: -8 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="group relative glass rounded-3xl overflow-hidden cursor-pointer"
          style={{ boxShadow: `0 0 0 1px rgba(255,255,255,0.06)` }}
        >
          {/* Badge */}
          {product.badge && (
            <div className="absolute top-4 left-4 z-10">
              <span className="glass-gold text-gold text-[10px] tracking-[0.2em] uppercase font-body px-3 py-1 rounded-full">
                {product.badge}
              </span>
            </div>
          )}

          {/* Product visual area */}
          <div
            className="relative h-56 flex items-center justify-center overflow-hidden"
            style={{
              background: `radial-gradient(ellipse at center, ${product.color}40 0%, transparent 70%)`,
            }}
          >
            {/* Background glow */}
            <motion.div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(ellipse at center, ${product.color}20 0%, transparent 70%)`,
              }}
              animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            {/* Decorative circles */}
            <div
              className="absolute w-32 h-32 rounded-full border opacity-10"
              style={{ borderColor: product.accentColor }}
            />
            <div
              className="absolute w-48 h-48 rounded-full border opacity-5"
              style={{ borderColor: product.accentColor }}
            />

            {/* Product emoji/icon */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="text-8xl relative z-10 group-hover:scale-110 transition-transform duration-500"
            >
              {product.emoji}
            </motion.div>

            {/* Smoke wisps */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 opacity-20">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="absolute left-0 w-1 rounded-full bg-cream/50"
                  style={{
                    height: `${20 + i * 10}px`,
                    animation: `smokeRise${i + 1} ${3 + i}s ease-out infinite ${i * 0.5}s`,
                    filter: 'blur(1px)',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-4">
            {/* Name & subtitle */}
            <div>
              <p className="text-cream/40 text-xs tracking-[0.2em] uppercase font-body">{product.subtitle}</p>
              <h3 className="font-display text-2xl text-cream mt-1 group-hover:text-gold transition-colors duration-300">
                {product.name}
              </h3>
            </div>

            {/* Description */}
            <p className="text-cream/40 text-sm font-body leading-relaxed line-clamp-2">
              {product.description}
            </p>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-3 h-3"
                    fill={i < Math.floor(product.rating) ? '#C9A84C' : 'transparent'}
                    stroke={i < Math.floor(product.rating) ? '#C9A84C' : '#C9A84C40'}
                  />
                ))}
              </div>
              <span className="text-cream/40 text-xs font-body">({product.reviews})</span>
            </div>

            {/* Details row */}
            <div className="flex gap-3">
              {[
                { label: 'Cups', value: product.sticks },
                { label: 'Burn', value: product.burnTime },
                { label: 'Weight', value: product.weight },
              ].map((d) => (
                <div key={d.label} className="flex-1 text-center glass rounded-xl py-2">
                  <p className="text-gold text-xs font-body font-medium">{d.value}</p>
                  <p className="text-cream/30 text-[10px] uppercase tracking-wider font-body">{d.label}</p>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="divider-gold" />

            {/* Price & CTA */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-cream/30 text-xs line-through font-body">₹{product.originalPrice}</p>
                <p className="font-display text-2xl text-gold">₹{product.price}</p>
              </div>
              <div className="flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAddToCart}
                  className="btn-gold px-4 py-3 rounded-xl text-xs tracking-wider flex items-center gap-2"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Add
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-outline-gold p-3 rounded-xl"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
