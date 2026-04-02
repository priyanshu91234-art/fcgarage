'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User, Phone, Mail, Car, Wrench,
  Calendar, MessageSquare, ArrowRight,
  ArrowLeft, Check, Clock, Shield
} from 'lucide-react';
import { fadeUp } from '@/components/ui/animations';

const services = [
  'Full Color Wrap',
  'Partial Wrap',
  'Chrome Delete',
  'Coilovers / Lowering Springs',
  'Custom Work',
  'Multiple Services',
  'Not Sure — Need Consultation',
];

const steps = [
  { label: 'Your Info', icon: User },
  { label: 'Your Car', icon: Car },
  { label: 'Schedule', icon: Calendar },
];

interface FormData {
  name: string;
  phone: string;
  email: string;
  carModel: string;
  carYear: string;
  serviceType: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

const initialData: FormData = {
  name: '',
  phone: '',
  email: '',
  carModel: '',
  carYear: '',
  serviceType: '',
  preferredDate: '',
  preferredTime: '',
  message: '',
};

export default function AppointmentPage() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<FormData>(initialData);
  const [submitted, setSubmitted] = useState(false);

  const update = (field: keyof FormData, value: string) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const canAdvance = () => {
    if (step === 0) return formData.name && formData.phone && formData.email;
    if (step === 1) return formData.carModel && formData.serviceType;
    if (step === 2) return formData.preferredDate && formData.preferredTime;
    return true;
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-charcoal-950 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-500/5 rounded-full blur-[100px]" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="text-blue-400/70 text-xs tracking-[0.3em] uppercase font-medium mb-4">
              Start Your Build
            </div>
            <h1 className="font-display text-6xl sm:text-7xl text-white tracking-wide mb-4">
              BOOK YOUR
              <br />
              <span className="gradient-text-blue">CONSULTATION</span>
            </h1>
            <div className="flex flex-wrap gap-4 mt-6">
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <Clock size={15} className="text-blue-400" />
                We respond within 24 hours
              </div>
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <Shield size={15} className="text-blue-400" />
                No payment required to book
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Form Section */}
      <section className="pb-28 bg-charcoal-950">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                {/* Urgency banner */}
                <div className="mb-8 p-4 rounded-xl bg-red-500/5 border border-red-500/20 flex items-center gap-3">
                  <span className="urgency-dot" />
                  <span className="text-red-400/80 text-sm">
                    <strong className="text-red-400">Limited availability this week</strong>
                    {' '}— only a few consultation slots remaining.
                  </span>
                </div>

                {/* Step indicators */}
                <div className="flex items-center gap-3 mb-10">
                  {steps.map((s, i) => {
                    const Icon = s.icon;
                    const isActive = i === step;
                    const isDone = i < step;
                    return (
                      <div key={s.label} className="flex items-center gap-3 flex-1">
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300 ${
                              isDone
                                ? 'bg-blue-500 border-blue-500 text-white'
                                : isActive
                                ? 'border-blue-500 text-blue-400 bg-blue-500/10'
                                : 'border-white/10 text-slate-600'
                            }`}
                          >
                            {isDone ? <Check size={16} /> : <Icon size={16} />}
                          </div>
                          <span
                            className={`text-sm font-medium hidden sm:block transition-colors ${
                              isActive ? 'text-white' : isDone ? 'text-blue-400' : 'text-slate-600'
                            }`}
                          >
                            {s.label}
                          </span>
                        </div>
                        {i < steps.length - 1 && (
                          <div className={`flex-1 h-px transition-colors ${isDone ? 'bg-blue-500' : 'bg-white/[0.06]'}`} />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Step content */}
                <div className="glass-light rounded-2xl border border-white/[0.06] p-8">
                  <AnimatePresence mode="wait">
                    {step === 0 && (
                      <motion.div
                        key="step0"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-5"
                      >
                        <h2 className="text-white font-semibold text-lg mb-6">Tell us about yourself</h2>
                        <div>
                          <label className="block text-slate-400 text-xs uppercase tracking-widest mb-2 font-medium">
                            Full Name *
                          </label>
                          <div className="relative">
                            <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" />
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
                            Phone Number *
                          </label>
                          <div className="relative">
                            <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" />
                            <input
                              type="tel"
                              placeholder="+91 98765 43210"
                              value={formData.phone}
                              onChange={(e) => update('phone', e.target.value)}
                              className="input-premium w-full pl-11 pr-4 py-3.5 rounded-xl text-sm"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-slate-400 text-xs uppercase tracking-widest mb-2 font-medium">
                            Email Address *
                          </label>
                          <div className="relative">
                            <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" />
                            <input
                              type="email"
                              placeholder="you@email.com"
                              value={formData.email}
                              onChange={(e) => update('email', e.target.value)}
                              className="input-premium w-full pl-11 pr-4 py-3.5 rounded-xl text-sm"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {step === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-5"
                      >
                        <h2 className="text-white font-semibold text-lg mb-6">About your car</h2>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="col-span-2 sm:col-span-1">
                            <label className="block text-slate-400 text-xs uppercase tracking-widest mb-2 font-medium">
                              Car Make & Model *
                            </label>
                            <div className="relative">
                              <Car size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" />
                              <input
                                type="text"
                                placeholder="e.g. BMW M4"
                                value={formData.carModel}
                                onChange={(e) => update('carModel', e.target.value)}
                                className="input-premium w-full pl-11 pr-4 py-3.5 rounded-xl text-sm"
                              />
                            </div>
                          </div>
                          <div className="col-span-2 sm:col-span-1">
                            <label className="block text-slate-400 text-xs uppercase tracking-widest mb-2 font-medium">
                              Year
                            </label>
                            <input
                              type="text"
                              placeholder="e.g. 2023"
                              value={formData.carYear}
                              onChange={(e) => update('carYear', e.target.value)}
                              className="input-premium w-full px-4 py-3.5 rounded-xl text-sm"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-slate-400 text-xs uppercase tracking-widest mb-2 font-medium">
                            Service Required *
                          </label>
                          <div className="relative">
                            <Wrench size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none" />
                            <select
                              value={formData.serviceType}
                              onChange={(e) => update('serviceType', e.target.value)}
                              className="input-premium w-full pl-11 pr-4 py-3.5 rounded-xl text-sm appearance-none cursor-pointer"
                            >
                              <option value="" disabled>Select a service</option>
                              {services.map((s) => (
                                <option key={s} value={s} className="bg-charcoal-800">{s}</option>
                              ))}
                            </select>
                          </div>
                        </div>
                        <div>
                          <label className="block text-slate-400 text-xs uppercase tracking-widest mb-2 font-medium">
                            Tell Us More (optional)
                          </label>
                          <div className="relative">
                            <MessageSquare size={16} className="absolute left-4 top-4 text-slate-600" />
                            <textarea
                              placeholder="Colour ideas, inspiration, questions — tell us everything."
                              value={formData.message}
                              onChange={(e) => update('message', e.target.value)}
                              rows={3}
                              className="input-premium w-full pl-11 pr-4 py-3.5 rounded-xl text-sm resize-none"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-5"
                      >
                        <h2 className="text-white font-semibold text-lg mb-6">Choose your slot</h2>
                        <div>
                          <label className="block text-slate-400 text-xs uppercase tracking-widest mb-2 font-medium">
                            Preferred Date *
                          </label>
                          <div className="relative">
                            <Calendar size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none" />
                            <input
                              type="date"
                              value={formData.preferredDate}
                              onChange={(e) => update('preferredDate', e.target.value)}
                              min={new Date().toISOString().split('T')[0]}
                              className="input-premium w-full pl-11 pr-4 py-3.5 rounded-xl text-sm"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-slate-400 text-xs uppercase tracking-widest mb-2 font-medium">
                            Preferred Time *
                          </label>
                          <div className="grid grid-cols-3 gap-2">
                            {['10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM', '6:00 PM', 'Flexible'].map((t) => (
                              <button
                                key={t}
                                type="button"
                                onClick={() => update('preferredTime', t)}
                                className={`py-2.5 px-3 rounded-xl text-sm font-medium border transition-all duration-200 ${
                                  formData.preferredTime === t
                                    ? 'bg-blue-500 border-blue-500 text-white shadow-lg shadow-blue-500/20'
                                    : 'border-white/[0.08] text-slate-400 hover:border-white/20 hover:text-white'
                                }`}
                              >
                                {t}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Summary */}
                        <div className="mt-6 p-5 rounded-xl bg-blue-500/5 border border-blue-500/15">
                          <div className="text-blue-400 text-xs font-semibold uppercase tracking-widest mb-3">
                            Booking Summary
                          </div>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-slate-500">Name</span>
                              <span className="text-white">{formData.name}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-500">Car</span>
                              <span className="text-white">{formData.carModel} {formData.carYear}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-500">Service</span>
                              <span className="text-white">{formData.serviceType}</span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Navigation buttons */}
                  <div className="flex gap-3 mt-8">
                    {step > 0 && (
                      <button
                        onClick={() => setStep(step - 1)}
                        className="flex items-center gap-2 px-5 py-3.5 rounded-xl border border-white/10 text-slate-400 hover:text-white hover:border-white/20 text-sm font-medium transition-all duration-200"
                      >
                        <ArrowLeft size={15} />
                        Back
                      </button>
                    )}
                    {step < steps.length - 1 ? (
                      <button
                        onClick={() => canAdvance() && setStep(step + 1)}
                        disabled={!canAdvance()}
                        className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                          canAdvance()
                            ? 'bg-blue-500 hover:bg-blue-400 text-white shadow-lg shadow-blue-500/25 btn-shimmer'
                            : 'bg-white/[0.04] text-slate-600 cursor-not-allowed'
                        }`}
                      >
                        Continue
                        <ArrowRight size={15} />
                      </button>
                    ) : (
                      <button
                        onClick={() => canAdvance() && handleSubmit()}
                        disabled={!canAdvance()}
                        className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                          canAdvance()
                            ? 'bg-blue-500 hover:bg-blue-400 text-white shadow-lg shadow-blue-500/25 btn-shimmer'
                            : 'bg-white/[0.04] text-slate-600 cursor-not-allowed'
                        }`}
                      >
                        Confirm Booking
                        <Check size={15} />
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, type: 'spring' }}
                className="text-center py-16"
              >
                <div className="w-20 h-20 rounded-full bg-blue-500/15 border border-blue-500/30 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-blue-500/20">
                  <Check size={36} className="text-blue-400" />
                </div>
                <h2 className="font-display text-5xl text-white tracking-wide mb-4">
                  YOU&apos;RE BOOKED.
                </h2>
                <p className="text-slate-400 text-base leading-relaxed max-w-md mx-auto mb-8">
                  We&apos;ve received your consultation request, <strong className="text-white">{formData.name}</strong>.
                  Our team will call you at <strong className="text-white">{formData.phone}</strong> within 24 hours to confirm your slot and discuss your build.
                </p>
                <div className="p-6 glass-light rounded-2xl border border-white/[0.06] max-w-sm mx-auto text-left mb-8">
                  <div className="text-xs text-slate-500 uppercase tracking-widest mb-3 font-medium">Your Booking Details</div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Service</span>
                      <span className="text-white">{formData.serviceType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Car</span>
                      <span className="text-white">{formData.carModel}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Date</span>
                      <span className="text-white">{formData.preferredDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Time</span>
                      <span className="text-white">{formData.preferredTime}</span>
                    </div>
                  </div>
                </div>
                <p className="text-slate-500 text-sm">
                  Questions? DM us on Instagram{' '}
                  <a
                    href="https://instagram.com/fc3_dito"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300"
                  >
                    @fc3_dito
                  </a>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
