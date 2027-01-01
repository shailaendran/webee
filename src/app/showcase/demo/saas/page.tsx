"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Rocket, Zap, Layers } from "lucide-react";
import { useState } from "react";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897";

const features = [
  { title: "Real-time Analytics", icon: Zap, description: "Track your metrics in real-time with beautiful dashboards." },
  { title: "Team Collaboration", icon: Layers, description: "Work with your team seamlessly across projects." },
  { title: "API Integrations", icon: Rocket, description: "Connect with your favorite tools and services." },
];
const navItems = [
  { label: "Features", href: "#features" },
  { label: "Get Started", href: "#contact" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function SaaSDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-svh text-deep-charcoal">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-warm-white-muted">
        <div className="px-6 lg:px-12 h-16 lg:h-20 flex items-center justify-between">
          <Link href="/showcase" className="text-[#176B73] font-heading font-bold text-xl tracking-tight">
            NexaFlow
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
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi WEBEE, I'm inspired by SaaS platforms and want to discuss how I can build a digital hive for my business.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-full bg-honey-yellow text-deep-charcoal font-bold text-sm hover:bg-honey-yellow-hover transition-colors"
            >
              Get Started
            </a>
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-deep-charcoal"
            aria-label="Toggle menu"
            data-uiverse-tooltip="Toggle product navigation"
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

      <section id="about" className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#e0f7fa] via-[#b2e0e0] to-[#80deea] scroll-mt-24">
        <div className="relative z-10 px-6 lg:px-12 max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-honey-yellow text-deep-charcoal font-heading font-bold text-sm uppercase mb-6"
          >
            SaaS Landing • WEBEE Demo
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading text-5xl md:text-6xl font-bold text-deep-charcoal mb-6 leading-tight"
          >
            NexaFlow
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg text-deep-charcoal/60 mb-10 max-w-md mx-auto leading-relaxed"
          >
            The platform that helps teams ship faster. Modern infrastructure
            for growing startups.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi WEBEE, I'm inspired by SaaS platforms and want to discuss how I can build a digital hive for my business.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              <button data-uiverse-tooltip="Talk with the NexaFlow team" data-demo-button="primary" className="flex items-center gap-2 bg-honey-yellow text-deep-charcoal hover:bg-honey-yellow-hover hover:-translate-y-0.5 active:scale-95 rounded-full px-8 py-4 font-bold transition-all duration-300">
                Get Started
              </button>
            </a>
          </motion.div>
        </div>
      </section>

      <section id="features" className="px-6 lg:px-12 py-20 bg-white scroll-mt-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
              Product Features
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-deep-charcoal mb-2">
              Built for Scale
            </h2>
            <p className="text-deep-charcoal/60">Everything you need to build and grow.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feat, index) => (
              <motion.div
                whileHover={{ y: -6 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: Math.min(index, 5) * 0.07 }}
                key={feat.title}
                className="p-8 rounded-xl border border-warm-white-muted bg-white"
              >
                <div className="w-12 h-12 rounded-lg bg-honey-yellow/10 flex items-center justify-center text-honey-yellow mb-5">
                  <feat.icon size={24} />
                </div>
                <h4 className="font-heading font-bold text-deep-charcoal mb-3">
                  {feat.title}
                </h4>
                <p className="text-sm text-deep-charcoal/60 leading-relaxed">
                  {feat.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-6 lg:px-12 py-20 bg-deep-charcoal text-warm-white scroll-mt-24">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Start Building<span className="text-honey-yellow"> Today</span>
          </h2>
          <p className="text-warm-white/60 text-lg mb-8">
            Join thousands of teams using NexaFlow to ship better products.
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi WEBEE, I'm inspired by SaaS platforms and want to discuss how I can build a digital hive for my business.")}`}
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
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi WEBEE, I want a SaaS website like the NexaFlow demo.")}`}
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