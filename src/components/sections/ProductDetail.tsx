'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Zap, Star, Check, ArrowLeft } from 'lucide-react';
import { Product } from '@/lib/products';
import { useCartStore } from '@/store/cartStore';
import Link from 'next/link';
import toast from 'react-hot-toast';

export function ProductDetail({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'benefits'|'ingredients'|'usage'>('benefits');
  const { addItem, openCart } = useCartStore();
  const handleAdd = () => { addItem(product, quantity); toast.success(`${product.name} added 🙏`); setTimeout(openCart, 300); };

  return (
    <div className="min-h-screen bg-obsidian pt-24">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <Link href="/products" className="inline-flex items-center gap-2 text-cream/40 hover:text-gold text-sm font-body tracking-wider transition-colors mb-12"><ArrowLeft className="w-4 h-4" />All Products</Link>
        </motion.div>
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Visual */}
          <motion.div initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="sticky top-28">
            <div className="relative rounded-3xl overflow-hidden aspect-square flex items-center justify-center" style={{ background: `radial-gradient(ellipse at center, ${product.color}40 0%, transparent 100%)`, border: `1px solid ${product.accentColor}20` }}>
              {[...Array(3)].map((_,i)=>(
                <motion.div key={i} className="absolute rounded-full border" style={{ inset:`${i*60}px`, borderColor:`${product.accentColor}${15-i*4}` }} animate={{ rotate: i%2===0?360:-360 }} transition={{ duration:30+i*15, repeat:Infinity, ease:'linear' }} />
              ))}
              <motion.div animate={{ y:[0,-15,0] }} transition={{ duration:5, repeat:Infinity }} className="relative z-10 text-[180px] leading-none">{product.emoji}</motion.div>
              {product.badge && <div className="absolute top-6 left-6"><span className="px-4 py-2 rounded-full text-xs tracking-[0.2em] uppercase font-body" style={{ background:`${product.color}60`, color:product.accentColor, border:`1px solid ${product.accentColor}40` }}>{product.badge}</span></div>}
            </div>
            <div className="grid grid-cols-3 gap-4 mt-6">
              {[{l:'Contents',v:product.sticks},{l:'Burn Time',v:product.burnTime},{l:'Weight',v:product.weight}].map(d=>(
                <div key={d.l} className="glass rounded-2xl p-4 text-center"><p className="text-gold font-display text-xl">{d.v}</p><p className="text-cream/30 text-xs tracking-wider uppercase font-body">{d.l}</p></div>
              ))}
            </div>
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="space-y-8">
            <div>
              <p className="text-gold/60 text-xs tracking-[0.3em] uppercase font-body mb-2">{product.subtitle}</p>
              <h1 className="font-display text-5xl text-cream mb-3">{product.name}</h1>
              <p className="text-cream/50 font-body leading-relaxed">{product.description}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex">{[...Array(5)].map((_,i)=><Star key={i} className="w-4 h-4 fill-gold text-gold" />)}</div>
              <span className="text-cream font-body font-medium">{product.rating}</span>
              <span className="text-cream/30 font-body text-sm">({product.reviews} reviews)</span>
            </div>
            <div className="flex items-end gap-4">
              <p className="font-display text-5xl text-gold">Rs.{product.price}</p>
              <p className="text-cream/30 text-xl line-through font-body mb-1">Rs.{product.originalPrice}</p>
              <span className="glass-gold text-gold text-xs px-3 py-1 rounded-full font-body mb-1">{Math.round((1-product.price/product.originalPrice)*100)}% OFF</span>
            </div>
            <div className="divider-gold" />
            <p className="text-cream/50 font-body text-sm leading-relaxed">{product.longDescription}</p>

            {/* Tabs */}
            <div>
              <div className="flex gap-1 glass rounded-2xl p-1 mb-6">
                {(['benefits','ingredients','usage'] as const).map(tab=>(
                  <button key={tab} onClick={()=>setActiveTab(tab)} className={`flex-1 py-2.5 rounded-xl text-xs tracking-wider uppercase font-body transition-all ${activeTab===tab?'bg-gold text-obsidian font-semibold':'text-cream/40 hover:text-cream'}`}>{tab}</button>
                ))}
              </div>
              <div className="space-y-3">
                {activeTab==='benefits'&&product.benefits.map((b,i)=>(
                  <motion.div key={b} initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{delay:i*0.05}} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5"><Check className="w-3 h-3 text-gold" /></div>
                    <p className="text-cream/60 text-sm font-body">{b}</p>
                  </motion.div>
                ))}
                {activeTab==='ingredients'&&<div className="flex flex-wrap gap-2">{product.ingredients.map((ing,i)=><motion.span key={ing} initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} transition={{delay:i*0.05}} className="glass-gold text-gold text-xs px-4 py-2 rounded-full font-body tracking-wider">{ing}</motion.span>)}</div>}
                {activeTab==='usage'&&product.usage.map((step,i)=>(
                  <motion.div key={step} initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{delay:i*0.05}} className="flex items-start gap-4">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-obsidian text-xs font-bold flex-shrink-0 mt-0.5 font-body" style={{background:'linear-gradient(135deg,#C9A84C,#E2C56A)'}}>{i+1}</div>
                    <p className="text-cream/60 text-sm font-body leading-relaxed">{step}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="divider-gold" />
            <div className="flex items-center gap-6">
              <span className="text-cream/40 text-sm font-body tracking-wider uppercase">Quantity</span>
              <div className="flex items-center gap-4 glass rounded-full px-2 py-1">
                <button onClick={()=>setQuantity(Math.max(1,quantity-1))} className="w-8 h-8 rounded-full flex items-center justify-center text-cream/60 hover:text-gold transition-colors"><Minus className="w-4 h-4" /></button>
                <span className="text-cream font-display text-xl w-6 text-center">{quantity}</span>
                <button onClick={()=>setQuantity(quantity+1)} className="w-8 h-8 rounded-full flex items-center justify-center text-cream/60 hover:text-gold transition-colors"><Plus className="w-4 h-4" /></button>
              </div>
              <span className="text-gold font-display text-2xl">Rs.{product.price*quantity}</span>
            </div>
            <div className="flex gap-4">
              <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.98}} onClick={handleAdd} className="btn-outline-gold flex-1 py-4 rounded-full text-sm tracking-widest flex items-center justify-center gap-2"><ShoppingBag className="w-4 h-4" />Add to Cart</motion.button>
              <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.98}} className="btn-gold flex-1 py-4 rounded-full text-sm tracking-widest flex items-center justify-center gap-2"><Zap className="w-4 h-4" />Buy Now</motion.button>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              {[{e:'🚚',l:'Free Shipping',s:'Above Rs.499'},{e:'🔄',l:'Easy Returns',s:'7 Day Policy'},{e:'💳',l:'Secure Payment',s:'UPI · COD · Cards'}].map(b=>(
                <div key={b.l} className="glass rounded-2xl p-3 space-y-1"><div className="text-2xl">{b.e}</div><p className="text-cream text-xs font-body font-medium">{b.l}</p><p className="text-cream/30 text-[10px] font-body">{b.s}</p></div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
