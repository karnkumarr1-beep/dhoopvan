'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, Tag, Truck, Shield } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { Footer } from '@/components/layout/Footer';

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, total } = useCartStore();
  const { user } = useAuthStore();
  const [step, setStep] = useState('cart');
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState({ name: '', phone: '', pincode: '', address: '', city: '', state: '' });
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const subtotal = total();
  const shipping = subtotal >= 499 ? 0 : 49;
  const discount = subtotal >= 999 ? Math.floor(subtotal * 0.1) : 0;
  const finalTotal = subtotal + shipping - discount;

  const handlePlaceOrder = async () => {
    if (!address.name || !address.phone || !address.address || !address.city || !address.pincode) { toast.error('Please fill all delivery details'); return; }
    setLoading(true);
    try {
      await addDoc(collection(db, 'orders'), { items: items.map(i => ({ productId: i.product.id, productName: i.product.name, price: i.product.price, quantity: i.quantity })), address, paymentMethod, subtotal, shipping, discount, total: finalTotal, status: 'confirmed', userId: user?.uid || 'guest', createdAt: serverTimestamp() });
      clearCart(); setStep('success'); toast.success('Order placed! 🙏');
    } catch { toast.error('Failed. Please try again.'); } finally { setLoading(false); }
  };

  if (step === 'success') return (
    <><div className="min-h-screen bg-obsidian flex items-center justify-center pt-20">
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-8 max-w-md mx-6">
        <motion.div animate={{ y: [0, -15, 0] }} transition={{ duration: 3, repeat: Infinity }} className="text-9xl">🙏</motion.div>
        <div><h2 className="font-display text-5xl text-cream mb-4">Order Confirmed!</h2><p className="text-cream/40 font-body text-sm">Your sacred fragrances are on their way.</p></div>
        <div className="flex gap-4"><Link href="/" className="flex-1"><button className="btn-gold w-full py-4 rounded-full text-xs tracking-widest">Back to Home</button></Link><Link href="/products" className="flex-1"><button className="btn-outline-gold w-full py-4 rounded-full text-xs tracking-widest">Shop More</button></Link></div>
      </motion.div>
    </div><Footer /></>
  );

  return (
    <><div className="min-h-screen bg-obsidian pt-28 pb-20"><div className="max-w-7xl mx-auto px-6">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
        <Link href="/products" className="inline-flex items-center gap-2 text-cream/40 hover:text-gold text-sm font-body tracking-wider transition-colors mb-6"><ArrowLeft className="w-4 h-4" />Continue Shopping</Link>
        <h1 className="font-display text-5xl text-cream">{step === 'cart' ? 'Your ' : 'Delivery '}<span className="text-gold-gradient">{step === 'cart' ? 'Cart' : 'Details'}</span></h1>
      </motion.div>
      {items.length === 0 && step === 'cart' ? (
        <div className="text-center py-32 space-y-6"><div className="text-8xl">🪔</div><p className="font-display text-3xl text-cream/40">Your cart awaits</p><Link href="/products"><button className="btn-gold px-10 py-4 rounded-full text-sm tracking-widest">Explore Collection</button></Link></div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence mode="wait">
              {step === 'cart' ? (
                <motion.div key="cart" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                  {items.map((item) => (
                    <motion.div key={item.product.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -30 }} className="glass rounded-3xl p-6 flex gap-6 items-center">
                      <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0" style={{ background: `${item.product.color}25` }}>{item.product.emoji}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start"><div><p className="font-display text-xl text-cream">{item.product.name}</p><p className="text-cream/30 text-xs font-body">{item.product.weight}</p></div><button onClick={() => removeItem(item.product.id)} className="text-cream/20 hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button></div>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-3 glass rounded-full px-2 py-1">
                            <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="w-7 h-7 rounded-full flex items-center justify-center text-cream/50 hover:text-gold"><Minus className="w-3 h-3" /></button>
                            <span className="text-cream font-body text-sm w-4 text-center">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="w-7 h-7 rounded-full flex items-center justify-center text-cream/50 hover:text-gold"><Plus className="w-3 h-3" /></button>
                          </div>
                          <p className="font-display text-2xl text-gold">Rs.{item.product.price * item.quantity}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div key="checkout" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="space-y-6">
                  <div className="glass rounded-3xl p-8 space-y-6">
                    <p className="font-display text-2xl text-cream">Delivery Address</p>
                    <div className="grid grid-cols-2 gap-4">
                      {[{k:'name',l:'Full Name *',p:'Your name',t:'text'},{k:'phone',l:'Phone *',p:'+91 xxxxx',t:'tel'}].map(f=>(
                        <div key={f.k} className="space-y-2"><label className="text-cream/40 text-xs uppercase tracking-wider font-body">{f.l}</label><input type={f.t} value={address[f.k as keyof typeof address]} onChange={e=>setAddress({...address,[f.k]:e.target.value})} className="premium-input w-full px-4 py-3 rounded-xl text-sm font-body" placeholder={f.p} /></div>
                      ))}
                    </div>
                    <div className="space-y-2"><label className="text-cream/40 text-xs uppercase tracking-wider font-body">Address *</label><textarea value={address.address} onChange={e=>setAddress({...address,address:e.target.value})} rows={2} className="premium-input w-full px-4 py-3 rounded-xl text-sm font-body resize-none" placeholder="House no, Street, Area..." /></div>
                    <div className="grid grid-cols-3 gap-4">
                      {[{k:'city',l:'City *',p:'City'},{k:'state',l:'State',p:'State'},{k:'pincode',l:'Pincode *',p:'110001'}].map(f=>(
                        <div key={f.k} className="space-y-2"><label className="text-cream/40 text-xs uppercase tracking-wider font-body">{f.l}</label><input type="text" value={address[f.k as keyof typeof address]} onChange={e=>setAddress({...address,[f.k]:e.target.value})} className="premium-input w-full px-4 py-3 rounded-xl text-sm font-body" placeholder={f.p} /></div>
                      ))}
                    </div>
                  </div>
                  <div className="glass rounded-3xl p-8 space-y-5">
                    <p className="font-display text-2xl text-cream">Payment Method</p>
                    <div className="space-y-3">
                      {[{k:'cod',l:'Cash on Delivery',s:'Pay when you receive',e:'💵'},{k:'upi',l:'UPI Payment',s:'GPay, PhonePe, Paytm',e:'📱'},{k:'card',l:'Debit / Credit Card',s:'Visa, Mastercard, RuPay',e:'💳'}].map(m=>(
                        <button key={m.k} onClick={()=>setPaymentMethod(m.k)} className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all ${paymentMethod===m.k?'border-gold bg-gold/5':'border-white/10 glass'}`}>
                          <span className="text-2xl">{m.e}</span><div className="flex-1 text-left"><p className="text-cream font-body text-sm font-medium">{m.l}</p><p className="text-cream/30 font-body text-xs">{m.s}</p></div>
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod===m.k?'border-gold':'border-white/20'}`}>{paymentMethod===m.k&&<div className="w-2.5 h-2.5 rounded-full bg-gold" />}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div><div className="glass rounded-3xl p-6 space-y-5 sticky top-24">
            <p className="font-display text-2xl text-cream">Order Summary</p>
            <div className="space-y-3 max-h-48 overflow-y-auto">
              {items.map(item=>(
                <div key={item.product.id} className="flex items-center gap-3"><span className="text-xl">{item.product.emoji}</span><div className="flex-1 min-w-0"><p className="text-cream/80 text-sm font-body truncate">{item.product.name}</p><p className="text-cream/30 text-xs font-body">x{item.quantity}</p></div><p className="text-gold font-body text-sm">Rs.{item.product.price*item.quantity}</p></div>
              ))}
            </div>
            <div className="divider-gold" />
            <div className="space-y-3">
              <div className="flex justify-between"><span className="text-cream/40 text-sm font-body">Subtotal</span><span className="text-cream text-sm font-body">Rs.{subtotal}</span></div>
              <div className="flex justify-between"><span className="text-cream/40 text-sm font-body">Shipping</span><span className={`text-sm font-body ${shipping===0?'text-green-400':'text-cream'}`}>{shipping===0?'FREE':`Rs.${shipping}`}</span></div>
              {discount>0&&<div className="flex justify-between"><span className="text-cream/40 text-sm font-body">Discount</span><span className="text-green-400 text-sm font-body">-Rs.{discount}</span></div>}
              <div className="divider-gold" />
              <div className="flex justify-between items-center"><span className="text-cream font-display text-xl">Total</span><span className="font-display text-3xl text-gold">Rs.{finalTotal}</span></div>
            </div>
            <div className="flex gap-3 text-center">
              {[{icon:Truck,l:'3-5 Days'},{icon:Shield,l:'Secure'},{icon:ShoppingBag,l:'Returns'}].map(({icon:Icon,l})=>(
                <div key={l} className="flex-1 glass rounded-xl py-2 space-y-1"><Icon className="w-4 h-4 text-gold mx-auto" /><p className="text-cream/30 text-[10px] font-body">{l}</p></div>
              ))}
            </div>
            {step==='cart'?(<motion.button whileHover={{scale:1.02}} whileTap={{scale:0.98}} onClick={()=>setStep('checkout')} className="btn-gold w-full py-4 rounded-full text-sm tracking-widest">Proceed to Checkout</motion.button>):(
              <div className="space-y-3">
                <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.98}} onClick={handlePlaceOrder} disabled={loading} className="btn-gold w-full py-4 rounded-full text-sm tracking-widest disabled:opacity-50 flex items-center justify-center gap-2">
                  {loading&&<div className="w-4 h-4 border-2 border-obsidian/30 border-t-obsidian rounded-full animate-spin" />}Place Order 🙏
                </motion.button>
                <button onClick={()=>setStep('cart')} className="btn-outline-gold w-full py-3 rounded-full text-xs tracking-widest">Back to Cart</button>
              </div>
            )}
          </div></div>
        </div>
      )}
    </div></div><Footer /></>
  );
}
