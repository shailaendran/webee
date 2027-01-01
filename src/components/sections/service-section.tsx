"use client";

"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ServiceSectionProps {
  children: React.ReactNode;
  className?: string;
  bg?: "white" | "warm-white" | "deep-charcoal";
}

export function ServiceSection({
  children,
  className,
  bg = "white",
}: ServiceSectionProps) {
  const bgClasses = {
    white: "bg-white",
    "warm-white": "bg-warm-white",
    "deep-charcoal": "bg-deep-charcoal",
  };

  return (
    <section className={cn(bgClasses[bg], className)}>
      <div className="px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-6xl mx-auto">{children}</div>
      </div>
    </section>
  );
}