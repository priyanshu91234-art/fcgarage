'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { fadeUp, staggerContainer } from '@/components/ui/animations';

const galleryItems = [
  {
    src: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=80&auto=format',
    tag: 'Full Wrap',
    title: 'Stealth Matte Black',
    span: 'col-span-2 row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&q=80&auto=format',
    tag: 'Chrome Delete',
    title: 'Gloss Black Trim',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=600&q=80&auto=format',
    tag: 'Full Wrap',
    title: 'Satin Midnight Blue',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&q=80&auto=format',
    tag: 'Coilovers',
    title: 'Track-Ready Stance',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&q=80&auto=format',
    tag: 'Custom',
    title: 'Two-Tone Beast',
    span: '',
  },
];

export default function GalleryPreviewSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-28 bg-charcoal-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
        >
          <div>
            <div className="text-blue-400/70 text-xs tracking-[0.3em] uppercase font-medium mb-4">
              Our Work
            </div>
            <h2 className="font-display text-5xl sm:text-6xl text-white tracking-wide leading-tight">
              FEATURED BUILDS
            </h2>
          </div>
          <Link
            href="/gallery"
            className="group flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors shrink-0"
          >
            View full gallery
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 auto-rows-[220px]"
        >
          {galleryItems.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              custom={i}
              className={`relative group overflow-hidden rounded-2xl cursor-pointer ${item.span}`}
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url('${item.src}')` }}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {/* Tag */}
              <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="glass text-blue-400 text-xs font-semibold px-2.5 py-1 rounded-lg border border-blue-500/20">
                  {item.tag}
                </span>
              </div>
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="text-white font-semibold text-sm">{item.title}</div>
                <div className="flex items-center gap-1 text-blue-400/80 text-xs mt-1">
                  View Build <ExternalLink size={10} />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
