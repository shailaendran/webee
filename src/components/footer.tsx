"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Mail, Smartphone, Globe, Clock } from "lucide-react";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897";
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "msshailaendran@gmail.com";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi WEBEE, I'd like to discuss a digital project. Please share more about your services.",
);

const footerLinks = {
  services: [
    { label: "WordPress Development", href: "/services/wordpress" },
    { label: "Vibe Coding / AI Development", href: "/services/vibe-coding" },
    { label: "Custom Development", href: "/services/custom-development" },
  ],
  company: [
    { label: "Showcase", href: "/showcase" },
    { label: "How We Work", href: "/how-we-work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
};

export function Footer() {
  const [year, setYear] = useState(2027);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-deep-charcoal text-warm-white">
      <div className="px-6 lg:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link
              href="/"
              className="mb-6 inline-flex items-center font-heading font-bold text-2xl tracking-tight text-white"
            >
              <Image src="/logo.png" alt="" width={48} height={48} className="mr-2 h-12 w-12" />WeBee
            </Link>
            <p className="text-warm-white/60 text-sm leading-relaxed max-w-xs">
              Your Ideas. Our Digital Hive. Premium digital development for
              forward-thinking businesses.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-heading font-semibold text-sm uppercase tracking-wider mb-6">
              Services
            </h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-warm-white/60 text-sm hover:text-honey-yellow transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-heading font-semibold text-sm uppercase tracking-wider mb-6">
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-warm-white/60 text-sm hover:text-honey-yellow transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-heading font-semibold text-sm uppercase tracking-wider mb-6">
              Contact Directly
            </h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-warm-white/60 text-sm">
                <Smartphone size={18} />
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-honey-yellow transition-colors"
                >
                  WhatsApp: {WHATSAPP_NUMBER}
                </a>
              </li>
              <li className="flex items-center gap-3 text-warm-white/60 text-sm">
                <Mail size={18} />
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=Inquiry from WEBEE website`}
                  className="hover:text-honey-yellow transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-warm-white/40 text-xs">
            WEBEE. Demo concepts shown are WEBEE creations, not completed client projects.
          </p>
          <div className="flex items-center gap-6 text-warm-white/40 text-xs">
            <span>© {year} WEBEE. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}