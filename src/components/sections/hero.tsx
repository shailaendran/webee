"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Button from "@/components/ui/button";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi WEBEE, I'm interested in your services after visiting your website. I'd like to discuss a digital project.",
);
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "msshailaendran@gmail.com";

export function Hero() {
  return (
    <section className="relative w-full bg-deep-charcoal overflow-hidden">
      {/* Background glow elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-honey-yellow/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-honey-yellow/5 rounded-full blur-[120px] -z-10" />

      <div className="relative px-6 lg:px-12 pt-20 pb-32 lg:pt-32 lg:pb-40">
        <div className="max-w-6xl mx-auto">
          {/* Kickers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="w-1 h-3 bg-honey-yellow rounded-full" />
            <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider">
              Digital Agency • WEBEE
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight mb-8 tracking-tight"
          >
            Your Business Deserves More<span className="text-honey-yellow"> Than Just a Website.</span>
          </motion.h1>

          {/* Supporting text */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-lg md:text-xl text-warm-white/70 leading-relaxed mb-10 max-w-2xl font-body"
          >
            We build digital experiences that work as hard as you do. From
            WordPress websites to AI-assisted applications and custom-coded
            platforms, WEBEE turns your ideas into useful digital products —
            designed with precision, developed with purpose.
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 items-start sm:items-center"
          >
            <a
              href="/services"
              className="inline-flex items-center gap-2"
            >
              <Button variant="shine" size="lg" className="w-full sm:w-auto">
                Explore Our Services <ArrowRight size={20} />
              </Button>
            </a>
            <a
              href="/showcase"
              className="inline-flex items-center gap-2"
            >
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                View Our Work
              </Button>
            </a>
          </motion.div>

          {/* Contact bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-12 pt-8 border-t border-white/10 flex items-center justify-between gap-6"
          >
            <div className="flex items-center gap-3 text-warm-white/50 text-sm font-body">
              <Play size={16} className="text-honey-yellow" />
              <span>Have an idea? Let's talk.</span>
            </div>
            <div className="flex items-center gap-4">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-warm-white/60 hover:text-white transition-colors font-medium text-sm"
              >
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4 text-honey-yellow" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15.64v-4.95l-4.27 2.65c-.53.33-1.05.5-1.59.5s-1.06-.17-1.59-.5l-4.27-2.65V12c0-4.42 3.58-8 8-8s8 3.58 8 8-3.58 8-8 8m6.48-11.34c-.03-.27-.14-.52-.33-.71l-5.62-5.62c-.38-.38-.87-.58-1.39-.58-.51 0-1.02.2-1.39.58L5.6 11.26c-.39.39-.59.91-.59 1.45s.2 1.06.59 1.45l2.65 2.65c.19.19.44.29.7.29s.51-.1.7-.29l4.98-4.98c.38-.38.58-.9.58-1.45s-.2-1.07-.59-1.45z" />
                  </svg>
                  WhatsApp
                </span>
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Inquiry from WEBEE website`}
                className="text-warm-white/60 hover:text-white transition-colors font-medium text-sm"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}