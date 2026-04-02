'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User, Phone, Mail, Car, MessageSquare,
  ArrowRight, Check, Instagram, MapPin, Clock
} from 'lucide-react';
import { fadeUp } from '@/components/ui/animations';

const services = [
  'Full Color Wrap',
  'Partial Wrap',
  'Chrome Delete',
  'Coilovers / Lowering Springs',
  'Custom Work',
  'Not Sure Yet',
];

interface FormData {
  name: string;
  phone: string;
  email: string;
  carModel: string;
  serviceType: string;
  message: string;
}

const initialData: FormData = {
  name: '',
  phone: '',
  email: '',
  carModel: '',
  serviceType: '',
  message: '',
};

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>(initialData);
  const [submitted, setSubmitted] = useState(false);

  const update = (field: keyof FormData, value: string) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const canSubmit = formData.name && formData.phone && formData.serviceType;

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-charcoal-950 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-500/5 rounded-full blur-[100px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="text-blue-400/70 text-xs tracking-[0.3em] uppercase font-medium mb-4">
              Get In Touch
            </div>
            <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl text-white tracking-wide mb-4">
              GET A QUOTE
            </h1>
            <p className="text-slate-400 text-lg max-w-xl leading-relaxed">
              Tell us about your car and what you&apos;re thinking.
              We&apos;ll get back to you within 24 hours with a detailed quote.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="pb-28 bg-charcoal-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="glass-light rounded-2xl border border-white/[0.06] p-8"
                  >
                    <h2 className="text-white font-semibold text-lg mb-8">Quick Quote Request</h2>

                    <div className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-slate-400 text-xs uppercase tracking-widest mb-2 font-medium">
                            Name *
                          </label>
                          <div className="relative">
                            <User size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" />
                            <input
                              type="text"
                              placeholder="Your name"
                              value={formData.name}
                              onChange={(e) => update('name', e.target.value)}
                              className="input-premium w-full pl-11 pr-4 py-3.5 rounded-xl text-sm"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-slate-400 text-xs uppercase tracking-widest mb-2 font-medium">
                            Phone *
                          </label>
                          <div className="relative">
                            <Phone size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" />
                            <input
                              type="tel"
                              placeholder="+91 98765 43210"
                              value={formData.phone}
                              onChange={(e) => update('phone', e.target.value)}
                              className="input-premium w-full pl-11 pr-4 py-3.5 rounded-xl text-sm"
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-slate-400 text-xs uppercase tracking-widest mb-2 font-medium">
                          Email
                        </label>
                        <div className="relative">
                          <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" />
                          <input
                            type="email"
                            placeholder="you@email.com"
                            value={formData.email}
                            onChange={(e) => update('email', e.target.value)}
                            className="input-premium w-full pl-11 pr-4 py-3.5 rounded-xl text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-slate-400 text-xs uppercase tracking-widest mb-2 font-medium">
                          Car Make & Model
                        </label>
                        <div className="relative">
                          <Car size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" />
                          <input
                            type="text"
                            placeholder="e.g. BMW M3, Honda Civic Type R"
                            value={formData.carModel}
                            onChange={(e) => update('carModel', e.target.value)}
                            className="input-premium w-full pl-11 pr-4 py-3.5 rounded-xl text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-slate-400 text-xs uppercase tracking-widest mb-2 font-medium">
                          Service Type *
                        </label>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {services.map((s) => (
                            <button
                              key={s}
                              type="button"
                              onClick={() => update('serviceType', s)}
                              className={`py-2.5 px-3 rounded-xl text-xs font-medium border transition-all duration-200 text-left ${
                                formData.serviceType === s
                                  ? 'bg-blue-500 border-blue-500 text-white'
                                  : 'border-white/[0.08] text-slate-400 hover:border-white/20 hover:text-white'
                              }`}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-slate-400 text-xs uppercase tracking-widest mb-2 font-medium">
                          Tell Us More (optional)
                        </label>
                        <div className="relative">
                          <MessageSquare size={15} className="absolute left-4 top-4 text-slate-600" />
                          <textarea
                            placeholder="Reference colours, Instagram links, any questions..."
                            value={formData.message}
                            onChange={(e) => update('message', e.target.value)}
                            rows={4}
                            className="input-premium w-full pl-11 pr-4 py-3.5 rounded-xl text-sm resize-none"
                          />
                        </div>
                      </div>

                      <button
                        onClick={() => canSubmit && setSubmitted(true)}
                        disabled={!canSubmit}
                        className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl text-sm font-semibold transition-all duration-300 ${
                          canSubmit
                            ? 'bg-blue-500 hover:bg-blue-400 text-white shadow-xl shadow-blue-500/25 btn-shimmer'
                            : 'bg-white/[0.04] text-slate-600 cursor-not-allowed'
                        }`}
                      >
                        Send Quote Request
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, type: 'spring' }}
                    className="glass-light rounded-2xl border border-white/[0.06] p-12 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-blue-500/15 border border-blue-500/30 flex items-center justify-center mx-auto mb-5 shadow-xl shadow-blue-500/20">
                      <Check size={28} className="text-blue-400" />
                    </div>
                    <h2 className="font-display text-4xl text-white tracking-wide mb-3">
                      QUOTE SENT!
                    </h2>
                    <p className="text-slate-400 text-sm leading-relaxed max-w-sm mx-auto mb-6">
                      We&apos;ve received your request, <strong className="text-white">{formData.name}</strong>.
                      Expect a call or WhatsApp within 24 hours with your personalised quote.
                    </p>
                    <p className="text-slate-500 text-xs">
                      Want faster? DM{' '}
                      <a
                        href="https://instagram.com/fc3_dito"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400"
                      >
                        @fc3_dito
                      </a>{' '}
                      on Instagram
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Sidebar */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={1}
              className="lg:col-span-2 space-y-5"
            >
              {/* Instagram CTA */}
              <a
                href="https://instagram.com/fc3_dito"
                target="_blank"
                rel="noopener noreferrer"
                className="block glass-light rounded-2xl border border-white/[0.06] hover:border-blue-500/20 p-6 transition-all duration-300 card-hover group"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/10 border border-purple-500/20 group-hover:border-purple-500/40 transition-colors">
                    <Instagram size={22} className="text-purple-400" />
                  </div>
                  <div className="flex-1">
                    <div className="text-white font-semibold mb-1">DM to Get a Quote</div>
                    <div className="text-slate-400 text-sm mb-2">
                      The fastest way to reach us. Send your car model + what you&apos;re thinking.
                    </div>
                    <div className="text-blue-400 text-sm font-medium flex items-center gap-1">
                      @fc3_dito
                      <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </a>

              {/* Location */}
              <div className="glass-light rounded-2xl border border-white/[0.06] p-6">
                <div className="flex items-start gap-4 mb-5">
                  <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20">
                    <MapPin size={20} className="text-blue-400" />
                  </div>
                  <div>
                    <div className="text-white font-semibold mb-1">Visit Our Studio</div>
                    <div className="text-slate-400 text-sm leading-relaxed">
                      FC Garage, Delhi, India
                    </div>
                  </div>
                </div>
                {/* Map placeholder */}
                <div className="rounded-xl overflow-hidden border border-white/[0.06] bg-charcoal-800 h-40 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin size={28} className="text-blue-400/40 mx-auto mb-2" />
                    <div className="text-slate-600 text-xs">FC Garage, Delhi</div>
                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400/60 hover:text-blue-400 text-xs mt-1 block transition-colors"
                    >
                      Open in Maps →
                    </a>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="glass-light rounded-2xl border border-white/[0.06] p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Clock size={18} className="text-blue-400" />
                  <div className="text-white font-semibold">Studio Hours</div>
                </div>
                <div className="space-y-2">
                  {[
                    { day: 'Monday – Friday', time: '10:00 AM – 7:00 PM' },
                    { day: 'Saturday', time: '10:00 AM – 6:00 PM' },
                    { day: 'Sunday', time: 'By Appointment Only' },
                  ].map((row) => (
                    <div key={row.day} className="flex justify-between items-center">
                      <span className="text-slate-400 text-sm">{row.day}</span>
                      <span className="text-white text-sm font-medium">{row.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Book CTA */}
              <Link
                href="/appointment"
                className="group flex items-center justify-between w-full glass-light rounded-2xl border border-blue-500/20 hover:border-blue-500/40 bg-blue-500/5 p-6 transition-all duration-300 card-hover"
              >
                <div>
                  <div className="text-white font-semibold mb-1">Want a full consultation?</div>
                  <div className="text-slate-400 text-sm">Book an appointment slot →</div>
                </div>
                <ArrowRight size={20} className="text-blue-400 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
