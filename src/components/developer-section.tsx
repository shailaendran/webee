"use client";

import { motion } from "framer-motion";
import { developers } from "@/lib/developers";
import { DeveloperProfile } from "./developer-profile";
import { cn } from "@/lib/utils";

interface DeveloperSectionProps {
  className?: string;
}

export function DeveloperSection({ className }: DeveloperSectionProps) {
  return (
    <section
      className={cn(
        "px-6 lg:px-12 pt-24 pb-12 lg:pt-32 lg:pb-24 bg-warm-white",
        className
      )}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
            Meet the Minds Behind WEBEE
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-deep-charcoal leading-tight mb-6">
            Two developers. Different strengths. One shared vision — building better digital experiences.
          </h2>
          <p className="text-deep-charcoal/60 text-lg max-w-2xl mx-auto leading-relaxed">
            A focused team combining design, frontend, backend, and application development.
          </p>
        </div>

        {/* Developer Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">
          {developers.map((developer) => (
            <DeveloperProfile developer={developer} key={developer.id} />
          ))}
        </div>
      </div>
    </section>
  );
}