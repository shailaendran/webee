"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Code, Brain, Layers } from "lucide-react";
import { ServiceHeader } from "@/components/sections/service-header";
import { ServiceSection } from "@/components/sections/service-section";

const serviceCards = [
  {
    title: "WordPress Development",
    icon: Code,
    description:
      "Business websites, landing pages, ecommerce stores, portfolio sites, and corporate websites built on WordPress with responsive design and SEO-friendly structure.",
    tagline: "Content management made simple",
    href: "/services/wordpress",
  },
  {
    title: "Vibe Coding / AI-Assisted Development",
    icon: Brain,
    description:
      "Rapid prototyping, startup MVPs, AI-powered applications, and modern interactive websites built with AI-assisted development workflows.",
    tagline: "AI-powered, human-led",
    href: "/services/vibe-coding",
  },
  {
    title: "Custom Development / Proper Coding",
    icon: Layers,
    description:
      "Custom websites and web applications with React and Next.js, backend development, database integration, authentication systems, and scalable architecture.",
    tagline: "Built to scale, coded properly",
    href: "/services/custom-development",
  },
];

export function ServicesClient() {
  return (
    <>
      <ServiceHeader
        title="Our Development Services"
        subtitle="
            Three distinct approaches to digital development. Whether you need a
            content-managed WordPress site, an AI-assisted MVP, or a fully
            custom web application, we match the method to your business
            requirements — not the other way around.
          "
        tagline="Choose Your Approach"
        backHref={null}
      />

      <ServiceSection bg="warm-white">
        <div className="text-center mb-16">
          <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
            Our Services
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-deep-charcoal leading-tight mb-6">
            Three Ways to Build<span className="text-honey-yellow"> Your Digital Presence</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {serviceCards.map((service) => (
            <motion.div
              whileHover={{ y: -6 }}
              key={service.title}
              className="group p-8 bg-white rounded-xl border border-warm-white-muted hover:border-honey-yellow/30 transition-all duration-300"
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
      </ServiceSection>

      <ServiceSection bg="white">
        <div className="text-center mb-16">
          <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
            How to Choose
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-deep-charcoal leading-tight mb-6">
            Match the Method to Your<span className="text-honey-yellow"> Business</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="p-8 rounded-xl border border-warm-white-muted bg-white">
            <h3 className="font-heading text-lg font-bold text-deep-charcoal mb-3">
              Choose WordPress if…
            </h3>
            <ul className="space-y-3 text-sm text-deep-charcoal/60">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-honey-yellow rounded-full" />
                You need a content-managed website
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-honey-yellow rounded-full" />
                You want to update content yourself
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-honey-yellow rounded-full" />
                You need a business site, landing page, or ecommerce store
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-honey-yellow rounded-full" />
                SEO-friendly structure matters
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-xl border border-warm-white-muted bg-white">
            <h3 className="font-heading text-lg font-bold text-deep-charcoal mb-3">
              Choose AI-Assisted if…
            </h3>
            <ul className="space-y-3 text-sm text-deep-charcoal/60">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-honey-yellow rounded-full" />
                You need a prototype or MVP quickly
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-honey-yellow rounded-full" />
                You're building an AI-powered application
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-honey-yellow rounded-full" />
                Speed of development is a priority
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-honey-yellow rounded-full" />
                You understand AI code needs human review
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-xl border border-warm-white-muted bg-white">
            <h3 className="font-heading text-lg font-bold text-deep-charcoal mb-3">
              Choose Custom if…
            </h3>
            <ul className="space-y-3 text-sm text-deep-charcoal/60">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-honey-yellow rounded-full" />
                You need a custom web application
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-honey-yellow rounded-full" />
                Scalability and architecture matter
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-honey-yellow rounded-full" />
                You need custom backend, database, or API
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-honey-yellow rounded-full" />
                You want full code ownership
              </li>
            </ul>
          </div>
        </div>
      </ServiceSection>
    </>
  );
}