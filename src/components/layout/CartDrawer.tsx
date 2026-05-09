'use client';
// src/components/layout/CartDrawer.tsx
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2, Plus, Minus } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import Link from 'next/link';

export function CartDrawer() {
  const { isOpen, closeCart, items, removeItem, updateQuantity, total, itemCount } = useCartStore();
  const totalAmount = total();
  const count = itemCount();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-60 bg-obsidian/70 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-0 top-0 h-full w-full max-w-md z-70 glass border-l border-white/10 flex flex-col"
            style={{ zIndex: 60 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-gold" />
                <span className="font-display text-xl text-cream tracking-wider">Your Cart</span>
                {count > 0 && (
                  <span className="w-6 h-6 bg-gold/20 text-gold text-xs rounded-full flex items-center justify-center font-body">
                    {count}
                  </span>
                )}
              </div>
              <button onClick={closeCart} className="p-2 text-cream/50 hover:text-cream transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <div className="text-6xl">🪔</div>
                  <p className="font-display text-2xl text-cream/40">Your cart is empty</p>
                  <p className="text-cream/30 text-sm font-body">Add some sacred fragrances</p>
                  <button
                    onClick={closeCart}
                    className="btn-outline-gold px-6 py-3 rounded-full text-sm mt-2"
                  >
                    <Link href="/products">Explore Products</Link>
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div
                    key={item.product.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex gap-4 glass rounded-2xl p-4"
                  >
                    {/* Product icon */}
                    <div
                      className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl flex-shrink-0"
                      style={{ background: `${item.product.color}30` }}
                    >
                      {item.product.emoji}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="font-display text-lg text-cream truncate">{item.product.name}</p>
                      <p className="text-gold text-sm font-body font-medium">₹{item.product.price}</p>

                      {/* Qty controls */}
                      <div className="flex items-center gap-3 mt-2">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center text-cream/60 hover:text-gold hover:border-gold transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-cream text-sm font-body w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center text-cream/60 hover:text-gold hover:border-gold transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="ml-auto text-cream/30 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-white/10 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-cream/60 font-body text-sm tracking-wider uppercase">Total</span>
                  <span className="font-display text-2xl text-gold">₹{totalAmount}</span>
                </div>
                <p className="text-cream/30 text-xs font-body text-center">Free shipping above ₹499 · Cash on Delivery available</p>
                <Link href="/cart" onClick={closeCart}>
                  <button className="btn-gold w-full py-4 rounded-full text-sm tracking-widest font-semibold">
                    Proceed to Checkout
                  </button>
                </Link>
                <button
                  onClick={closeCart}
                  className="btn-outline-gold w-full py-3 rounded-full text-sm tracking-wider"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
