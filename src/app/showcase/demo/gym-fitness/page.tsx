"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Dumbbell, Clock, Phone, MapPin, Play } from "lucide-react";
import { useState } from "react";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897";
const navItems = [
  { label: "Classes", href: "#classes" },
  { label: "Membership", href: "#membership" },
  { label: "Schedule", href: "#schedule" },
  { label: "About", href: "#about" },
];

const classes = [
  { name: "HIIT Training", time: "6:00 AM", instructor: "Sarah M.", duration: "45 min" },
  { name: "Yoga Flow", time: "8:00 AM", instructor: "James R.", duration: "60 min" },
  { name: "Strength Circuit", time: "12:00 PM", instructor: "Mike T.", duration: "45 min" },
  { name: "Spin Class", time: "5:30 PM", instructor: "Lisa K.", duration: "45 min" },
  { name: "CrossFit", time: "6:30 PM", instructor: "Tom B.", duration: "60 min" },
];

export default function GymDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-svh text-deep-charcoal">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-warm-white-muted">
        <div className="px-6 lg:px-12 h-16 lg:h-20 flex items-center justify-between">
          <Link href="/showcase" className="text-[#C34438] font-heading font-bold text-xl tracking-tight">
            Apex Fitness
          </Link>
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="text-sm font-medium hover:text-honey-yellow transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {label}
              </Link>
            ))}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi WEBEE, I'm inspired by fitness and want to discuss building my digital hive for a healthier lifestyle.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-full bg-honey-yellow text-deep-charcoal font-bold text-sm hover:bg-honey-yellow-hover transition-colors"
            >
              Join
            </a>
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-deep-charcoal"
            aria-label="Toggle menu"
            data-uiverse-tooltip="Toggle fitness navigation"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden bg-white border-t border-warm-white-muted"
          >
            <div className="px-6 py-6 space-y-4">
              {navItems.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  onClick={() => setIsOpen(false)}
                  className="block py-4 text-lg font-medium border-b border-warm-white-muted last:border-0"
                >
                  {label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section id="about" className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-deep-charcoal scroll-mt-24">
        <div className="absolute inset-0 w-full h-full">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&h=900&fit=crop"
            alt="Gym interior"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1e2132] via-[#2a1f35] to-[#3d1c2f]" />
        </div>
        <div className="relative z-10 px-6 lg:px-12 max-w-2xl mx-auto text-warm-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-honey-yellow text-deep-charcoal font-heading font-bold text-sm uppercase mb-6"
          >
            Fitness • WEBEE Demo
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading text-5xl md:text-6xl font-bold text-warm-white mb-6 leading-tight"
          >
            Apex Fitness
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg text-warm-white/80 mb-10 max-w-lg mx-auto leading-relaxed"
          >
            Train harder, live stronger. Expert coaching and state-of-the-art
            facilities for every fitness level.
          </motion.p>
        </div>
      </section>

      <section id="classes" className="px-6 lg:px-12 py-20 bg-white scroll-mt-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
              Class Schedule
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-deep-charcoal mb-2">
              Group Classes
            </h2>
            <p className="text-deep-charcoal/60">Something for every fitness level.</p>
          </div>

          <div id="schedule" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 scroll-mt-24">
            {classes.map((cls, index) => (
              <motion.div
                whileHover={{ y: -6 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: Math.min(index, 5) * 0.07 }}
                key={cls.name}
                className="p-6 rounded-xl border border-warm-white-muted bg-white"
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-heading font-bold text-deep-charcoal">
                    {cls.name}
                  </h4>
                  <span className="text-honey-yellow font-bold">{cls.time}</span>
                </div>
                <p className="text-sm text-deep-charcoal/60 mb-2">
                  with {cls.instructor} • {cls.duration}
                </p>
                <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi Apex Fitness, I'd like to book ${cls.name} at ${cls.time}.`)}`} target="_blank" rel="noopener noreferrer" data-uiverse-tooltip={`Book a ${cls.duration} ${cls.name} class`} data-demo-button="success" className="inline-flex items-center gap-2 text-sm font-medium text-honey-yellow hover:underline">
                  Book Class
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="membership" className="px-6 lg:px-12 py-20 bg-honey-yellow/5 scroll-mt-24">
        <div className="max-w-4xl mx-auto rounded-xl bg-deep-charcoal overflow-hidden">
          <div className="px-6 lg:px-12 py-16 text-warm-white">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="max-w-md">
                <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
                  Ready to Transform?
                </h2>
                <p className="text-warm-white/60 mb-6">
                  Join Apex Fitness today and start your journey to a stronger,
                  healthier you.
                </p>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi WEBEE, I'm inspired by fitness and want to discuss building my digital hive for a healthier lifestyle.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  <button className="flex items-center gap-2 bg-honey-yellow text-deep-charcoal hover:bg-honey-yellow-hover hover:-translate-y-0.5 active:scale-95 rounded-full px-8 py-4 font-bold transition-all duration-300">
                    WhatsApp Us
                  </button>
                </a>
              </div>
              <div className="hidden md:block">
                <Play size={48} className="text-honey-yellow opacity-20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 lg:px-12 py-12 bg-warm-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-deep-charcoal/70 text-sm leading-relaxed">
            <span className="font-semibold text-deep-charcoal">WEBEE Demo Concept:</span> This is a functional demo website created by WEBEE to
            showcase our design and development capabilities. It is not a completed client project.
            <br /><br />
            <strong>Want a website like this?</strong> Contact us directly via WhatsApp.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi WEBEE, I want a gym/fitness website like the Apex Fitness demo.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              <button className="flex items-center gap-2 bg-honey-yellow text-deep-charcoal hover:bg-honey-yellow-hover hover:-translate-y-0.5 active:scale-95 rounded-full px-8 py-4 font-bold transition-all duration-300">
                WhatsApp Us
              </button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}