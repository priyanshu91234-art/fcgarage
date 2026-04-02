'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Star } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background: Deep atmospheric gradient */}
      <div className="absolute inset-0 bg-charcoal-950">
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(79,158,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(79,158,255,1) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
        {/* Radial glow center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-blue-500/5 rounded-full blur-[120px]" />
        {/* Side accents */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/3 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-600/4 rounded-full blur-[100px]" />
      </div>

      {/* Floating abstract shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-[8%] w-2 h-2 bg-blue-400/30 rounded-full"
        />
        <motion.div
          animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute top-1/3 right-[10%] w-1.5 h-1.5 bg-blue-400/20 rounded-full"
        />
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-1/3 left-[15%] w-3 h-3 border border-blue-400/20 rounded-full"
        />
        {/* Diagonal lines */}
        <div className="absolute top-0 right-1/4 w-px h-32 bg-gradient-to-b from-transparent via-blue-400/20 to-transparent" />
        <div className="absolute bottom-0 left-1/3 w-px h-24 bg-gradient-to-b from-transparent via-blue-400/15 to-transparent" />
      </div>

      {/* Car image overlay — high contrast dark car */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1920&q=80&auto=format&fit=crop')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        />
        {/* Gradient over image */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-charcoal-950/80 to-charcoal-950/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-charcoal-950/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full pt-24">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 mb-8"
          >
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={11} fill="#4f9eff" className="text-blue-400" />
              ))}
            </div>
            <span className="text-blue-400/80 text-xs font-medium tracking-widest uppercase">
              Delhi&apos;s Premier Wrap Studio
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-7xl sm:text-8xl lg:text-[110px] text-white leading-[0.9] tracking-wide mb-6"
          >
            TURN YOUR
            <br />
            <span className="gradient-text-blue">CAR INTO A</span>
            <br />
            MASTERPIECE
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-slate-400 text-lg sm:text-xl max-w-xl leading-relaxed mb-10"
          >
            Your car deserves more than factory paint.
            Premium vinyl wraps, chrome delete & performance upgrades
            — crafted for those who refuse the ordinary.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-12"
          >
            <Link
              href="/appointment"
              className="btn-shimmer group flex items-center gap-2 bg-blue-500 hover:bg-blue-400 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 text-base"
            >
              Book Appointment
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
            <Link
              href="/gallery"
              className="group flex items-center gap-2 text-slate-300 hover:text-white font-medium px-6 py-4 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300 text-base"
            >
              View Our Work
              <ArrowRight size={16} className="opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex items-center gap-8"
          >
            {[
              { value: '500+', label: 'Cars Wrapped' },
              { value: '100%', label: 'Premium Materials' },
              { value: '5★', label: 'Client Rating' },
            ].map((stat, i) => (
              <div key={i} className="text-center sm:text-left">
                <div className="text-2xl font-bold text-white font-display tracking-wider">{stat.value}</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest mt-0.5">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-slate-600 text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={18} className="text-slate-600" />
        </motion.div>
      </motion.div>
    </section>
  );
}
