
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { ServiceHeader } from "@/components/sections/service-header";
import { ServiceSection } from "@/components/sections/service-section";
import { FeaturesGrid } from "@/components/sections/features-grid";
import { RelatedDemos } from "@/components/sections/related-demos";
import Link from "next/link";
import { motion } from "framer-motion";
import { Layers, Check, Smartphone, Mail } from "lucide-react";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897";
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "msshailaendran@gmail.com";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi WEBEE, I'm interested in custom development services. Can we discuss a project?",
);

export const metadata = {
  title: "Custom Development",
  description: "WEBEE custom development: React and Next.js applications, backend development, database integration, admin dashboards, and scalable custom business software.",
};

const capabilities = [
  {
    title: "Custom Websites & Web Applications",
    description: "Tailored web applications built specifically for your business processes and requirements.",
  },
  {
    title: "React & Next.js Applications",
    description: "Modern, fast, and scalable frontend applications using React and Next.js frameworks.",
  },
  {
    title: "Backend Development",
    description: "Server-side logic, APIs, and server infrastructure to power your application.",
  },
  {
    title: "Database Integration",
    description: "Proper database design and integration for data-driven applications.",
  },
  {
    title: "Authentication Systems",
    description: "Secure user authentication, authorization, and access control.",
  },
  {
    title: "Admin Dashboards",
    description: "Custom admin interfaces for managing your application data and users.",
  },
  {
    title: "API Development",
    description: "REST and GraphQL APIs for integrating with other systems and services.",
  },
  {
    title: "Custom Business Software",
    description: "Bespoke software solutions for your unique business workflows.",
  },
  {
    title: "Scalable Architecture",
    description: "Systems designed to grow with your business and handle increased load.",
  },
];

const whenCustomIsBetter = [
  "You need features that off-the-shelf platforms can't provide",
  "You have complex business logic or unique workflows",
  "Scalability and performance are critical requirements",
  "You need full ownership of your code and data",
  "You're building a proprietary product or platform",
  "You need deep integrations with existing systems",
];

const developmentProcess = [
  { step: "01", title: "Requirements", description: "Deep dive into your business needs and technical requirements." },
  { step: "02", title: "Architecture", description: "Design system architecture, database schema, and API structure." },
  { step: "03", title: "Development", description: "Build frontend, backend, and database with clean, documented code." },
  { step: "04", title: "Testing", description: "Rigorous testing for functionality, performance, and security." },
  { step: "05", title: "Deployment", description: "Deploy to production with monitoring and error tracking." },
  { step: "06", title: "Support", description: "Ongoing maintenance and support as your application evolves." },
];

const advantages = [
  {
    title: "You Own the Code",
    description: "Keep control of your source code, product direction, and intellectual property.",
  },
  {
    title: "Built Around Your Workflow",
    description: "Shape features and business logic around how your team actually works.",
  },
  {
    title: "Scales With Demand",
    description: "Choose an architecture that can grow alongside users, data, and new capabilities.",
  },
  {
    title: "No Template Boundaries",
    description: "Create the integrations and experiences that off-the-shelf platforms cannot provide.",
  },
  {
    title: "Purposeful Performance",
    description: "Optimize the application for its real users, workflows, and technical requirements.",
  },
  {
    title: "Engineering Oversight",
    description: "Build with code review, testing, and security considerations from the start.",
  },
];

export default function CustomDevelopmentPage() {
  return (
    <div className="flex flex-col min-h-svh">
      <Nav />
      <main className="flex-1">
        <ServiceHeader
          title="Custom Development / Proper Coding"
          subtitle="
            Bespoke web applications built with proper engineering. From React
            and Next.js frontends to backend systems, databases, and custom
            APIs — we create software tailored to your exact requirements.
          "
          tagline="Built to Scale, Coded Properly"
          backHref="/services"
        />

        <ServiceSection bg="warm-white">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
              Custom Development
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-deep-charcoal leading-tight mb-6">
              Software Built for<span className="text-honey-yellow"> Your Business</span>
            </h2>
            <p className="text-lg text-deep-charcoal/60 leading-relaxed">
              When your needs go beyond templates and content management, custom
              development gives you full control. We build React and Next.js
              applications, backend systems, databases, and APIs — engineered
              for your specific requirements.
            </p>
          </div>

          <FeaturesGrid features={capabilities} cols={3} />
        </ServiceSection>

        <ServiceSection bg="white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
                When Custom Coding Is the Better Choice
              </span>
              <h3 className="font-heading text-3xl font-bold text-deep-charcoal mb-6">
                Is Custom Development Right for You?
              </h3>
              <ul className="space-y-4">
                {whenCustomIsBetter.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-deep-charcoal/70 text-sm leading-relaxed">
                    <Check size={18} className="text-honey-yellow flex-shrink-0 mt-[3px]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
                Our Development Process
              </span>
              <h3 className="font-heading text-3xl font-bold text-deep-charcoal mb-6">
                How We Build Custom Software
              </h3>
              <div className="space-y-6">
                {developmentProcess.map((step) => (
                  <div key={step.step} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-honey-yellow text-deep-charcoal flex items-center justify-center font-bold text-sm flex-shrink-0">
                      {step.step}
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-deep-charcoal mb-1">
                        {step.title}
                      </h4>
                      <p className="text-sm text-deep-charcoal/60">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ServiceSection>

        <ServiceSection bg="warm-white">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
              Why Choose Custom Development?
            </span>
            <h3 className="font-heading text-3xl font-bold text-deep-charcoal mb-6">
              Advantages of Custom Development
            </h3>
          </div>
          <FeaturesGrid features={advantages} cols={3} />
          <RelatedDemos
            method="Custom development"
            demos={[
              { title: "Ecommerce", href: "/showcase/demo/ecommerce" },
              { title: "Portfolio", href: "/showcase/demo/portfolio" },
            ]}
          />
        </ServiceSection>

        <ServiceSection bg="deep-charcoal">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Build Your<span className="text-honey-yellow"> Custom Application?</span>
            </h2>
            <p className="text-warm-white/60 text-lg mb-8 leading-relaxed">
              Let's discuss your custom development project. No forms, no
              databases — just a direct conversation about your requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2"
              >
                <button className="flex items-center gap-2 bg-honey-yellow text-deep-charcoal hover:bg-honey-yellow-hover hover:-translate-y-0.5 active:scale-95 rounded-full px-8 py-4 font-body font-bold transition-all duration-300">
                  <Smartphone size={20} />
                  <span>WhatsApp Us</span>
                </button>
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Custom Development Inquiry`}
                className="inline-flex items-center gap-2"
              >
                <button className="flex items-center gap-2 border border-warm-white/30 text-warm-white hover:bg-warm-white/10 hover:-translate-y-0.5 active:scale-95 rounded-full px-8 py-4 font-body font-bold transition-all duration-300">
                  <Mail size={20} />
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