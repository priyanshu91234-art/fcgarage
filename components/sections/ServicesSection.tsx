'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Palette, Scissors, Chrome, Settings, Wrench } from 'lucide-react';
import { fadeUp, staggerContainer } from '@/components/ui/animations';

const services = [
  {
    icon: Palette,
    title: 'Full Color Wrap',
    tagline: 'Total transformation.',
    description:
      'Every panel. Every curve. A completely new identity for your machine. We use only 3M & Avery Dennison premium vinyl.',
    accent: 'from-blue-500/20 to-blue-600/5',
    borderHover: 'hover:border-blue-500/40',
  },
  {
    icon: Scissors,
    title: 'Partial Wrap',
    tagline: 'Targeted impact.',
    description:
      'Hood, roof, mirrors — high-contrast accents that say everything without saying too much.',
    accent: 'from-purple-500/20 to-purple-600/5',
    borderHover: 'hover:border-purple-500/40',
  },
  {
    icon: Chrome,
    title: 'Chrome Delete',
    tagline: 'Stealth mode activated.',
    description:
      'Strip the chrome. Add blacked-out trim, gloss, matte, or satin. Makes factory cars look bespoke.',
    accent: 'from-slate-500/20 to-slate-600/5',
    borderHover: 'hover:border-slate-500/40',
  },
  {
    icon: Settings,
    title: 'Coilovers & Lowering',
    tagline: 'Stance that stops traffic.',
    description:
      'Precision suspension tuning. Get the drop without sacrificing ride quality. Fitment done right.',
    accent: 'from-orange-500/20 to-orange-600/5',
    borderHover: 'hover:border-orange-500/40',
  },
  {
    icon: Wrench,
    title: 'Custom Work',
    tagline: 'Your vision, executed.',
    description:
      'Two-tone wraps, custom graphics, paint protection film. If you can imagine it, we can build it.',
    accent: 'from-emerald-500/20 to-emerald-600/5',
    borderHover: 'hover:border-emerald-500/40',
  },
];

export default function ServicesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-28 bg-charcoal-950 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950 via-charcoal-900/40 to-charcoal-950 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mb-16"
        >
          <div className="text-blue-400/70 text-xs tracking-[0.3em] uppercase font-medium mb-4">
            What We Do
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <h2 className="font-display text-5xl sm:text-6xl text-white tracking-wide leading-tight">
              OUR SERVICES
            </h2>
            <Link
              href="/services"
              className="group flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors"
            >
              Explore all services
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={fadeUp}
                custom={i}
                className={`group glass-light rounded-2xl p-7 border border-white/[0.06] card-hover cursor-pointer ${service.borderHover} transition-all duration-300`}
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${service.accent} mb-5`}>
                  <Icon size={22} className="text-white/80" />
                </div>
                <div className="text-slate-500 text-xs uppercase tracking-widest mb-1 font-medium">
                  {service.tagline}
                </div>
                <h3 className="text-white font-semibold text-lg mb-3">{service.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{service.description}</p>
                <div className="mt-5 flex items-center gap-1.5 text-blue-400/60 group-hover:text-blue-400 text-xs font-medium transition-colors">
                  Learn more
                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}

          {/* CTA card */}
          <motion.div variants={fadeUp} custom={5}>
            <Link
              href="/appointment"
              className="group h-full glass-light rounded-2xl p-7 border border-blue-500/20 hover:border-blue-500/40 bg-gradient-to-br from-blue-500/10 to-transparent flex flex-col justify-center items-center text-center transition-all duration-300 card-hover min-h-[200px]"
            >
              <div className="font-display text-4xl text-white mb-3 tracking-wide">BOOK NOW</div>
              <p className="text-slate-400 text-sm mb-5">Limited slots available this week</p>
              <div className="flex items-center gap-2 bg-blue-500 text-white text-sm font-semibold px-5 py-2.5 rounded-lg group-hover:bg-blue-400 transition-colors btn-shimmer">
                Get Started
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
