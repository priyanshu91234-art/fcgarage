'use client';

import { useRef, useState, useCallback, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { fadeUp } from '@/components/ui/animations';
import { MoveHorizontal } from 'lucide-react';

const beforeAfterPairs = [
  {
    label: 'Full Matte Black Wrap',
    before: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80&auto=format',
    after: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80&auto=format',
    tag: 'Full Wrap',
  },
  {
    label: 'Chrome Delete + Matte Finish',
    before: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=800&q=80&auto=format',
    after: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80&auto=format',
    tag: 'Chrome Delete',
  },
];

function BeforeAfterSlider({ before, after }: { before: string; after: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const isDragging = useRef(false);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current || !isDragging.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  }, []);

  const handleMouseDown = () => { isDragging.current = true; };
  const handleMouseUp = () => { isDragging.current = false; };

  useEffect(() => {
    const onMove = (e: MouseEvent) => handleMove(e.clientX);
    const onTouchMove = (e: TouchEvent) => handleMove(e.touches[0].clientX);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchmove', onTouchMove);
    window.addEventListener('touchend', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [handleMove]);

  return (
    <div
      ref={containerRef}
      className="before-after-container w-full h-72 sm:h-96 rounded-2xl overflow-hidden select-none"
      onMouseDown={handleMouseDown}
      onTouchStart={(e) => {
        isDragging.current = true;
        handleMove(e.touches[0].clientX);
      }}
    >
      {/* After (full width) */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${after}')` }}
      />
      {/* Overlay label */}
      <div className="absolute top-4 right-4 z-20">
        <span className="glass text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-white/10">
          AFTER
        </span>
      </div>

      {/* Before (clipped) */}
      <div
        className="absolute inset-0 bg-cover bg-center overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${before}')` }}
        />
        {/* Gray desaturate overlay for "before" */}
        <div className="absolute inset-0 bg-slate-600/20" />
      </div>

      {/* Before label */}
      <div className="absolute top-4 left-4 z-20">
        <span className="glass text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-white/10">
          BEFORE
        </span>
      </div>

      {/* Slider line */}
      <div
        className="before-after-slider"
        style={{ left: `${position}%` }}
        onMouseDown={handleMouseDown}
        onTouchStart={(e) => {
          isDragging.current = true;
          e.stopPropagation();
        }}
      >
        <div className="before-after-handle">
          <MoveHorizontal size={16} className="text-blue-400" />
        </div>
      </div>
    </div>
  );
}

export default function BeforeAfterSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [activeIndex, setActiveIndex] = useState(0);
  const active = beforeAfterPairs[activeIndex];

  return (
    <section ref={ref} className="py-28 bg-charcoal-900/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-blue-500/3 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <div className="text-blue-400/70 text-xs tracking-[0.3em] uppercase font-medium mb-4">
              The FC Difference
            </div>
            <h2 className="font-display text-5xl sm:text-6xl text-white tracking-wide leading-tight mb-6">
              SEE THE
              <br />
              <span className="gradient-text-blue">TRANSFORMATION</span>
            </h2>
            <p className="text-slate-400 leading-relaxed mb-8 max-w-md">
              Factory paint is forgettable. Our wraps are conversation starters.
              Drag the slider to see exactly what we bring to every build.
            </p>

            {/* Pair selector */}
            <div className="flex flex-col gap-3">
              {beforeAfterPairs.map((pair, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-300 border ${
                    activeIndex === i
                      ? 'glass border-blue-500/30 bg-blue-500/5'
                      : 'border-white/[0.06] hover:border-white/10'
                  }`}
                >
                  <div
                    className={`w-2 h-2 rounded-full flex-shrink-0 ${
                      activeIndex === i ? 'bg-blue-400' : 'bg-slate-600'
                    }`}
                  />
                  <div>
                    <div className="text-white text-sm font-medium">{pair.label}</div>
                    <div className="text-slate-500 text-xs mt-0.5">{pair.tag}</div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Right: Slider */}
          <motion.div
            variants={fadeUp}
            custom={1}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <BeforeAfterSlider before={active.before} after={active.after} />
            <p className="text-slate-600 text-xs text-center mt-3 tracking-wider uppercase">
              Drag slider to compare
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
