'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Shield, Award, Zap, Clock, Star, Users } from 'lucide-react';
import { fadeUp, staggerContainer } from '@/components/ui/animations';

const features = [
  {
    icon: Award,
    title: 'Premium Materials Only',
    description:
      'We use exclusively 3M, Avery Dennison, and KPMF vinyl. The same brands used on Ferraris and Lamborghinis.',
    metric: '3M Certified',
  },
  {
    icon: Zap,
    title: 'Precision Installation',
    description:
      'Every edge, every panel, every corner — heat-formed and stretch-aligned by hand. No bubbles. No lifting.',
    metric: '0% Defect Rate',
  },
  {
    icon: Shield,
    title: '2-Year Workmanship Warranty',
    description:
      'We stand behind every wrap we install. Full warranty on material and labor for 2 full years.',
    metric: '24-Month Coverage',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    description:
      'Most full wraps completed in 3–5 days. You get your car back when we promise — no excuses.',
    metric: '3–5 Day Turnaround',
  },
  {
    icon: Star,
    title: 'Exclusive Finish Options',
    description:
      'Matte, satin, gloss, chrome, brushed metal, color flip — we carry 200+ finishes most shops never stock.',
    metric: '200+ Finishes',
  },
  {
    icon: Users,
    title: 'Built for Enthusiasts',
    description:
      'We are car people. We understand what you want before you explain it. No upsells, no shortcuts.',
    metric: '500+ Builds',
  },
];

export default function WhyUsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-28 bg-charcoal-900/60 relative overflow-hidden">
      {/* Decorative line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-blue-500/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-20"
        >
          <div className="text-blue-400/70 text-xs tracking-[0.3em] uppercase font-medium mb-4">
            Why FC Garage
          </div>
          <h2 className="font-display text-5xl sm:text-6xl text-white tracking-wide mb-6">
            THE STANDARD
            <br />
            <span className="gradient-text-blue">OTHERS COPY</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto leading-relaxed">
            When you bring your car to us, you&apos;re not just getting a wrap —
            you&apos;re getting the result of thousands of hours of craft and obsession.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                custom={i}
                className="group glass-light rounded-2xl p-7 border border-white/[0.06] hover:border-blue-500/20 transition-all duration-300 card-hover relative overflow-hidden"
              >
                {/* Background glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

                <div className="relative z-10">
                  {/* Metric badge */}
                  <div className="flex items-start justify-between mb-5">
                    <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 group-hover:bg-blue-500/15 transition-colors">
                      <Icon size={20} className="text-blue-400" />
                    </div>
                    <span className="text-xs font-semibold text-blue-400/70 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/15">
                      {feature.metric}
                    </span>
                  </div>

                  <h3 className="text-white font-semibold text-base mb-3">{feature.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
