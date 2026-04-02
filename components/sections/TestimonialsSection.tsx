'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { fadeUp, staggerContainer } from '@/components/ui/animations';

const testimonials = [
  {
    name: 'Aryan Kapoor',
    car: 'BMW M4 Competition',
    rating: 5,
    text: "I've been to 4 different wrap shops in Delhi. FC Garage is on a completely different level. The matte grey metallic on my M4 looks unreal. Not a single bubble, not a single edge issue. These guys are artists.",
    service: 'Full Color Wrap',
  },
  {
    name: 'Rahul Mehta',
    car: 'Hyundai i20 N',
    rating: 5,
    text: 'Brought my car for a chrome delete and roof wrap. They literally transformed the car. Didn\'t know a ₹2L service could make the car look this premium. Every person who sees it asks if it\'s new.',
    service: 'Chrome Delete + Partial Wrap',
  },
  {
    name: 'Vikram Singh',
    car: 'Audi RS5',
    rating: 5,
    text: "Coilovers + full satin black wrap. The stance is perfect, the finish is perfect. Dropped it off Monday, picked it up Thursday. On time, on quote, zero compromise. Will not go anywhere else.",
    service: 'Full Wrap + Coilovers',
  },
  {
    name: 'Karan Sharma',
    car: 'Toyota GR86',
    rating: 5,
    text: 'The two-tone concept they designed for me blew my mind. I came in with a rough idea, they came back with something 10x better. The process was seamless and the result? Everyone at the track thinks it\'s a factory livery.',
    service: 'Custom Two-Tone Wrap',
  },
  {
    name: 'Priya Nair',
    car: 'Volkswagen Polo GTI',
    rating: 5,
    text: "Honestly wasn't sure about wrapping a GTI but Dito talked me through the whole process. Gloss white with black accents. The car gets more attention than cars that cost 5x more. Worth every rupee.",
    service: 'Full Gloss White Wrap',
  },
  {
    name: 'Ishaan Verma',
    car: 'Honda Civic Type R',
    rating: 5,
    text: "The paintwork on my Type R had swirls everywhere. They wrapped it so cleanly you'd think it just came from the factory. Matte ceramic white. The fit over the Type R's body lines is insane. Pure craftsmanship.",
    service: 'Full Matte Wrap',
  },
];

export default function TestimonialsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-28 bg-charcoal-950 relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/3 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/3 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <div className="text-blue-400/70 text-xs tracking-[0.3em] uppercase font-medium mb-4">
            Client Reviews
          </div>
          <h2 className="font-display text-5xl sm:text-6xl text-white tracking-wide mb-4">
            REAL CARS.
            <br />
            <span className="gradient-text-blue">REAL RESULTS.</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} fill="#4f9eff" className="text-blue-400" />
            ))}
            <span className="text-slate-400 text-sm ml-2">5.0 average from 200+ clients</span>
          </div>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              variants={fadeUp}
              custom={i}
              className="glass-light rounded-2xl p-7 border border-white/[0.06] hover:border-blue-500/15 transition-all duration-300 card-hover flex flex-col"
            >
              {/* Quote icon */}
              <Quote size={28} className="text-blue-400/20 mb-4 shrink-0" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} size={13} fill="#4f9eff" className="text-blue-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-slate-300 text-sm leading-relaxed flex-1 mb-6">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between pt-5 border-t border-white/[0.06]">
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-slate-500 text-xs mt-0.5">{t.car}</div>
                </div>
                <span className="text-blue-400/70 text-xs bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/15">
                  {t.service}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
