'use client';
// src/components/sections/BrandSections.tsx
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Leaf, Shield, Heart, Sparkles, Star, Flame } from 'lucide-react';

export function BrandStorySection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x1 = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);
  const x2 = useTransform(scrollYProgress, [0, 1], ['5%', '-5%']);

  return (
    <section ref={ref} className="relative py-32 overflow-hidden bg-obsidian">
      {/* Background elements */}
      <motion.div style={{ x: x1 }} className="absolute -left-20 top-1/4 w-[500px] h-[500px] rounded-full bg-forest/20 blur-[100px]" />
      <motion.div style={{ x: x2 }} className="absolute -right-20 bottom-1/4 w-[400px] h-[400px] rounded-full bg-gold/5 blur-[80px]" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Left: Visual */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Concentric circles */}
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 rounded-full border"
                  style={{
                    borderColor: `rgba(201,168,76,${0.1 - i * 0.02})`,
                    inset: `${i * 30}px`,
                  }}
                  animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
                  transition={{ duration: 30 + i * 10, repeat: Infinity, ease: 'linear' }}
                />
              ))}

              {/* Center content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4 glass rounded-3xl p-10">
                  <div className="text-6xl">🌿</div>
                  <p className="font-display text-3xl text-cream">Since 2024</p>
                  <p className="font-body text-cream/40 text-sm tracking-wider">Crafting Sacred Scents</p>
                  <div className="flex justify-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              {[
                { emoji: '🌹', pos: 'top-4 right-8', delay: 0 },
                { emoji: '🌸', pos: 'bottom-8 left-4', delay: 1 },
                { emoji: '✨', pos: 'top-16 left-0', delay: 0.5 },
                { emoji: '🔥', pos: 'bottom-4 right-0', delay: 1.5 },
              ].map((item) => (
                <motion.div
                  key={item.emoji}
                  className={`absolute ${item.pos} glass rounded-2xl p-3 text-2xl`}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: item.delay }}
                >
                  {item.emoji}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Text */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            <div>
              <p className="text-gold text-xs tracking-[0.3em] uppercase font-body mb-4">Our Story</p>
              <h2 className="font-display text-5xl lg:text-6xl text-cream leading-tight">
                Born from the<br />
                <span className="text-gold-gradient">Heart of India</span>
              </h2>
            </div>

            <div className="space-y-6 text-cream/50 font-body text-sm leading-relaxed">
              <p>
                DHOOPVAN began with a simple belief — that the ancient fragrances of India deserve to be experienced in their purest form. In a world flooded with synthetic incense, we chose a different path.
              </p>
              <p>
                Every Sambrani Cup is handcrafted using traditional methods passed down through generations, using only ingredients sourced directly from nature — rose petals from Kannauj, Guggal resin from Rajasthan, Mysore sandalwood, and more.
              </p>
              <p>
                We are not just selling dhoop. We are preserving a tradition. We are offering you a gateway to the sacred, one fragrance at a time.
              </p>
            </div>

            <div className="divider-gold" />

            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: Leaf, title: 'Farm Sourced', desc: 'Direct from Indian farmers and forest gatherers' },
                { icon: Shield, title: 'Zero Chemicals', desc: 'No synthetic fragrances, no harmful additives' },
                { icon: Heart, title: 'Made with Love', desc: 'Every cup hand-pressed with traditional care' },
                { icon: Sparkles, title: 'Sacred Quality', desc: 'Temple-grade ingredients for your home' },
              ].map((item) => (
                <div key={item.title} className="glass rounded-2xl p-4 space-y-2">
                  <item.icon className="w-5 h-5 text-gold" />
                  <p className="font-display text-lg text-cream">{item.title}</p>
                  <p className="text-cream/40 text-xs font-body">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function WhyChooseSection() {
  return (
    <section className="py-32 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #0D1B14 0%, #1C3A2D 50%, #0D1B14 100%)' }}>
      {/* Top divider */}
      <div className="divider-gold absolute top-0 left-0 right-0" />
      <div className="divider-gold absolute bottom-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center space-y-4 mb-20"
        >
          <p className="text-gold text-xs tracking-[0.3em] uppercase font-body">Why DHOOPVAN</p>
          <h2 className="font-display text-5xl lg:text-6xl text-cream">
            The Difference You<br />
            <span className="text-gold-gradient">Can Smell</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: '🌿',
              title: 'Pure Herbal Ingredients',
              desc: 'Every ingredient is sourced directly from its place of origin — no middlemen, no adulterants. Our Guggal comes from the Aravallis, our rose petals from Kannauj, the fragrance capital of India.',
              stat: '100%',
              statLabel: 'Natural',
            },
            {
              icon: '🏺',
              title: 'Traditional Craftsmanship',
              desc: 'Our Sambrani cups are made using a 500-year-old pressing technique. No machinery. Each cup is shaped by hand, dried in the sun, and cured with sacred smoke before packaging.',
              stat: '500+',
              statLabel: 'Years of Tradition',
            },
            {
              icon: '🙏',
              title: 'Sacred Purpose',
              desc: 'DHOOPVAN is designed for the spiritual seeker. Our fragrances are formulated to support meditation, prayer, and the creation of sacred space — not just to smell good.',
              stat: '10K+',
              statLabel: 'Sacred Moments',
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className="glass-cream rounded-3xl p-8 space-y-6 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-gold/5 blur-3xl group-hover:bg-gold/10 transition-all" />

              <div className="text-5xl">{item.icon}</div>

              <div>
                <h3 className="font-display text-2xl text-cream mb-3">{item.title}</h3>
                <p className="text-cream/40 text-sm font-body leading-relaxed">{item.desc}</p>
              </div>

              <div className="divider-gold" />

              <div>
                <p className="font-display text-4xl text-gold-gradient">{item.stat}</p>
                <p className="text-cream/30 text-xs tracking-wider uppercase font-body">{item.statLabel}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Priya Sharma',
      location: 'Delhi',
      text: 'DHOOPVAN\'s Guggal sambrani is the most authentic fragrance I\'ve found outside of a temple. My morning puja feels sacred now.',
      rating: 5,
      emoji: '🙏',
    },
    {
      name: 'Ramesh Iyer',
      location: 'Chennai',
      text: 'The Sandal cup reminds me of the Meenakshi temple. I buy 10 packs at a time. Nothing compares to this quality.',
      rating: 5,
      emoji: '🌟',
    },
    {
      name: 'Anita Mehta',
      location: 'Mumbai',
      text: 'My home smells divine every morning. The Rose Sambrani is incredibly calming. I sleep better after evening meditation with DHOOPVAN.',
      rating: 5,
      emoji: '🌹',
    },
    {
      name: 'Vikram Singh',
      location: 'Jaipur',
      text: 'As a yoga teacher, I recommend DHOOPVAN to all my students. The Mogra cup creates the perfect meditative atmosphere.',
      rating: 5,
      emoji: '🧘',
    },
  ];

  return (
    <section className="py-32 bg-obsidian relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-forest/10 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center space-y-4 mb-16"
        >
          <p className="text-gold text-xs tracking-[0.3em] uppercase font-body">Devotee Stories</p>
          <h2 className="font-display text-5xl text-cream">
            10,000+ Happy<br />
            <span className="text-gold-gradient">Sacred Homes</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass rounded-3xl p-6 space-y-4"
            >
              <div className="text-3xl">{t.emoji}</div>
              <div className="flex">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="w-3 h-3 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-cream/60 text-sm font-body italic leading-relaxed">"{t.text}"</p>
              <div className="divider-gold" />
              <div>
                <p className="text-cream font-display text-lg">{t.name}</p>
                <p className="text-cream/30 text-xs font-body tracking-wider">{t.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function IngredientsSection() {
  const ingredients = [
    { name: 'Sambrani Resin', origin: 'South India', emoji: '🌳', desc: 'The sacred base of all our cups' },
    { name: 'Mysore Sandalwood', origin: 'Karnataka', emoji: '🪵', desc: 'The finest sandalwood on earth' },
    { name: 'Damask Rose', origin: 'Kannauj, UP', emoji: '🌹', desc: 'Queen of Indian fragrances' },
    { name: 'Pure Guggal', origin: 'Rajasthan', emoji: '⚱️', desc: 'Sacred purifying resin' },
    { name: 'Mogra Jasmine', origin: 'Maharashtra', emoji: '🌸', desc: 'Night-blooming divine flower' },
    { name: 'Loban Benzoin', origin: 'Kerala', emoji: '✨', desc: 'Ancient protective resin' },
  ];

  return (
    <section className="py-20 bg-obsidian">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-gold text-xs tracking-[0.3em] uppercase font-body mb-4">Sacred Sources</p>
          <h2 className="font-display text-4xl text-cream">Nature's Finest Gifts</h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {ingredients.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="glass rounded-2xl p-5 text-center space-y-3 group"
            >
              <div className="text-4xl group-hover:scale-110 transition-transform">{item.emoji}</div>
              <div>
                <p className="font-display text-base text-cream leading-tight">{item.name}</p>
                <p className="text-gold text-[10px] tracking-wider font-body mt-1">{item.origin}</p>
                <p className="text-cream/30 text-[10px] font-body mt-1">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
