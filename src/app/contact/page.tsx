
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { motion } from "framer-motion";
import { Smartphone, Mail } from "lucide-react";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897";
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@webee.example";

const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi WEBEE, I'm interested in your digital development services. Can we discuss my project?",
);

export const metadata = {
  title: "Contact WEBEE",
  description: "Contact WEBEE directly through WhatsApp or email. No forms, no databases.",
};

export default function Contact() {
  return (
    <div className="flex flex-col min-h-svh">
      <Nav />
      <main className="flex-1">
        <section className="px-6 lg:px-12 pt-20 pb-24 lg:pt-24 lg:pb-32 bg-deep-charcoal">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
                Contact Us
              </span>
              <h1 className="font-heading text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
                Let's Talk<span className="text-honey-yellow"> About Your Project</span>
              </h1>
              <p className="text-lg text-warm-white/60 max-w-2xl mx-auto leading-relaxed">
                No contact forms. No customer registration. No enquiry database.
                Just a direct conversation through WhatsApp or email.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div
                className="p-8 bg-white rounded-xl border border-warm-white-muted"
                className="p-8 bg-white/5 rounded-2xl border border-white/10"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-honey-yellow/20 flex items-center justify-center text-honey-yellow">
                    <Smartphone size={24} />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-white mb-1">
                      WhatsApp
                    </h3>
                    <p className="text-sm text-warm-white/60">
                      Message us directly
                    </p>
                  </div>
                </div>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 w-full py-4 rounded-xl bg-honey-yellow text-deep-charcoal font-heading font-bold text-center hover:bg-honey-yellow-hover hover:-translate-y-1 transition-all duration-300"
                >
                  Message on WhatsApp
                </a>
              </div>

              <div
                className="p-8 bg-white rounded-xl border border-warm-white-muted"
                className="p-8 bg-white/5 rounded-2xl border border-white/10"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-honey-yellow/20 flex items-center justify-center text-honey-yellow">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-white mb-1">
                      Email
                    </h3>
                    <p className="text-sm text-warm-white/60">
                      Send us a message
                    </p>
                  </div>
                </div>
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=Inquiry from WEBEE website`}
                  className="inline-flex items-center gap-3 w-full py-4 rounded-xl border border-white/20 text-white font-heading font-bold text-center hover:bg-white/10 hover:-translate-y-1 transition-all duration-300"
                >
                  Send Email
                </a>
              </div>
            </div>

            <div className="mt-16 border-t border-white/10 pt-8 text-center">
              <p className="text-warm-white/40 text-sm">
                WhatsApp: <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="text-honey-yellow hover:text-honey-yellow-hover transition-colors">{WHATSAPP_NUMBER}</a> &nbsp;|&nbsp; Email: <a href={`mailto:${CONTACT_EMAIL}`} className="text-honey-yellow hover:text-honey-yellow-hover transition-colors">{CONTACT_EMAIL}</a>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}