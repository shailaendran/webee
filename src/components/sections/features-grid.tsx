"use client";

import { motion } from "framer-motion";
import {
  AppWindow,
  Atom,
  Bot,
  BrainCircuit,
  Briefcase,
  Building2,
  ChartColumn,
  ClipboardCheck,
  Database,
  FilePen,
  Gauge,
  Images,
  KeyRound,
  Landmark,
  LayoutDashboard,
  LifeBuoy,
  MonitorSmartphone,
  MousePointerClick,
  Network,
  PanelTop,
  PenTool,
  Plug,
  Puzzle,
  Rocket,
  Search,
  Server,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Sprout,
  SquarePen,
  TextSearch,
  Timer,
  TrendingUp,
  Wallet,
  Webhook,
  Workflow,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

interface FeatureItem {
  title: string;
  description: string;
}

interface FeaturesGridProps {
  features: FeatureItem[];
  cols?: 1 | 2 | 3;
}

const featureIcons: Record<string, LucideIcon> = {
  "Custom Websites & Web Applications": AppWindow,
  "React & Next.js Applications": Atom,
  "Backend Development": Server,
  "Database Integration": Database,
  "Authentication Systems": ShieldCheck,
  "Admin Dashboards": LayoutDashboard,
  "API Development": Webhook,
  "Custom Business Software": Briefcase,
  "Scalable Architecture": Network,
  "You Own the Code": KeyRound,
  "Built Around Your Workflow": Workflow,
  "Scales With Demand": TrendingUp,
  "No Template Boundaries": PenTool,
  "Purposeful Performance": Gauge,
  "Engineering Oversight": ClipboardCheck,
  "AI-Assisted Website Development": Bot,
  "Rapid Prototyping": Zap,
  "Startup MVPs": Rocket,
  "AI-Powered Applications": BrainCircuit,
  "Custom Dashboards": ChartColumn,
  "Modern Interactive Websites": MousePointerClick,
  "API Integrations": Plug,
  "Faster Development Workflows": Timer,
  "Business Websites": Building2,
  "Landing Pages": PanelTop,
  "Ecommerce Websites": ShoppingCart,
  "Portfolio Websites": Images,
  "Corporate Websites": Landmark,
  "CMS & Content Management": FilePen,
  "Responsive Design": MonitorSmartphone,
  "Website Maintenance": Wrench,
  "SEO-Friendly Structure": Search,
  "Simple Content Management": SquarePen,
  "Flexible Integrations": Puzzle,
  "Search-Friendly Structure": TextSearch,
  "Room to Grow": Sprout,
  "Cost-Conscious Ownership": Wallet,
  "Ongoing Support": LifeBuoy,
};

export function FeaturesGrid({ features, cols = 3 }: FeaturesGridProps) {
  const colClasses = { 1: "grid-cols-1", 2: "md:grid-cols-2", 3: "md:grid-cols-3" };

  return (
    <div className={`grid gap-6 ${colClasses[cols]}`}>
      {features.map((feature) => {
        const Icon = featureIcons[feature.title] ?? Sparkles;
        return (
        <motion.div
          whileHover={{ y: -4 }}
          key={feature.title}
          className="overflow-hidden rounded-xl border border-warm-white-muted bg-white"
        >
          <div className="flex h-36 items-center justify-center bg-deep-charcoal">
            <Icon className="h-14 w-14 text-honey-yellow" strokeWidth={1.5} aria-hidden="true" />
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
        );
      })}
    </div>
  );
}