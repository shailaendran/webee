"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Smartphone, Mail } from "lucide-react";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897";
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "msshailaendran@gmail.com";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi WEBEE, I'm interested in starting a digital project. Can we discuss your services?",
);

export function ContactBand() {
  return (
    <section className="px-6 lg:px-12 pt-16 pb-24 lg:pt-20 lg:pb-28 bg-honey-yellow">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-2xl p-8 md:p-12 bg-deep-charcoal text-warm-white"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjQ1LDIwMCw3NSwwLjAzKSIvPjwvc3ZnPg==')] opacity-40 pointer-events-none" />
          <div className="relative z-10">
            <span className="text-honey-yellow font-body text-xs font-semibold uppercase tracking-widest mb-4 block">
              Ready to Start?
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              Let&rsquo;s Build Your<span className="text-honey-yellow"> Digital Hive</span>
            </h2>
            <p className="text-warm-white/70 text-lg mb-8 max-w-xl mx-auto leading-relaxed">
              Reach out directly through WhatsApp or email. No forms, no
              databases — just a real conversation about your project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2"
              >
                <button className="flex items-center gap-2 bg-warm-white text-deep-charcoal hover:bg-honey-yellow-hover hover:-translate-y-0.5 active:scale-95 rounded-full px-6 py-3 font-body font-medium transition-all duration-300">
                  <Smartphone size={20} />
                  <span>WhatsApp Us</span>
                </button>
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Inquiry from WEBEE website`}
                className="inline-flex items-center gap-2"
              >
                <button className="flex items-center gap-2 border border-warm-white/30 text-warm-white hover:bg-warm-white/10 hover:-translate-y-0.5 active:scale-95 rounded-full px-6 py-3 font-body font-medium transition-all duration-300">
                  <Mail size={20} />
                  <span>Email Us</span>
                </button>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}