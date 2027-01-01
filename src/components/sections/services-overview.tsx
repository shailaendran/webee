"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Code, Brain, Layers, Sparkles, Smartphone, Rocket } from "lucide-react";

const services = [
  {
    title: "WordPress Development",
    icon: Code,
    description:
      "Business websites, landing pages, ecommerce stores, and corporate sites built on WordPress with responsive design and SEO-friendly structure.",
    href: "/services/wordpress",
  },
  {
    title: "Vibe Coding / AI-Assisted",
    icon: Brain,
    description:
      "Rapid prototyping, startup MVPs, and AI-powered applications using modern AI-assisted development workflows with honest, production-aware delivery.",
    href: "/services/vibe-coding",
  },
  {
    title: "Custom Development",
    icon: Layers,
    description:
      "React and Next.js applications, backend systems, database integration, admin dashboards, and scalable custom business software.",
    href: "/services/custom-development",
  },
];

export function ServicesOverview() {
  return (
    <section className="px-6 lg:px-12 pt-20 pb-24 lg:pt-24 lg:pb-32 bg-warm-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
            Our Development Approaches
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-deep-charcoal leading-tight mb-6">
            Three Ways to Build<span className="text-honey-yellow"> Your Digital Presence</span>
          </h2>
          <p className="text-lg text-deep-charcoal/60 max-w-2xl mx-auto leading-relaxed">
            Choose the approach that matches your business needs — not the
            other way around.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <motion.div
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.98 }}
              key={service.title}
              className="group relative p-8 md:p-10 bg-white rounded-xl border border-white/50 hover:border-honey-yellow/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-honey-yellow/10 flex items-center justify-center text-honey-yellow mb-6 group-hover:bg-honey-yellow group-hover:text-deep-charcoal transition-colors">
                <service.icon size={24} />
              </div>
              <h3 className="font-heading text-xl font-bold text-deep-charcoal mb-3">
                {service.title}
              </h3>
              <p className="text-sm text-deep-charcoal/60 leading-relaxed mb-6">
                {service.description}
              </p>
              <Link
                href={service.href}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-honey-yellow hover:underline decoration-honey-yellow/30 decoration-2 underline-offset-4"
              >
                Learn more <span aria-hidden="true">→</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}