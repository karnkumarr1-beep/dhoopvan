'use client';
import { motion } from 'framer-motion';
import { Footer } from '@/components/layout/Footer';
import { IngredientsSection } from '@/components/sections/BrandSections';
import { Leaf, Heart, Star } from 'lucide-react';

export default function AboutPage() {
  return (
    <>
      <div className="min-h-screen bg-obsidian">
        <section className="relative pt-32 pb-24 overflow-hidden">
          <div className="absolute inset-0"><div className="absolute inset-0 bg-gradient-to-b from-forest/30 to-obsidian" /><div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-gold/5 blur-[150px]" /></div>
          <div className="relative max-w-4xl mx-auto px-6 text-center space-y-8">
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <p className="text-gold text-xs tracking-[0.4em] uppercase font-body mb-6">Our Sacred Journey</p>
              <h1 className="font-display text-6xl lg:text-8xl text-cream leading-none mb-6">The <span className="text-gold-gradient">Story</span><br/>of DHOOPVAN</h1>
              <p className="font-accent text-xl text-cream/50 italic">Where ancient wisdom meets modern devotion</p>
            </motion.div>
          </div>
        </section>

        <section className="py-24 max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8">
            {[{icon:Leaf,title:'Our Mission',text:"To preserve India's ancient tradition of sacred fragrance by creating 100% natural dhoop products that connect modern homes to timeless spiritual practices."},{icon:Heart,title:'Our Vision',text:"A world where every home has access to pure, authentic Indian sacred fragrances — untainted by synthetics, made with love and reverence."},{icon:Star,title:'Our Promise',text:"Every DHOOPVAN product is handcrafted, tested for purity, and made with the finest ingredients sourced directly from their regions of origin."}].map((item,i)=>(
              <motion.div key={item.title} initial={{opacity:0,y:60}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.15}} className="glass rounded-3xl p-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center mx-auto"><item.icon className="w-6 h-6 text-gold" /></div>
                <h3 className="font-display text-2xl text-cream">{item.title}</h3>
                <p className="text-cream/40 font-body text-sm leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="py-24" style={{background:'linear-gradient(180deg,#0D1B14 0%,#1C3A2D 50%,#0D1B14 100%)'}}>
          <div className="max-w-4xl mx-auto px-6 space-y-16">
            {[{year:'2020',title:'The Beginning',text:"DHOOPVAN began with a question: why is the dhoop sold in markets today so different from what was burned in our grandparents' homes? The answer led us on a journey across India."},{year:'2022',title:'The Research',text:"Two years of visiting temple masters, Ayurvedic practitioners, and traditional incense makers across India. We learned the ancient formulas and found farmers who still grow them the old way."},{year:'2024',title:'DHOOPVAN is Born',text:"With authentic formulas and pure sourcing in place, DHOOPVAN launched five Sambrani Cup fragrances — each one a tribute to a different facet of India's sacred fragrance heritage."},{year:'2025',title:'Growing Sacred',text:"Over 10,000 devotees across India now use DHOOPVAN in their daily prayers. We have expanded our sourcing and continued our mission of purity over profit."}].map((item,i)=>(
              <motion.div key={item.year} initial={{opacity:0,x:i%2===0?-60:60}} whileInView={{opacity:1,x:0}} viewport={{once:true}} className="flex gap-8 items-start">
                <div className="flex-shrink-0"><div className="glass-gold rounded-2xl px-4 py-3 text-center"><p className="font-display text-2xl text-gold">{item.year}</p></div></div>
                <div className="space-y-2"><h3 className="font-display text-3xl text-cream">{item.title}</h3><p className="text-cream/50 font-body text-sm leading-relaxed">{item.text}</p></div>
              </motion.div>
            ))}
          </div>
        </section>

        <IngredientsSection />

        <section className="py-24 max-w-4xl mx-auto px-6">
          <motion.div initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="glass-gold rounded-3xl p-12 text-center space-y-6">
            <div className="text-5xl">🙏</div>
            <p className="font-accent text-2xl text-cream/70 italic leading-relaxed">When I burn DHOOPVAN dhoop in the morning, I feel connected to every ancestor who ever lit a flame in devotion. That feeling is what we are preserving.</p>
            <div><p className="font-display text-xl text-gold">Founder, DHOOPVAN</p><p className="text-cream/30 text-xs tracking-wider font-body">Ghaziabad, Uttar Pradesh</p></div>
          </motion.div>
        </section>
      </div>
      <Footer />
    </>
  );
}
