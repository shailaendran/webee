
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { ServiceHeader } from "@/components/sections/service-header";
import { ServiceSection } from "@/components/sections/service-section";
import { FeaturesGrid } from "@/components/sections/features-grid";
import { RelatedDemos } from "@/components/sections/related-demos";
import Link from "next/link";
import { motion } from "framer-motion";
import { Brain, AlertTriangle, Check } from "lucide-react";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897";
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "msshailaendran@gmail.com";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi WEBEE, I'm interested in AI-assisted development / vibe coding services. Can we discuss a project?",
);

export const metadata = {
  title: "Vibe Coding / AI-Assisted Development",
  description: "WEBEE AI-assisted development services: rapid prototyping, startup MVPs, AI-powered applications with honest, production-aware delivery.",
};

const capabilities = [
  {
    title: "AI-Assisted Website Development",
    description: "Leveraging AI tools to accelerate development while maintaining human oversight and code quality.",
  },
  {
    title: "Rapid Prototyping",
    description: "Quickly turn ideas into working prototypes to validate concepts before full development.",
  },
  {
    title: "Startup MVPs",
    description: "Minimum viable products built fast to test market fit and attract early users or investors.",
  },
  {
    title: "AI-Powered Applications",
    description: "Applications that integrate AI capabilities for smart features and automation.",
  },
  {
    title: "Custom Dashboards",
    description: "Data dashboards and admin interfaces built with modern, interactive interfaces.",
  },
  {
    title: "Modern Interactive Websites",
    description: "Engaging web experiences with smooth animations and dynamic interactions.",
  },
  {
    title: "API Integrations",
    description: "Connecting your application with third-party services and data sources.",
  },
  {
    title: "Faster Development Workflows",
    description: "AI-augmented processes that reduce development time without cutting corners.",
  },
];

const benefits = [
  "Faster time to market for prototypes and MVPs",
  "Lower initial development costs for early-stage projects",
  "Quick iteration and idea validation",
  "Access to modern AI-powered features",
  "Human-led development with AI assistance",
];

const limitations = [
  "AI-generated code is not automatically production-ready — it requires thorough review and testing",
  "AI may introduce security vulnerabilities or inefficient patterns without expert oversight",
  "Complex business logic still requires experienced developer judgment",
  "Long-term maintainability depends on clean, human-written architecture",
  "Not suitable for mission-critical systems without rigorous validation",
];

const idealCustomers = [
  "Startup founders needing an MVP quickly",
  "Entrepreneurs validating a product idea",
  "Businesses wanting AI-powered features in their application",
  "Teams that need rapid prototyping before committing to full development",
];

const projectTypes = [
  "AI-powered web applications",
  "Startup MVP websites",
  "Rapid prototype applications",
  "Custom dashboards with data visualization",
  "API-integrated microsites",
  "Interactive landing pages with dynamic content",
];

export default function VibeCodingPage() {
  return (
    <div className="flex flex-col min-h-svh">
      <Nav />
      <main className="flex-1">
        <ServiceHeader
          title="Vibe Coding / AI-Assisted Development"
          subtitle="
            AI-accelerated development with human expertise. We use AI tools to
            build faster — prototypes, MVPs, and AI-powered applications — but
            we never ship unreviewed AI code. Every project is led by experienced
            developers who ensure quality, security, and maintainability.
          "
          tagline="AI-Powered, Human-Led"
          backHref="/services"
        />

        <ServiceSection bg="warm-white">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
              Vibe Coding / AI-Assisted Development
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-deep-charcoal leading-tight mb-6">
              AI-Accelerated,<span className="text-honey-yellow"> Human-Verified</span>
            </h2>
            <p className="text-lg text-deep-charcoal/60 leading-relaxed">
              We use AI-assisted development to build faster — prototypes, MVPs,
              and AI-powered applications — but we never ship unreviewed AI
              code. Every project is led by experienced developers who ensure
              quality, security, and maintainability.
            </p>
          </div>

          <FeaturesGrid features={capabilities} cols={3} />
        </ServiceSection>

        <ServiceSection bg="white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
                Benefits
              </span>
              <h3 className="font-heading text-3xl font-bold text-deep-charcoal mb-6">
                Why AI-Assisted Development?
              </h3>
              <ul className="space-y-4">
                {benefits.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-deep-charcoal/70 text-sm leading-relaxed">
                    <Check size={18} className="text-honey-yellow flex-shrink-0 mt-[3px]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-l-2 border-honey-yellow pl-6">
              <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
                Honest Limitations
              </span>
              <h3 className="font-heading text-3xl font-bold text-deep-charcoal mb-6">
                What AI Can't Do Alone
              </h3>
              <ul className="space-y-4 text-deep-charcoal/70 text-sm leading-relaxed">
                {limitations.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <AlertTriangle size={18} className="text-honey-yellow flex-shrink-0 mt-[3px]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ServiceSection>

        <ServiceSection bg="warm-white">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
              Who Is This For?
            </span>
            <h3 className="font-heading text-3xl font-bold text-deep-charcoal mb-6">
              Ideal Customers & Project Types
            </h3>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h4 className="font-heading text-lg font-bold text-deep-charcoal mb-4">
                Ideal Customers
              </h4>
              <ul className="space-y-4 text-sm text-deep-charcoal/60">
                {idealCustomers.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-honey-yellow rounded-full flex-shrink-0 mt-[3px]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-heading text-lg font-bold text-deep-charcoal mb-4">
                Example Project Types
              </h4>
              <ul className="space-y-4 text-sm text-deep-charcoal/60">
                {projectTypes.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-honey-yellow rounded-full flex-shrink-0 mt-[3px]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ServiceSection>

        <ServiceSection bg="warm-white">
          <RelatedDemos
            method="AI-assisted development"
            demos={[
              { title: "Gym & Fitness", href: "/showcase/demo/gym-fitness" },
              { title: "SaaS", href: "/showcase/demo/saas" },
            ]}
          />
        </ServiceSection>

        <ServiceSection bg="deep-charcoal">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Build Your<span className="text-honey-yellow"> AI-Powered Project?</span>
            </h2>
            <p className="text-warm-white/60 text-lg mb-8 leading-relaxed">
              Let's discuss your AI-assisted development project. Honest advice,
              real developers, direct conversation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2"
              >
                <button className="flex items-center gap-2 bg-honey-yellow text-deep-charcoal hover:bg-honey-yellow-hover hover:-translate-y-0.5 active:scale-95 rounded-full px-8 py-4 font-body font-bold transition-all duration-300">
                  <span>WhatsApp Us</span>
                </button>
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=AI-Assisted Development Inquiry`}
                className="inline-flex items-center gap-2"
              >
                <button className="flex items-center gap-2 border border-warm-white/30 text-warm-white hover:bg-warm-white/10 hover:-translate-y-0.5 active:scale-95 rounded-full px-8 py-4 font-body font-bold transition-all duration-300">
                  <span>Email Us</span>
                </button>
              </a>
            </div>
          </div>
        </ServiceSection>
      </main>
      <Footer />
    </div>
  );
}