'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { fadeUp } from '@/components/ui/animations';

export default function UrgencyCTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-28 bg-charcoal-900/40 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-500/6 rounded-full blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(79,158,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(79,158,255,1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Urgency badge */}
          <div className="flex justify-center mb-8">
            <div className="urgency-badge">
              <span className="urgency-dot" />
              Limited slots available this week
            </div>
          </div>

          <h2 className="font-display text-6xl sm:text-7xl lg:text-8xl text-white tracking-wide leading-tight mb-6">
            YOUR CAR IS
            <br />
            <span className="gradient-text-blue">WAITING.</span>
          </h2>

          <p className="text-slate-400 text-lg max-w-xl mx-auto leading-relaxed mb-10">
            We take a limited number of builds each month to ensure every car
            gets the attention it deserves. Spots fill fast — book your
            consultation before this week closes.
          </p>

          {/* Info pills */}
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            <div className="flex items-center gap-2 glass-light border border-white/[0.06] px-4 py-2.5 rounded-full">
              <Clock size={15} className="text-blue-400" />
              <span className="text-slate-300 text-sm">Response within 24 hours</span>
            </div>
            <div className="flex items-center gap-2 glass-light border border-white/[0.06] px-4 py-2.5 rounded-full">
              <Calendar size={15} className="text-blue-400" />
              <span className="text-slate-300 text-sm">Flexible scheduling</span>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/appointment"
              className="btn-shimmer group flex items-center gap-2 bg-blue-500 hover:bg-blue-400 text-white font-semibold px-10 py-4 rounded-xl transition-all duration-300 shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 text-base w-full sm:w-auto justify-center"
            >
              Book Wrap Consultation
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/contact"
              className="group flex items-center gap-2 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white font-medium px-8 py-4 rounded-xl transition-all duration-300 text-base w-full sm:w-auto justify-center"
            >
              Get a Quick Quote
            </Link>
          </div>

          {/* Trust line */}
          <p className="text-slate-600 text-xs mt-8 tracking-wide">
            No payment upfront. Free consultation. Zero pressure.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
