'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  Palette, Scissors, Chrome, Settings, Wrench,
  ChevronDown, ArrowRight, Check
} from 'lucide-react';
import { fadeUp, staggerContainer } from '@/components/ui/animations';
import UrgencyCTASection from '@/components/sections/UrgencyCTASection';

const services = [
  {
    icon: Palette,
    title: 'Full Color Wrap',
    tagline: 'Total transformation. Every panel.',
    price: 'From ₹45,000',
    duration: '3–5 days',
    description:
      'A full wrap is the most powerful transformation you can do to your car short of a respray — and it\'s reversible. We cover every exterior panel in premium vinyl, preserving your factory paint underneath while giving the car a completely new identity.',
    benefits: [
      'Protects original factory paint',
      'Fully reversible — restore anytime',
      'Available in 200+ finishes',
      '3M & Avery Dennison materials',
      '2-year workmanship warranty',
      'Resale value protection',
    ],
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80&auto=format',
    accent: 'blue',
  },
  {
    icon: Scissors,
    title: 'Partial Wrap',
    tagline: 'Maximum impact. Surgical precision.',
    price: 'From ₹12,000',
    duration: '1–2 days',
    description:
      'Hood, roof, spoiler, mirrors — targeted wraps that add massive visual impact without committing to a full color change. Perfect for contrast accents, two-tone designs, or protecting high-wear panels on a budget.',
    benefits: [
      'Hood wraps from ₹8,000',
      'Roof + mirror packages available',
      'Colour-matched or contrast finish',
      'Seamless edge integration',
      'Same premium materials as full wrap',
      'Combine with chrome delete for max effect',
    ],
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80&auto=format',
    accent: 'purple',
  },
  {
    icon: Chrome,
    title: 'Chrome Delete',
    tagline: 'Stealth mode. Zero chrome.',
    price: 'From ₹8,000',
    duration: '1 day',
    description:
      'Chrome trim looks dated. A proper chrome delete transforms your car from showroom-generic to bespoke in a single day. We wrap every chrome piece in gloss black, matte black, satin, or body-colour match — perfect finish, zero gaps.',
    benefits: [
      'Window trim, grille, badging',
      'Gloss, matte, or satin black options',
      'Body colour match available',
      'Factory chrome preserved underneath',
      'Complete in under a day',
      'Instant premium visual upgrade',
    ],
    image: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=800&q=80&auto=format',
    accent: 'slate',
  },
  {
    icon: Settings,
    title: 'Coilovers & Lowering Springs',
    tagline: 'The stance that stops traffic.',
    price: 'From ₹25,000',
    duration: '1 day',
    description:
      'Suspension is where performance meets aesthetics. We supply and fit coilovers from brands like BC Racing, KW, and Tein — dialled for your driving style, your road conditions, and your target stance. Done right, not just low.',
    benefits: [
      'BC Racing, KW, Tein fitments',
      'Height and damping adjustable',
      'Camber and alignment setup included',
      'Road or track-biased setup',
      'Works perfectly with wrap packages',
      'Before/after stance photos provided',
    ],
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80&auto=format',
    accent: 'orange',
  },
  {
    icon: Wrench,
    title: 'Custom Work',
    tagline: 'If you can imagine it, we build it.',
    price: 'Custom Quote',
    duration: 'Project-based',
    description:
      'Two-tone wraps, full liveries, paint protection film, custom graphics, decals, hood vents — this is where we do our most creative work. Bring a reference image, a napkin sketch, or just an idea. We\'ll turn it into something real.',
    benefits: [
      'Full design consultation included',
      'Race livery & track car wraps',
      'Paint Protection Film (PPF)',
      'Custom decals & graphics',
      'Commercial fleet wraps',
      'Full project management',
    ],
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&q=80&auto=format',
    accent: 'emerald',
  },
];

const accentMap: Record<string, string> = {
  blue: 'border-blue-500/30 bg-blue-500/5 text-blue-400',
  purple: 'border-purple-500/30 bg-purple-500/5 text-purple-400',
  slate: 'border-slate-500/30 bg-slate-500/5 text-slate-400',
  orange: 'border-orange-500/30 bg-orange-500/5 text-orange-400',
  emerald: 'border-emerald-500/30 bg-emerald-500/5 text-emerald-400',
};

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = service.icon;
  const accent = accentMap[service.accent];

  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      className="glass-light rounded-2xl border border-white/[0.06] hover:border-white/[0.1] transition-all duration-300 overflow-hidden"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
          style={{ backgroundImage: `url('${service.image}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-800 via-charcoal-800/20 to-transparent" />
        <div className="absolute top-4 left-4">
          <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold ${accent}`}>
            <Icon size={13} />
            {service.title}
          </div>
        </div>
        <div className="absolute bottom-4 right-4">
          <span className="glass text-white text-sm font-bold px-3 py-1.5 rounded-lg border border-white/10">
            {service.price}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-7">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <h3 className="text-white font-semibold text-xl mb-1">{service.title}</h3>
            <p className="text-slate-500 text-sm">{service.tagline}</p>
          </div>
          <div className="text-slate-600 text-xs bg-white/[0.03] border border-white/[0.06] px-2.5 py-1 rounded-full whitespace-nowrap">
            {service.duration}
          </div>
        </div>

        <p className="text-slate-400 text-sm leading-relaxed mb-5">
          {service.description}
        </p>

        {/* Expand button */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 text-blue-400/70 hover:text-blue-400 text-sm font-medium transition-colors mb-5"
        >
          {expanded ? 'Show less' : 'View what\'s included'}
          <ChevronDown
            size={15}
            className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
          />
        </button>

        {/* Expanded benefits */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6 pt-2 border-t border-white/[0.06]">
                {service.benefits.map((b) => (
                  <div key={b} className="flex items-start gap-2 py-1">
                    <Check size={14} className="text-blue-400 mt-0.5 shrink-0" />
                    <span className="text-slate-300 text-sm">{b}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <Link
          href="/appointment"
          className="group flex items-center justify-center gap-2 w-full bg-blue-500/10 hover:bg-blue-500 border border-blue-500/30 hover:border-blue-500 text-blue-400 hover:text-white font-semibold py-3 rounded-xl transition-all duration-300 text-sm btn-shimmer"
        >
          Book This Service
          <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}

export default function ServicesPage() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-charcoal-950 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-500/5 rounded-full blur-[100px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="text-blue-400/70 text-xs tracking-[0.3em] uppercase font-medium mb-4">
              What We Offer
            </div>
            <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl text-white tracking-wide mb-6">
              OUR SERVICES
            </h1>
            <p className="text-slate-400 text-lg max-w-xl leading-relaxed">
              Every service is delivered with the same obsessive attention to detail.
              Click any service to see exactly what you get.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section ref={ref} className="pb-20 bg-charcoal-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
          >
            {services.map((service, i) => (
              <ServiceCard key={service.title} service={service} index={i} />
            ))}
          </motion.div>
        </div>
      </section>

      <div className="section-divider" />
      <UrgencyCTASection />
    </>
  );
}
