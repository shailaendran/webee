"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MapPin, Phone, Clock, Home, DollarSign, Bed, Bath } from "lucide-react";
import { useState } from "react";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897";
const navItems = [
  { label: "Properties", href: "#properties" },
  { label: "For Sale", href: "#for-sale" },
  { label: "For Rent", href: "#contact" },
  { label: "About", href: "#about" },
];

const properties = [
  { title: "Modern Downtown Loft", price: "$850,000", location: "Downtown", beds: 2, baths: 2, sqft: 1200, image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80" },
  { title: "Family Suburban Home", price: "$650,000", location: "Greenwood", beds: 4, baths: 3, sqft: 2400, image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&h=300&fit=crop" },
  { title: "Luxury Penthouse", price: "$1,200,000", location: "Waterfront", beds: 3, baths: 3, sqft: 1800, image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&h=300&fit=crop" },
  { title: "Cozy Cottage", price: "$420,000", location: "Hillside", beds: 2, baths: 1, sqft: 900, image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=300&fit=crop" },
];

export default function RealEstateDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-svh text-deep-charcoal">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-warm-white-muted">
        <div className="px-6 lg:px-12 h-16 lg:h-20 flex items-center justify-between">
          <Link href="/showcase" className="text-[#1D5C4B] font-heading font-bold text-xl tracking-tight">
            Haven Realty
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
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi WEBEE, I'm inspired by real estate and want to discuss finding my dream digital home.")}`}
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
            data-uiverse-tooltip="Toggle property navigation"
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

      <section id="about" className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden scroll-mt-24">
        <div className="absolute inset-0 w-full h-full">
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&h=900&q=80"
            alt="Luxury home"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1e2132] via-[#2d3a4f] to-[#415a77]" />
        </div>
        <div className="relative z-10 px-6 lg:px-12 max-w-2xl mx-auto text-warm-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-honey-yellow text-deep-charcoal font-heading font-bold text-sm uppercase mb-6"
          >
            Real Estate • WEBEE Demo
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading text-5xl md:text-6xl font-bold text-warm-white mb-6 leading-tight"
          >
            Haven Realty
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg text-warm-white/80 mb-10 max-w-lg mx-auto leading-relaxed"
          >
            Find your dream home with our curated property listings. Expert
            guidance for buyers and sellers.
          </motion.p>
        </div>
      </section>

      <section id="properties" className="px-6 lg:px-12 py-20 bg-white scroll-mt-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
              Featured Properties
            </span>
            <h2 id="for-sale" className="font-heading text-4xl md:text-5xl font-bold text-deep-charcoal mb-2 scroll-mt-24">
              Properties for Sale
            </h2>
            <p className="text-deep-charcoal/60">Discover your next home today.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((prop, index) => (
              <motion.div
                whileHover={{ y: -6 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: Math.min(index, 5) * 0.07 }}
                key={prop.title}
                className="group relative overflow-hidden rounded-xl border border-warm-white-muted bg-white"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={prop.image}
                    alt={prop.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-honey-yellow font-heading font-bold text-sm uppercase">
                      For Sale
                    </span>
                    <span className="font-bold text-deep-charcoal">{prop.price}</span>
                  </div>
                  <h4 className="font-heading font-bold text-deep-charcoal mb-1">
                    {prop.title}
                  </h4>
                  <p className="text-sm text-deep-charcoal/60 mb-4">
                    {prop.location}
                  </p>
                  <div className="flex items-center gap-3 text-sm text-deep-charcoal/60">
                    <div className="flex items-center gap-1">
                      <Bed size={16} /> {prop.beds}
                    </div>
                    <div className="flex items-center gap-1">
                      <Bath size={16} /> {prop.baths}
                    </div>
                    <div className="flex items-center gap-1">
                      <Home size={16} /> {prop.sqft} sqft
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-6 lg:px-12 py-20 bg-deep-charcoal text-warm-white scroll-mt-24">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Find Your<span className="text-honey-yellow"> Dream Home</span>
          </h2>
          <p className="text-warm-white/60 text-lg mb-8">
            Contact us to schedule a viewing or discuss your property needs.
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi WEBEE, I'm inspired by real estate and want to discuss finding my dream digital home.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2"
          >
            <button data-uiverse-tooltip="Ask about a property" data-demo-button="info" className="flex items-center gap-2 bg-honey-yellow text-deep-charcoal hover:bg-honey-yellow-hover hover:-translate-y-0.5 active:scale-95 rounded-full px-8 py-4 font-bold transition-all duration-300">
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
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi WEBEE, I want a real estate website like the Haven Realty demo.")}`}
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