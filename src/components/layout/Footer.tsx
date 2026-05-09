'use client';
// src/components/layout/Footer.tsx
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Flame, Instagram, Youtube, Facebook, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative bg-obsidian border-t border-white/5 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[300px] rounded-full bg-forest/10 blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-gold" />
              <span className="font-display text-2xl tracking-[0.3em] text-gold-gradient">DHOOPVAN</span>
            </div>
            <p className="font-accent text-cream/40 italic text-lg">
              "Purity of Nature, Fragrance of Devotion"
            </p>
            <p className="text-cream/30 text-sm font-body leading-relaxed max-w-sm">
              Premium handcrafted Sambrani Dhoop Cups made from 100% natural herbal ingredients. Transforming homes into sacred spaces, one fragrance at a time.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: Instagram, href: '#', label: 'Instagram' },
                { Icon: Youtube, href: '#', label: 'YouTube' },
                { Icon: Facebook, href: '#', label: 'Facebook' },
              ].map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 glass rounded-full flex items-center justify-center text-cream/40 hover:text-gold transition-colors"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="font-display text-xl text-cream">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', href: '/' },
                { label: 'All Products', href: '/products' },
                { label: 'Our Story', href: '/about' },
                { label: 'Contact Us', href: '/contact' },
                { label: 'Sign In', href: '/auth' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-cream/40 hover:text-gold text-sm font-body tracking-wider transition-colors underline-reveal">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="font-display text-xl text-cream">Contact</h4>
            <div className="space-y-4">
              {[
                { Icon: Mail, text: 'hello@dhoopvan.com' },
                { Icon: Phone, text: '+91 98765 43210' },
                { Icon: MapPin, text: 'Ghaziabad, UP, India' },
              ].map(({ Icon, text }) => (
                <div key={text} className="flex items-start gap-3">
                  <Icon className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                  <span className="text-cream/40 text-sm font-body">{text}</span>
                </div>
              ))}
            </div>

            {/* Newsletter */}
            <div className="space-y-3">
              <p className="text-cream/50 text-xs tracking-wider uppercase font-body">Sacred Newsletter</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="premium-input flex-1 px-4 py-3 rounded-xl text-sm font-body"
                />
                <button className="btn-gold px-4 py-3 rounded-xl text-xs">→</button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="divider-gold mt-16 mb-8" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-cream/20 text-xs font-body tracking-wider">
            © 2025 DHOOPVAN. All rights reserved. Made with 🙏 in India.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Refund Policy'].map((item) => (
              <Link key={item} href="#" className="text-cream/20 hover:text-cream/50 text-xs font-body tracking-wider transition-colors">
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
