"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Mail, Smartphone } from "lucide-react";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897";
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "msshailaendran@gmail.com";

interface ServiceHeaderProps {
  title: string;
  subtitle: string;
  tagline: string;
  backHref?: string | null;
  backLabel?: string;
}

export function ServiceHeader({
  title,
  subtitle,
  tagline,
  backHref = "/services",
  backLabel = "Back to Services",
}: ServiceHeaderProps) {
  const whatsappMessage = encodeURIComponent(
    `Hi WEBEE, I'm interested in ${title.toLowerCase()}. Can we discuss this further?`,
  );

  return (
    <section className="relative bg-deep-charcoal overflow-hidden">
      <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-honey-yellow/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[300px] bg-honey-yellow/5 rounded-full blur-[100px] -z-10" />

      <div className="relative px-6 lg:px-12 pt-28 pb-20 lg:pt-32 lg:pb-28">
        {backHref && (
          <a
            href={backHref}
            className="inline-flex items-center gap-2 text-warm-white/60 hover:text-honey-yellow transition-colors mb-8"
          >
            <ArrowLeft size={18} />
            <span>{backLabel}</span>
          </a>
        )}
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider">
              {tagline}
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-lg md:text-xl text-warm-white/70 leading-relaxed mb-10"
          >
            {subtitle}
          </motion.p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              <button className="flex items-center gap-2 bg-honey-yellow text-deep-charcoal hover:bg-honey-yellow-hover hover:-translate-y-0.5 active:scale-95 rounded-full px-6 py-3 font-body font-medium transition-all duration-300">
                <Smartphone size={20} />
                <span>WhatsApp Us</span>
              </button>
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=Inquiry about ${title}`}
              className="inline-flex items-center gap-2"
            >
              <button className="flex items-center gap-2 border border-warm-white/30 text-warm-white hover:bg-warm-white/10 hover:-translate-y-0.5 active:scale-95 rounded-full px-6 py-3 font-body font-medium transition-all duration-300">
                <Mail size={20} />
                <span>Email Us</span>
              </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}