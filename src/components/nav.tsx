"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Mail, Smartphone } from "lucide-react";
import Button from "@/components/ui/button";
import { cn } from "@/lib/utils";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi WEBEE, I'm interested in your digital development services. How can we help bring my idea to life?",
);

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/showcase", label: "Showcase" },
  { href: "/how-we-work", label: "How We Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out",
        scrolled
          ? "bg-white/80 backdrop-blur-md border-b border-white/50 shadow-sm"
          : "bg-transparent",
      )}
    >
      <div className="w-full px-6 lg:px-12">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2"
            onClick={() => setIsOpen(false)}
          >
            <span className={cn("flex items-baseline font-heading font-bold text-2xl tracking-tight", scrolled ? "text-deep-charcoal" : "text-white")}>
              <span className="relative inline-block">
                <span className="text-5xl lg:text-6xl leading-none text-honey-yellow [text-shadow:0_0_6px_rgba(245,200,76,0.9),0_0_18px_rgba(245,180,30,0.75),0_0_34px_rgba(245,170,0,0.5)]">W</span>
                <Image src="/bee.png" alt="" width={192} height={125} priority className="pointer-events-none absolute left-1/2 -top-3 w-9 h-auto -translate-x-1/2 lg:-top-4 lg:w-11" />
              </span>
              eBee
            </span>
          </Link>

          {/* Desktop menu */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-deep-charcoal/80 hover:text-honey-yellow transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:block"
            >
              <Button variant="whatsapp" size="sm" className="flex items-center gap-2">
                <Smartphone size={18} />
                <span>WhatsApp</span>
              </Button>
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-deep-charcoal"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden bg-white border-t border-white/50"
          >
            <div className="px-6 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block py-4 text-lg font-medium text-deep-charcoal hover:text-honey-yellow transition-colors border-b border-warm-white-muted last:border-0"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-warm-white-muted">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block py-4 text-lg font-medium text-deep-charcoal hover:text-honey-yellow transition-colors flex items-center gap-3"
                >
                  <Smartphone size={20} />
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}