'use client';

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, Tag } from 'lucide-react';
import { fadeUp, staggerContainer } from '@/components/ui/animations';
import UrgencyCTASection from '@/components/sections/UrgencyCTASection';

const galleryItems = [
  {
    src: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80&auto=format',
    thumb: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&q=80&auto=format',
    category: 'Wraps',
    title: 'Stealth Matte Black',
    car: 'BMW 3 Series',
    span: 'col-span-2 row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80&auto=format',
    thumb: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&q=80&auto=format',
    category: 'Wraps',
    title: 'Candy Red Full Wrap',
    car: 'Volkswagen GTI',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=800&q=80&auto=format',
    thumb: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=400&q=80&auto=format',
    category: 'Chrome Delete',
    title: 'Full Chrome Delete',
    car: 'Audi A4',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80&auto=format',
    thumb: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400&q=80&auto=format',
    category: 'Mods',
    title: 'Coilover Drop',
    car: 'Honda Civic',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&q=80&auto=format',
    thumb: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=400&q=80&auto=format',
    category: 'Wraps',
    title: 'Satin Midnight Blue',
    car: 'Toyota GR86',
    span: 'col-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80&auto=format',
    thumb: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&q=80&auto=format',
    category: 'Mods',
    title: 'Full Track Build',
    car: 'Porsche 911',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?w=800&q=80&auto=format',
    thumb: 'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?w=400&q=80&auto=format',
    category: 'Chrome Delete',
    title: 'Gloss Black Trim',
    car: 'Mercedes C-Class',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80&auto=format',
    thumb: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&q=80&auto=format',
    category: 'Wraps',
    title: 'Gloss Ice White',
    car: 'Hyundai i20 N',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?w=800&q=80&auto=format',
    thumb: 'https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?w=400&q=80&auto=format',
    category: 'Mods',
    title: 'Stance Nation',
    car: 'Subaru BRZ',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80&auto=format',
    thumb: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80&auto=format',
    category: 'Chrome Delete',
    title: 'Black Out Package',
    car: 'BMW 5 Series',
    span: '',
  },
];

const categories = ['All', 'Wraps', 'Chrome Delete', 'Mods'];

export default function GalleryPage() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState<typeof galleryItems[0] | null>(null);

  const filtered = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-charcoal-950 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-500/5 rounded-full blur-[100px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="text-blue-400/70 text-xs tracking-[0.3em] uppercase font-medium mb-4">
              Our Portfolio
            </div>
            <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl text-white tracking-wide mb-6">
              THE BUILDS
            </h1>
            <p className="text-slate-400 text-lg max-w-xl leading-relaxed">
              Every car here was somebody&apos;s vision. We made it real.
              Browse the work — then let&apos;s talk about yours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section ref={ref} className="pb-20 bg-charcoal-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Filter tabs */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="flex flex-wrap gap-2 mb-10"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border ${
                  activeCategory === cat
                    ? 'bg-blue-500 border-blue-500 text-white shadow-lg shadow-blue-500/25'
                    : 'border-white/10 text-slate-400 hover:text-white hover:border-white/20'
                }`}
              >
                <Tag size={13} />
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 auto-rows-[180px]"
          >
            <AnimatePresence>
              {filtered.map((item, i) => (
                <motion.div
                  key={item.src}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  className={`relative group overflow-hidden rounded-2xl cursor-pointer ${item.span}`}
                  onClick={() => setLightboxItem(item)}
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url('${item.thumb}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Hover icon */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 glass rounded-full border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-75 group-hover:scale-100">
                    <ZoomIn size={16} className="text-white" />
                  </div>

                  {/* Bottom info */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="text-white font-semibold text-sm">{item.title}</div>
                    <div className="text-slate-400 text-xs mt-0.5">{item.car}</div>
                  </div>

                  {/* Category tag */}
                  <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="glass text-blue-400 text-xs font-medium px-2.5 py-1 rounded-lg border border-blue-500/20">
                      {item.category}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            onClick={() => setLightboxItem(null)}
          >
            <div className="absolute inset-0 bg-charcoal-950/95 backdrop-blur-xl" />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="relative z-10 max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setLightboxItem(null)}
                className="absolute -top-12 right-0 w-10 h-10 glass rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors z-10"
              >
                <X size={18} />
              </button>
              <div className="rounded-2xl overflow-hidden border border-white/10">
                <img
                  src={lightboxItem.src}
                  alt={lightboxItem.title}
                  className="w-full max-h-[70vh] object-cover"
                />
                <div className="glass p-5 flex items-center justify-between">
                  <div>
                    <div className="text-white font-semibold">{lightboxItem.title}</div>
                    <div className="text-slate-400 text-sm mt-0.5">{lightboxItem.car}</div>
                  </div>
                  <span className="text-blue-400 text-xs bg-blue-500/10 px-3 py-1.5 rounded-full border border-blue-500/20">
                    {lightboxItem.category}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="section-divider" />
      <UrgencyCTASection />
    </>
  );
}
