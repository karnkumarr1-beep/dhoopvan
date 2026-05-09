'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, updateProfile, signOut } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { useAuthStore } from '@/store/authStore';
import toast from 'react-hot-toast';
import { Eye, EyeOff, Flame, LogOut, User } from 'lucide-react';
import { Footer } from '@/components/layout/Footer';

export default function AuthPage() {
  const [mode, setMode] = useState<'login'|'signup'>('login');
  const [form, setForm] = useState({ name:'', email:'', password:'' });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const { user } = useAuthStore();

  const saveUser = async (uid: string, name: string, email: string) => {
    await setDoc(doc(db, 'users', uid), { name, email, createdAt: serverTimestamp(), orders:[], wishlist:[] }, { merge: true });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true);
    try {
      if (mode==='signup') {
        const { user: u } = await createUserWithEmailAndPassword(auth, form.email, form.password);
        await updateProfile(u, { displayName: form.name });
        await saveUser(u.uid, form.name, form.email);
        toast.success(`Welcome to DHOOPVAN, ${form.name}! 🙏`);
      } else {
        await signInWithEmailAndPassword(auth, form.email, form.password);
        toast.success('Welcome back! 🙏');
      }
    } catch (err: any) {
      const msg = err.code==='auth/email-already-in-use'?'Email already registered':err.code==='auth/wrong-password'?'Invalid password':err.code==='auth/user-not-found'?'No account found':'Something went wrong';
      toast.error(msg);
    } finally { setLoading(false); }
  };

  const handleGoogle = async () => {
    try {
      const { user: u } = await signInWithPopup(auth, new GoogleAuthProvider());
      await saveUser(u.uid, u.displayName||'', u.email||'');
      toast.success(`Welcome, ${u.displayName}! 🙏`);
    } catch { toast.error('Google sign-in failed.'); }
  };

  if (user) return (
    <><div className="min-h-screen bg-obsidian pt-28 pb-20 flex items-center justify-center">
      <motion.div initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} className="glass rounded-3xl p-12 text-center space-y-6 max-w-md w-full mx-6">
        <div className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center mx-auto"><User className="w-10 h-10 text-gold" /></div>
        <div><p className="text-gold text-xs tracking-wider uppercase font-body mb-2">Logged in as</p><p className="font-display text-3xl text-cream">{user.displayName||'Sacred Devotee'}</p><p className="text-cream/40 font-body text-sm mt-1">{user.email}</p></div>
        <div className="divider-gold" />
        <div className="space-y-3">
          <button className="btn-outline-gold w-full py-3 rounded-full text-sm tracking-widest">My Orders</button>
          <button className="btn-outline-gold w-full py-3 rounded-full text-sm tracking-widest">My Wishlist</button>
          <button onClick={()=>{signOut(auth);toast.success('Signed out');}} className="w-full py-3 rounded-full text-sm tracking-widest border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-colors flex items-center justify-center gap-2 font-body"><LogOut className="w-4 h-4" />Sign Out</button>
        </div>
      </motion.div>
    </div><Footer /></>
  );

  return (
    <><div className="min-h-screen bg-obsidian pt-28 pb-20 flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0"><div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-forest/20 blur-[120px]" /></div>
      <div className="relative w-full max-w-md mx-6">
        <motion.div initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}} className="text-center mb-10">
          <div className="flex items-center justify-center gap-2 mb-3"><Flame className="w-5 h-5 text-gold" /><span className="font-display text-2xl tracking-[0.3em] text-gold-gradient">DHOOPVAN</span></div>
          <p className="font-accent text-cream/30 italic text-sm">Purity of Nature, Fragrance of Devotion</p>
        </motion.div>
        <motion.div initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{delay:0.2}} className="glass rounded-3xl p-8 space-y-6">
          <div className="flex gap-1 glass rounded-2xl p-1">
            {(['login','signup'] as const).map(m=><button key={m} onClick={()=>setMode(m)} className={`flex-1 py-3 rounded-xl text-xs tracking-wider uppercase font-body transition-all ${mode===m?'bg-gold text-obsidian font-semibold':'text-cream/40 hover:text-cream'}`}>{m==='login'?'Sign In':'Create Account'}</button>)}
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <AnimatePresence>
              {mode==='signup'&&<motion.div key="name" initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} exit={{opacity:0,height:0}} className="space-y-2"><label className="text-cream/50 text-xs tracking-wider uppercase font-body">Full Name</label><input type="text" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your sacred name" className="premium-input w-full px-4 py-3 rounded-xl text-sm font-body" /></motion.div>}
            </AnimatePresence>
            <div className="space-y-2"><label className="text-cream/50 text-xs tracking-wider uppercase font-body">Email</label><input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="your@email.com" className="premium-input w-full px-4 py-3 rounded-xl text-sm font-body" required /></div>
            <div className="space-y-2"><label className="text-cream/50 text-xs tracking-wider uppercase font-body">Password</label>
              <div className="relative"><input type={showPwd?'text':'password'} value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="••••••••" className="premium-input w-full px-4 py-3 pr-12 rounded-xl text-sm font-body" required /><button type="button" onClick={()=>setShowPwd(!showPwd)} className="absolute right-4 top-1/2 -translate-y-1/2 text-cream/30 hover:text-gold transition-colors">{showPwd?<EyeOff className="w-4 h-4" />:<Eye className="w-4 h-4" />}</button></div>
            </div>
            <motion.button type="submit" disabled={loading} whileHover={{scale:1.02}} whileTap={{scale:0.98}} className="btn-gold w-full py-4 rounded-full text-sm tracking-widest disabled:opacity-50 flex items-center justify-center gap-2">
              {loading&&<div className="w-4 h-4 border-2 border-obsidian/30 border-t-obsidian rounded-full animate-spin" />}
              {mode==='login'?'Sign In to DHOOPVAN':'Create Sacred Account'}
            </motion.button>
          </form>
          <div className="flex items-center gap-4"><div className="flex-1 divider-gold" /><span className="text-cream/20 text-xs font-body">or</span><div className="flex-1 divider-gold" /></div>
          <button onClick={handleGoogle} className="btn-outline-gold w-full py-4 rounded-full text-sm tracking-widest flex items-center justify-center gap-3">
            <svg className="w-4 h-4" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
            Continue with Google
          </button>
        </motion.div>
      </div>
    </div><Footer /></>
  );
}
