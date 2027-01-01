"use client";

import { motion } from "framer-motion";

interface FeatureItem {
  title: string;
  description: string;
}

interface FeaturesGridProps {
  features: FeatureItem[];
  cols?: 1 | 2 | 3;
}

const featureArtwork = [
  {
    keywords: /ecommerce|online store|payment|products/i,
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
  },
  {
    keywords: /ai|prototype|mvp|startup|dashboard|analytics|data/i,
    src: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=800&q=80",
  },
  {
    keywords: /backend|database|authentication|security|api|architecture|engineering/i,
    src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
  },
  {
    keywords: /portfolio|design|website|landing|responsive|interactive/i,
    src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
  },
  {
    keywords: /education|course|student/i,
    src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
  },
  {
    keywords: /seo|search|marketing|integration|plugin/i,
    src: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=800&q=80",
  },
];

const defaultFeatureImage =
  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80";

function getFeatureImage(title: string) {
  return featureArtwork.find(({ keywords }) => keywords.test(title))?.src ?? defaultFeatureImage;
}

export function FeaturesGrid({ features, cols = 3 }: FeaturesGridProps) {
  const colClasses = { 1: "grid-cols-1", 2: "md:grid-cols-2", 3: "md:grid-cols-3" };

  return (
    <div className={`grid gap-6 ${colClasses[cols]}`}>
      {features.map((feature) => (
        <motion.div
          whileHover={{ y: -4 }}
          key={feature.title}
          className="overflow-hidden rounded-xl border border-warm-white-muted bg-white"
        >
          <div className="h-36 overflow-hidden bg-warm-white-muted">
            <img
              src={getFeatureImage(feature.title)}
              alt=""
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="p-6">
            <h4 className="font-heading font-bold text-deep-charcoal mb-2">
              {feature.title}
            </h4>
            <p className="text-sm text-deep-charcoal/60 leading-relaxed">
              {feature.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}