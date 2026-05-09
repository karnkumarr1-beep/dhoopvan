'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Instagram, Youtube, Facebook } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import toast from 'react-hot-toast';
import { Footer } from '@/components/layout/Footer';

export default function ContactPage() {
  const [form, setForm] = useState({ name:'', email:'', phone:'', subject:'', message:'' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) { toast.error('Please fill required fields'); return; }
    setLoading(true);
    try {
      await addDoc(collection(db, 'contact_submissions'), { ...form, createdAt: serverTimestamp(), status: 'unread' });
      toast.success('Message sent! We will respond within 24 hours. 🙏');
      setForm({ name:'', email:'', phone:'', subject:'', message:'' });
    } catch { toast.error('Something went wrong. Please try again.'); } finally { setLoading(false); }
  };

  return (
    <>
      <div className="min-h-screen bg-obsidian pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} className="text-center space-y-4 mb-16">
            <p className="text-gold text-xs tracking-[0.4em] uppercase font-body">Get in Touch</p>
            <h1 className="font-display text-6xl text-cream">Let us <span className="text-gold-gradient">Connect</span></h1>
            <p className="text-cream/40 font-body text-sm max-w-md mx-auto">Questions, bulk orders, or just want to share how DHOOPVAN touched your life?</p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div initial={{opacity:0,x:-60}} animate={{opacity:1,x:0}} transition={{duration:0.8}} className="space-y-8">
              <div className="space-y-4">
                {[{icon:Mail,label:'Email',value:'hello@dhoopvan.com',sub:'Response within 24 hours'},{icon:Phone,label:'WhatsApp',value:'+91 98765 43210',sub:'Mon-Sat, 9am - 7pm IST'},{icon:MapPin,label:'Location',value:'Ghaziabad, Uttar Pradesh',sub:'India'}].map((item)=>(
                  <div key={item.label} className="flex gap-5 glass rounded-2xl p-5">
                    <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center flex-shrink-0"><item.icon className="w-5 h-5 text-gold" /></div>
                    <div><p className="text-gold text-xs tracking-wider uppercase font-body">{item.label}</p><p className="font-display text-xl text-cream">{item.value}</p><p className="text-cream/30 text-xs font-body">{item.sub}</p></div>
                  </div>
                ))}
              </div>
              <div className="glass rounded-3xl p-6 space-y-4">
                <p className="font-display text-xl text-cream">Follow Us</p>
                <div className="flex gap-4">
                  {[{Icon:Instagram,label:'@dhoopvan'},{Icon:Youtube,label:'DHOOPVAN'},{Icon:Facebook,label:'DHOOPVAN'}].map(({Icon,label})=>(
                    <a key={label} href="#" className="flex-1 glass-gold rounded-2xl p-4 text-center hover:bg-gold/10 transition-all group"><Icon className="w-5 h-5 text-gold mx-auto mb-2 group-hover:scale-110 transition-transform" /><p className="text-cream/40 text-xs font-body">{label}</p></a>
                  ))}
                </div>
              </div>
              <div className="glass rounded-3xl overflow-hidden h-48 relative">
                <div className="absolute inset-0 flex items-center justify-center"><div className="text-center space-y-2"><MapPin className="w-8 h-8 text-gold mx-auto" /><p className="font-display text-lg text-cream">Ghaziabad, UP</p><p className="text-cream/30 text-xs font-body">Uttar Pradesh, India</p></div></div>
                <div className="absolute inset-0 opacity-10" style={{backgroundImage:`radial-gradient(circle at 1px 1px, rgba(201,168,76,0.4) 1px, transparent 0)`,backgroundSize:'30px 30px'}} />
              </div>
            </motion.div>

            <motion.div initial={{opacity:0,x:60}} animate={{opacity:1,x:0}} transition={{duration:0.8}}>
              <form onSubmit={handleSubmit} className="glass rounded-3xl p-8 space-y-6">
                <div className="space-y-2"><p className="font-display text-2xl text-cream">Send a Message</p><p className="text-cream/30 text-xs font-body">We read every message and respond personally</p></div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2"><label className="text-cream/50 text-xs tracking-wider uppercase font-body">Name *</label><input type="text" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name" className="premium-input w-full px-4 py-3 rounded-xl text-sm font-body" required /></div>
                  <div className="space-y-2"><label className="text-cream/50 text-xs tracking-wider uppercase font-body">Phone</label><input type="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+91 xxxxx xxxxx" className="premium-input w-full px-4 py-3 rounded-xl text-sm font-body" /></div>
                </div>
                <div className="space-y-2"><label className="text-cream/50 text-xs tracking-wider uppercase font-body">Email *</label><input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="your@email.com" className="premium-input w-full px-4 py-3 rounded-xl text-sm font-body" required /></div>
                <div className="space-y-2"><label className="text-cream/50 text-xs tracking-wider uppercase font-body">Subject</label>
                  <select value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} className="premium-input w-full px-4 py-3 rounded-xl text-sm font-body">
                    <option value="">Select a topic</option><option value="order">Order Inquiry</option><option value="bulk">Bulk Order</option><option value="product">Product Question</option><option value="feedback">Feedback</option>
                  </select>
                </div>
                <div className="space-y-2"><label className="text-cream/50 text-xs tracking-wider uppercase font-body">Message *</label><textarea value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tell us what is on your mind..." rows={5} className="premium-input w-full px-4 py-3 rounded-xl text-sm font-body resize-none" required /></div>
                <motion.button type="submit" disabled={loading} whileHover={{scale:1.02}} whileTap={{scale:0.98}} className="btn-gold w-full py-4 rounded-full text-sm tracking-widest flex items-center justify-center gap-3 disabled:opacity-50">
                  {loading?<div className="w-4 h-4 border-2 border-obsidian/30 border-t-obsidian rounded-full animate-spin" />:<Send className="w-4 h-4" />}
                  {loading?'Sending...':'Send Message'}
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
