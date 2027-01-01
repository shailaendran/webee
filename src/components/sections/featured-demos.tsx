"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, MessageCircle } from "lucide-react";

const demos = [
  {
    title: "Saffron & Vine",
    category: "Restaurant",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop",
    href: "/showcase/demo/restaurant",
  },
  {
    title: "Apex Fitness",
    category: "Gym & Fitness",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop",
    href: "/showcase/demo/gym-fitness",
  },
  {
    title: "NexaFlow",
    category: "SaaS Landing",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    href: "/showcase/demo/saas",
  },
  {
    title: "Haven Realty",
    category: "Real Estate",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
    href: "/showcase/demo/real-estate",
  },
];

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897";

export function FeaturedDemos() {
  return (
    <section className="px-6 lg:px-12 pt-20 pb-24 lg:pt-24 lg:pb-32 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
              Featured Demos
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-deep-charcoal leading-tight">
              Websites We Can Build<span className="text-honey-yellow"> For You</span>
            </h2>
          </div>
          <Link
            href="/showcase"
            className="inline-flex items-center gap-2 text-sm font-medium text-honey-yellow hover:underline decoration-honey-yellow/30 decoration-2 underline-offset-4"
          >
            View all demos <ExternalLink size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {demos.map((demo) => {
            const whatsappMessage = encodeURIComponent(
              `Hi WEBEE, I'm interested in a website like "${demo.title}" (${demo.category}). Can we discuss this?`,
            );
            return (
              <motion.div
                whileHover={{ y: -8 }}
                whileTap={{ scale: 0.98 }}
                key={demo.title}
                className="group relative overflow-hidden rounded-xl border border-warm-white-muted bg-white"
              >
                <div className="relative h-48 md:h-56 overflow-hidden">
                  <img
                    src={demo.image}
                    alt={demo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300" />
                  <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur text-deep-charcoal text-xs font-medium">
                    {demo.category}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-lg font-bold text-deep-charcoal mb-2">
                    {demo.title}
                  </h3>
                  <p className="text-sm text-deep-charcoal/60 mb-4">
                    A {demo.category.toLowerCase()} website concept built by WEBEE.
                  </p>
                  <div className="flex items-center justify-between">
                    <Link
                      href={demo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-deep-charcoal hover:text-honey-yellow transition-colors"
                    >
                      Live Preview <ExternalLink size={16} />
                    </Link>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-honey-yellow text-deep-charcoal text-xs font-bold hover:bg-honey-yellow-hover transition-colors"
                    >
                      <MessageCircle size={14} /> Want this
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 p-6 rounded-lg bg-honey-yellow/5 border border-honey-yellow/10 text-center">
          <p className="text-deep-charcoal/70 text-sm leading-relaxed">
            <span className="font-semibold text-deep-charcoal">Note:</span> These are WEBEE demo concepts created to
            showcase our design and development capabilities. They are not completed client projects.
          </p>
        </div>
      </div>
    </section>
  );
}