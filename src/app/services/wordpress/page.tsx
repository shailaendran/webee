
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { ServiceHeader } from "@/components/sections/service-header";
import { ServiceSection } from "@/components/sections/service-section";
import { FeaturesGrid } from "@/components/sections/features-grid";
import { RelatedDemos } from "@/components/sections/related-demos";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Smartphone, Mail } from "lucide-react";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897";
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "msshailaendran@gmail.com";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi WEBEE, I'm interested in WordPress development services. Can we discuss a project?",
);

export const metadata = {
  title: "WordPress Development",
  description: "WEBEE WordPress development services: business websites, landing pages, ecommerce, portfolio, corporate sites with responsive design and SEO-friendly structure.",
};

const features = [
  {
    title: "Business Websites",
    description: "Professional WordPress websites tailored to your brand and business goals.",
  },
  {
    title: "Landing Pages",
    description: "High-converting landing pages designed for campaigns and lead generation.",
  },
  {
    title: "Ecommerce Websites",
    description: "WooCommerce-powered online stores with product management and secure payments.",
  },
  {
    title: "Portfolio Websites",
    description: "Showcase your work with elegant, image-focused portfolio designs.",
  },
  {
    title: "Corporate Websites",
    description: "Enterprise-grade WordPress sites with advanced functionality and scalability.",
  },
  {
    title: "CMS & Content Management",
    description: "Easy-to-use WordPress admin so you can update content without technical knowledge.",
  },
  {
    title: "Responsive Design",
    description: "Websites that look and work perfectly on desktop, tablet, and mobile.",
  },
  {
    title: "Website Maintenance",
    description: "Ongoing updates, security, and maintenance to keep your site running smoothly.",
  },
  {
    title: "SEO-Friendly Structure",
    description: "Clean code and semantic markup built for search engine visibility.",
  },
];

const whoShouldChoose = [
  "Small to medium businesses needing a professional online presence",
  "Companies that want to manage their own content",
  "Organizations needing a blog or news section",
  "Businesses launching a new product or service",
];

const projectTypes = [
  "Company brochure websites",
  "Service business websites",
  "Online stores with WooCommerce",
  "Portfolio and gallery sites",
  "Corporate and agency websites",
  "Membership and resource sites",
];

const advantages = [
  {
    title: "Simple Content Management",
    description: "Update pages, posts, images, and products from the familiar WordPress dashboard.",
  },
  {
    title: "Flexible Integrations",
    description: "Choose from a broad plugin ecosystem for bookings, payments, marketing, and more.",
  },
  {
    title: "Search-Friendly Structure",
    description: "Use semantic pages, metadata, and performance practices that support discoverability.",
  },
  {
    title: "Room to Grow",
    description: "Add new pages and capabilities as your services and audience expand.",
  },
  {
    title: "Cost-Conscious Ownership",
    description: "Manage everyday content changes without needing a developer for each update.",
  },
  {
    title: "Ongoing Support",
    description: "Keep the site maintained with updates, security checks, and practical guidance.",
  },
];

export default function WordPressPage() {
  return (
    <div className="flex flex-col min-h-svh">
      <Nav />
      <main className="flex-1">
        <ServiceHeader
          title="WordPress Development"
          subtitle="
            Professional WordPress websites built for real businesses. From simple
            brochure sites to full ecommerce stores, we create WordPress websites
            that are easy to manage, beautiful to look at, and built to perform.
          "
          tagline="Content Management Made Simple"
          backHref="/services"
        />

        <ServiceSection bg="warm-white">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
              WordPress Development
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-deep-charcoal leading-tight mb-6">
              Websites You Can<span className="text-honey-yellow"> Manage Yourself</span>
            </h2>
            <p className="text-lg text-deep-charcoal/60 leading-relaxed">
              WordPress powers over 40% of the web for good reason — it's flexible,
              scalable, and puts you in control of your content. We build WordPress
              websites that are fast, secure, and easy to maintain.
            </p>
          </div>

          <FeaturesGrid features={features} cols={3} />
        </ServiceSection>

        <ServiceSection bg="white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
                Who Should Choose WordPress
              </span>
              <h3 className="font-heading text-3xl font-bold text-deep-charcoal mb-6">
                Is WordPress Right for You?
              </h3>
              <ul className="space-y-4">
                {whoShouldChoose.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-deep-charcoal/70 text-sm leading-relaxed">
                    <Check size={18} className="text-honey-yellow flex-shrink-0 mt-[3px]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
                Example Project Types
              </span>
              <h3 className="font-heading text-3xl font-bold text-deep-charcoal mb-6">
                What We Can Build
              </h3>
              <ul className="space-y-4">
                {projectTypes.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-deep-charcoal/70 text-sm leading-relaxed">
                    <Check size={18} className="text-honey-yellow flex-shrink-0 mt-[3px]" />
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
              Why WEBEE for WordPress
            </span>
            <h3 className="font-heading text-3xl font-bold text-deep-charcoal mb-6">
              Advantages of Working With Us
            </h3>
          </div>
          <FeaturesGrid features={advantages} cols={3} />
          <RelatedDemos
            method="WordPress"
            demos={[
              { title: "Restaurant", href: "/showcase/demo/restaurant" },
              { title: "Real Estate", href: "/showcase/demo/real-estate" },
              { title: "Corporate", href: "/showcase/demo/corporate" },
              { title: "Education", href: "/showcase/demo/education" },
            ]}
          />
        </ServiceSection>

        <ServiceSection bg="deep-charcoal">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Build Your<span className="text-honey-yellow"> WordPress Site?</span>
            </h2>
            <p className="text-warm-white/60 text-lg mb-8 leading-relaxed">
              Let's discuss your WordPress project. No forms, no databases — just
              a direct conversation.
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
                href={`mailto:${CONTACT_EMAIL}?subject=WordPress Development Inquiry`}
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