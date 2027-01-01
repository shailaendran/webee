
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { motion } from "framer-motion";
import { Search, Layout, Palette, Code, CheckCircle, Rocket } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "How We Work",
  description: "WEBEE's six-step development process: Discover, Plan, Design, Develop, Test, Launch.",
};

const steps = [
  { step: "01", title: "Discover", icon: Search, description: "Understand your business, goals, and requirements." },
  { step: "02", title: "Plan", icon: Layout, description: "Select the right development approach for your needs." },
  { step: "03", title: "Design", icon: Palette, description: "Build the visual direction and user experience." },
  { step: "04", title: "Develop", icon: Code, description: "Create the actual website or application." },
  { step: "05", title: "Test", icon: CheckCircle, description: "Check responsiveness, functionality, and performance." },
  { step: "06", title: "Launch", icon: Rocket, description: "Deploy and provide agreed support." },
];

export default function HowWeWork() {
  return (
    <div className="flex flex-col min-h-svh">
      <Nav />
      <main className="flex-1">
        <section className="px-6 lg:px-12 pt-20 pb-24 lg:pt-24 lg:pb-32 bg-deep-charcoal">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
                How We Work
              </span>
              <h1 className="font-heading text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
                From Discovery to<span className="text-honey-yellow"> Launch</span>
              </h1>
              <p className="text-lg text-warm-white/60 max-w-2xl mx-auto leading-relaxed">
                A clear, transparent six-step process that keeps you informed
                at every stage.
              </p>
            </div>

            <div className="relative">
              <div className="absolute inset-0 -z-10">
                <div className="absolute top-1/2 left-0 right-0 h-1 bg-white/10" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {steps.map((step) => (
                  <div
                    key={step.step}
                    className="relative text-center"
                    className="relative text-center"
                  >
                    <div className="w-12 h-12 rounded-full bg-honey-yellow text-deep-charcoal flex items-center justify-center mx-auto mb-6 font-heading font-bold text-lg z-10 relative">
                      {step.step}
                    </div>
                    <h3 className="font-heading text-xl font-bold text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-sm text-warm-white/60 leading-relaxed max-w-xs mx-auto">
                      {step.description}
                    </p>
                    <step.icon size={20} className="mx-auto mt-4 text-honey-yellow/50" />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-16 flex justify-center">
              <Link href="/contact">
                <div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <span className="inline-flex items-center gap-2 text-honey-yellow font-body text-sm font-semibold underline decoration-honey-yellow/30 decoration-2 underline-offset-4">
                    Start Your Project <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}