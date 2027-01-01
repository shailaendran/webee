"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Briefcase } from "lucide-react";
import { useState } from "react";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897";

const services = [
  { title: "Strategy Consulting", description: "Helping businesses define their vision and execute with clarity." },
  { title: "Financial Advisory", description: "Expert guidance for growth, investment, and risk management." },
  { title: "Operations Excellence", description: "Streamlining processes for maximum efficiency and impact." },
];
const navItems = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#insights" },
  { label: "Contact", href: "#contact" },
];

export default function CorporateDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-svh text-deep-charcoal">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-warm-white-muted">
        <div className="px-6 lg:px-12 h-16 lg:h-20 flex items-center justify-between">
          <Link href="/showcase" className="text-[#334E68] font-heading font-bold text-xl tracking-tight">
            Meridian Partners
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
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi WEBEE, I'm inspired by corporate consulting and want to discuss building my digital hive.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-full bg-honey-yellow text-deep-charcoal font-bold text-sm hover:bg-honey-yellow-hover transition-colors"
            >
              Contact
            </a>
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-deep-charcoal"
            aria-label="Toggle menu"
            data-uiverse-tooltip="Toggle company navigation"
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

      <section id="about" className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#1e2a38] via-[#2d3a4f] to-[#415a77] scroll-mt-24">
        <div className="relative z-10 px-6 lg:px-12 max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-honey-yellow text-deep-charcoal font-heading font-bold text-sm uppercase mb-6"
          >
            Corporate • WEBEE Demo
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading text-5xl md:text-6xl font-bold text-deep-charcoal mb-6 leading-tight"
          >
            Meridian Partners
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg text-deep-charcoal/60 mb-10 max-w-md mx-auto leading-relaxed"
          >
            Strategic consulting for ambitious businesses. Clarity, direction,
            and measurable results.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi WEBEE, I'm inspired by corporate consulting and want to discuss building my digital hive.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              <button data-uiverse-tooltip="Start a consultation" data-demo-button="primary" className="flex items-center gap-2 bg-honey-yellow text-deep-charcoal hover:bg-honey-yellow-hover hover:-translate-y-0.5 active:scale-95 rounded-full px-8 py-4 font-bold transition-all duration-300">
                Contact Us
              </button>
            </a>
          </motion.div>
        </div>
      </section>

      <section id="services" className="px-6 lg:px-12 py-20 bg-warm-white scroll-mt-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
              Our Services
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-deep-charcoal mb-2">
              Expert Consulting
            </h2>
            <p className="text-deep-charcoal/60">Partnering with businesses to achieve their goals.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((svc, index) => (
              <motion.div
                whileHover={{ y: -6 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: Math.min(index, 5) * 0.07 }}
                key={svc.title}
                id={index === 0 ? "insights" : undefined}
                className="p-8 rounded-xl border border-warm-white-muted bg-white"
              >
                <div className="w-12 h-12 rounded-lg bg-honey-yellow/10 flex items-center justify-center text-honey-yellow mb-5">
                  <Briefcase size={24} />
                </div>
                <h4 className="font-heading font-bold text-deep-charcoal mb-3">
                  {svc.title}
                </h4>
                <p className="text-sm text-deep-charcoal/60 leading-relaxed">
                  {svc.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-6 lg:px-12 py-20 bg-deep-charcoal text-warm-white scroll-mt-24">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Let's Grow Your<span className="text-honey-yellow"> Business</span>
          </h2>
          <p className="text-warm-white/60 text-lg mb-8">
            Schedule a consultation with our team today.
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi WEBEE, I'm inspired by corporate consulting and want to discuss building my digital hive.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2"
          >
            <button className="flex items-center gap-2 bg-honey-yellow text-deep-charcoal hover:bg-honey-yellow-hover hover:-translate-y-0.5 active:scale-95 rounded-full px-8 py-4 font-bold transition-all duration-300">
              WhatsApp Us
            </button>
          </a>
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
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi WEBEE, I want a corporate website like the Meridian Partners demo.")}`}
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