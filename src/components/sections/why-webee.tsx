"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Zap, Layout, Headphones, MessageCircle, Code2 } from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Right Approach for Your Business",
    description:
      "We match WordPress, AI-assisted, or custom development to your actual requirements — not a one-size-fits-all pitch.",
  },
  {
    icon: Zap,
    title: "Modern Technologies",
    description:
      "React, Next.js, WordPress, and AI-assisted workflows power fast, secure, and maintainable digital products.",
  },
  {
    icon: Layout,
    title: "Responsive & User-Friendly",
    description:
      "Every website works beautifully across desktop, tablet, and mobile with intuitive navigation and clean layouts.",
  },
  {
    icon: Headphones,
    title: "Clear Communication",
    description:
      "No contact forms or databases. You reach us directly through WhatsApp or email — real people, real conversations.",
  },
  {
    icon: MessageCircle,
    title: "Customizable Solutions",
    description:
      "Solutions built around your business goals, not templates forced to fit. Fully adaptable as you grow.",
  },
  {
    icon: Code2,
    title: "Support & Maintenance",
    description:
      "Ongoing updates, maintenance, and support options so your digital presence stays current and secure.",
  },
];

export function WhyWebee() {
  return (
    <section className="px-6 lg:px-12 pt-20 pb-24 lg:pt-24 lg:pb-32 bg-warm-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
            Why WEBEE
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-deep-charcoal leading-tight mb-6">
            Built Around Your<span className="text-honey-yellow"> Business, Not Ours</span>
          </h2>
          <p className="text-lg text-deep-charcoal/60 max-w-2xl mx-auto leading-relaxed">
            Honest development approaches, clear communication, and solutions
            that actually fit what you need.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reasons.map((reason) => (
            <motion.div
              whileHover={{ y: -6 }}
              key={reason.title}
              className="p-8 bg-white rounded-xl border border-white/50"
            >
              <div className="w-10 h-10 rounded-lg bg-honey-yellow/10 flex items-center justify-center text-honey-yellow mb-5">
                <reason.icon size={22} />
              </div>
              <h3 className="font-heading text-lg font-bold text-deep-charcoal mb-3">
                {reason.title}
              </h3>
              <p className="text-sm text-deep-charcoal/60 leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}