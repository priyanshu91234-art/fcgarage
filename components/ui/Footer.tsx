'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Instagram, Phone, Mail, MapPin, Zap, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 border-t border-white/[0.06] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
                <Zap size={18} className="text-blue-400" />
              </div>
              <div>
                <div className="font-display text-xl text-white tracking-wider leading-none">FC GARAGE</div>
                <div className="text-[10px] text-blue-400/80 tracking-[0.25em] uppercase">WRAPS</div>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs mb-6">
              Delhi&apos;s premier automotive wrap studio. We don&apos;t just wrap cars — we transform them into statements.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com/fc3_dito"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg glass-light border border-white/10 flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-400/30 transition-all duration-300"
              >
                <Instagram size={18} />
              </a>
              <a
                href="tel:+911234567890"
                className="w-10 h-10 rounded-lg glass-light border border-white/10 flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-400/30 transition-all duration-300"
              >
                <Phone size={18} />
              </a>
              <a
                href="mailto:hello@fcgaragewraps.com"
                className="w-10 h-10 rounded-lg glass-light border border-white/10 flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-400/30 transition-all duration-300"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm tracking-widest uppercase">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { href: '/', label: 'Home' },
                { href: '/services', label: 'Services' },
                { href: '/gallery', label: 'Gallery' },
                { href: '/appointment', label: 'Book Appointment' },
                { href: '/contact', label: 'Get a Quote' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-blue-400 text-sm transition-colors duration-200 flex items-center gap-1 group"
                  >
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm tracking-widest uppercase">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-blue-400 mt-0.5 shrink-0" />
                <span className="text-slate-400 text-sm leading-relaxed">
                  FC Garage, Delhi, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-blue-400 shrink-0" />
                <a href="tel:+911234567890" className="text-slate-400 hover:text-white text-sm transition-colors">
                  +91 12345 67890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Instagram size={16} className="text-blue-400 shrink-0" />
                <a
                  href="https://instagram.com/fc3_dito"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white text-sm transition-colors"
                >
                  @fc3_dito
                </a>
              </li>
            </ul>

            <div className="mt-6 p-4 rounded-lg bg-blue-500/5 border border-blue-500/20">
              <div className="text-xs text-blue-400/80 uppercase tracking-widest mb-1 font-medium">Hours</div>
              <div className="text-white text-sm font-medium">Mon – Sat: 10am – 7pm</div>
              <div className="text-slate-500 text-xs mt-1">By appointment only on Sundays</div>
            </div>
          </div>
        </div>

        <div className="section-divider mb-8" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-600 text-xs">
            © {new Date().getFullYear()} FC Garage Wraps. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs">
            Built for performance. Designed for perfection.
          </p>
        </div>
      </div>
    </footer>
  );
}
