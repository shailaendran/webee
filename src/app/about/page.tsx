
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { motion } from "framer-motion";
import { Code, Brain, Layers } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "About WEBEE",
  description: "WEBEE is a digital agency helping businesses turn ideas into useful digital experiences through WordPress, AI-assisted, and custom development.",
};

const approaches = [
  {
    title: "WordPress",
    icon: Code,
    description:
      "Content-managed websites for businesses that want control. Business sites, landing pages, ecommerce stores, portfolios, and corporate sites built on WordPress.",
  },
  {
    title: "AI-Assisted Development",
    icon: Brain,
    description:
      "Rapid prototyping and MVP development using AI-augmented workflows. Human-led development with AI assistance for speed and efficiency.",
  },
  {
    title: "Custom Development",
    icon: Layers,
    description:
      "Custom web applications built with React, Next.js, and proper engineering. Backend systems, databases, authentication, and scalable architecture.",
  },
];

export default function About() {
  return (
    <div className="flex flex-col min-h-svh">
      <Nav />
      <main className="flex-1">
        <section className="px-6 lg:px-12 pt-20 pb-24 lg:pt-24 lg:pb-32 bg-warm-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
                About WEBEE
              </span>
              <h1 className="font-heading text-5xl md:text-6xl font-bold text-deep-charcoal leading-tight mb-6">
                Your Ideas.<span className="text-honey-yellow"> Our Digital Hive.</span>
              </h1>
              <p className="text-lg text-deep-charcoal/60 max-w-2xl mx-auto leading-relaxed">
                WEBEE is a digital agency that helps businesses turn their
                ideas into useful digital experiences. We don't believe in
                one-size-fits-all solutions — we match the right development
                approach to your actual business requirements.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {approaches.map((approach) => (
                <div
                  key={approach.title}
                  className="p-8 bg-white rounded-xl border border-warm-white-muted"
                  className="p-8 bg-white rounded-xl border border-warm-white-muted"
                >
                  <div className="w-12 h-12 rounded-lg bg-honey-yellow/10 flex items-center justify-center text-honey-yellow mb-5">
                    <approach.icon size={24} />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-deep-charcoal mb-3">
                    {approach.title}
                  </h3>
                  <p className="text-sm text-deep-charcoal/60 leading-relaxed">
                    {approach.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-deep-charcoal mb-6">
                Ready to Build<span className="text-honey-yellow"> Something Great?</span>
              </h2>
              <p className="text-lg text-deep-charcoal/60 mb-8 max-w-xl mx-auto leading-relaxed">
                Reach out directly through WhatsApp or email. No forms, no
                databases — just a real conversation about your project.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a
                  href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897"}?text=${encodeURIComponent("Hi WEBEE, I'd like to discuss a digital project after reading your About page.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  <button className="flex items-center gap-2 bg-honey-yellow text-deep-charcoal hover:bg-honey-yellow-hover hover:-translate-y-0.5 active:scale-95 rounded-full px-8 py-4 font-bold transition-all duration-300">
                    WhatsApp Us
                  </button>
                </a>
                <a
                  href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@webee.example"}?subject=Inquiry from WEBEE About page`}
                  className="inline-flex items-center gap-2"
                >
                  <button className="flex items-center gap-2 border border-deep-charcoal text-deep-charcoal hover:bg-deep-charcoal hover:text-white hover:-translate-y-0.5 active:scale-95 rounded-full px-8 py-4 font-bold transition-all duration-300">
                    Email Us
                  </button>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}