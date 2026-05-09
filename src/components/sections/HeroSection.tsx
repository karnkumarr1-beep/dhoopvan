'use client';
// src/components/sections/HeroSection.tsx
import { useRef, useEffect, Suspense, lazy } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { ArrowDown, Sparkles } from 'lucide-react';

const SambraniCupScene = lazy(() =>
  import('../3d/SambraniCup').then(m => ({ default: m.SambraniCupScene }))
);

function SmokeEffect() {
  return (
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px flex flex-col items-center pointer-events-none">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full opacity-0"
          style={{
            width: `${8 + i * 6}px`,
            height: `${8 + i * 6}px`,
            bottom: `${i * 40}px`,
            background: 'radial-gradient(circle, rgba(212,201,176,0.4) 0%, transparent 70%)',
            animation: `smokeRise${(i % 3) + 1} ${4 + i}s ease-out infinite ${i * 0.8}s`,
            filter: 'blur(2px)',
          }}
        />
      ))}
    </div>
  );
}

function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-gold/30"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `floatUp ${8 + Math.random() * 8}s linear infinite ${Math.random() * 8}s`,
            width: `${1 + Math.random() * 2}px`,
            height: `${1 + Math.random() * 2}px`,
          }}
        />
      ))}
    </div>
  );
}

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-obsidian">
      {/* Background gradient */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-forest/20 via-obsidian to-obsidian" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-forest/10 blur-[120px] glow-animate" />
        <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] rounded-full bg-gold/5 blur-[80px]" />
      </div>

      <FloatingParticles />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(245,237,214,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(245,237,214,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <motion.div style={{ y, opacity }} className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen py-20">

          {/* Left: Text */}
          <div className="space-y-8">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 glass-gold rounded-full px-4 py-2"
            >
              <Sparkles className="w-3 h-3 text-gold" />
              <span className="text-gold text-xs tracking-[0.2em] uppercase font-body">100% Natural · Handcrafted</span>
            </motion.div>

            {/* Main heading */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-2"
            >
              <h1 className="font-display text-7xl lg:text-8xl xl:text-9xl leading-none tracking-tight">
                <span className="block text-cream/20 text-4xl lg:text-5xl tracking-[0.4em] uppercase font-body font-light mb-4">
                  Welcome to
                </span>
                <span className="text-gold-gradient">DHOOP</span>
                <span className="text-cream">VAN</span>
              </h1>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="font-accent text-xl lg:text-2xl text-cream/60 italic leading-relaxed max-w-md"
            >
              "Purity of Nature,<br />Fragrance of Devotion"
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="font-body text-cream/40 text-sm tracking-wide leading-relaxed max-w-sm"
            >
              Premium Sambrani Dhoop Cups crafted from the finest herbs, resins, and flowers of India. Transform your space into a sanctuary.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="flex flex-wrap gap-4"
            >
              <Link href="/products">
                <button className="btn-gold px-8 py-4 rounded-full text-sm tracking-widest">
                  Shop Sacred Fragrances
                </button>
              </Link>
              <Link href="/about">
                <button className="btn-outline-gold px-8 py-4 rounded-full text-sm tracking-widest">
                  Our Story
                </button>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
              className="flex gap-8 pt-4"
            >
              {[
                { value: '5', label: 'Sacred Fragrances' },
                { value: '10K+', label: 'Happy Devotees' },
                { value: '100%', label: 'Natural Ingredients' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl text-gold">{stat.value}</p>
                  <p className="text-cream/30 text-xs tracking-wider uppercase font-body">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: 3D Scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-[600px] lg:h-[700px]"
          >
            {/* Glow behind cup */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-gold/10 blur-[60px]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-amber/20 blur-[40px]" />

            <Suspense fallback={
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-8xl animate-float">🪔</div>
              </div>
            }>
              <SambraniCupScene interactive={true} />
            </Suspense>

            <SmokeEffect />

            {/* Floating badges */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute top-20 right-0 glass-gold rounded-2xl p-4 hidden lg:block"
            >
              <p className="text-gold text-xs tracking-wider uppercase font-body">Burn Time</p>
              <p className="font-display text-2xl text-cream">45 mins</p>
            </motion.div>

            <motion.div
              animate={{ y: [5, -5, 5] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute bottom-32 left-0 glass-gold rounded-2xl p-4 hidden lg:block"
            >
              <p className="text-gold text-xs tracking-wider uppercase font-body">Pure Herbal</p>
              <p className="font-display text-2xl text-cream">Zero Chemicals</p>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-cream/30 text-xs tracking-[0.3em] uppercase font-body">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowDown className="w-4 h-4 text-gold/50" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
