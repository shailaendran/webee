"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, BookOpen, GraduationCap, Phone, Mail, Clock } from "lucide-react";
import { useState } from "react";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897";

const courses = [
  { title: "Web Development Fundamentals", duration: "12 weeks", level: "Beginner", students: 340 },
  { title: "UI/UX Design Masterclass", duration: "8 weeks", level: "Intermediate", students: 210 },
  { title: "Digital Marketing Strategy", duration: "6 weeks", level: "Beginner", students: 180 },
  { title: "Data Analytics with Python", duration: "10 weeks", level: "Advanced", students: 150 },
];
const navItems = [
  { label: "Courses", href: "#courses" },
  { label: "Programs", href: "#courses" },
  { label: "Admissions", href: "#admissions" },
  { label: "Contact", href: "#admissions" },
];

export default function EducationDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-svh text-deep-charcoal">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-warm-white-muted">
        <div className="px-6 lg:px-12 h-16 lg:h-20 flex items-center justify-between">
          <Link href="/showcase" className="text-[#28745A] font-heading font-bold text-xl tracking-tight">
            Bright Minds
          </Link>
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="text-sm font-medium hover:text-honey-yellow transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {label}
              </Link>
            ))}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi WEBEE, I'm inspired by education and want to discuss learning opportunities for my journey.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-full bg-honey-yellow text-deep-charcoal font-bold text-sm hover:bg-honey-yellow-hover transition-colors"
            >
              Enquire
            </a>
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-deep-charcoal"
            aria-label="Toggle menu"
            data-uiverse-tooltip="Toggle academy navigation"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden bg-white border-t border-warm-white-muted"
          >
            <div className="px-6 py-6 space-y-4">
              {navItems.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  onClick={() => setIsOpen(false)}
                  className="block py-4 text-lg font-medium border-b border-warm-white-muted last:border-0"
                >
                  {label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#1e2f40] via-[#2d3a4f] to-[#3e5a7c]">
        <div className="relative z-10 px-6 lg:px-12 max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-honey-yellow text-deep-charcoal font-heading font-bold text-sm uppercase mb-6"
          >
            Education • WEBEE Demo
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading text-5xl md:text-6xl font-bold text-deep-charcoal mb-6 leading-tight"
          >
            Bright Minds Academy
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg text-deep-charcoal/60 mb-10 max-w-md mx-auto leading-relaxed"
          >
            Empowering students with practical skills for the digital age.
            Quality education, accessible to all.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi WEBEE, I'm inspired by education and want to discuss learning opportunities for my journey.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              <button data-uiverse-tooltip="Ask about available courses" data-demo-button="secondary" className="flex items-center gap-2 bg-honey-yellow text-deep-charcoal hover:bg-honey-yellow-hover hover:-translate-y-0.5 active:scale-95 rounded-full px-8 py-4 font-bold transition-all duration-300">
                Enquire Now
              </button>
            </a>
          </motion.div>
        </div>
      </section>

      <section id="courses" className="px-6 lg:px-12 py-20 bg-white scroll-mt-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
              Available Courses
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-deep-charcoal mb-2">
              Learn Something New
            </h2>
            <p className="text-deep-charcoal/60">Courses designed for real-world skills.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {courses.map((course, index) => (
              <motion.div
                whileHover={{ y: -6 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: Math.min(index, 5) * 0.07 }}
                key={course.title}
                className="p-6 rounded-xl border border-warm-white-muted bg-white"
              >
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-heading font-bold text-deep-charcoal">
                    {course.title}
                  </h4>
                  <span className="text-honey-yellow font-bold text-xs uppercase tracking-wider">
                    {course.level}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-deep-charcoal/60 mb-4">
                  <Clock size={16} /> {course.duration}
                </div>
                <div className="flex items-center gap-2 text-sm text-deep-charcoal/60">
                  <GraduationCap size={16} /> {course.students} students
                </div>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi Bright Minds Academy, I'd like details about ${course.title}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-uiverse-tooltip={`Ask about ${course.title}`}
                  data-demo-button="default"
                  className="mt-4 inline-flex w-full justify-center rounded-lg border border-honey-yellow py-2 text-xs font-bold text-honey-yellow transition-colors hover:bg-honey-yellow hover:text-deep-charcoal"
                >
                  View Course
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="admissions" className="px-6 lg:px-12 py-20 bg-deep-charcoal text-warm-white scroll-mt-24">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Start Your<span className="text-honey-yellow"> Learning Journey</span>
          </h2>
          <p className="text-warm-white/60 text-lg mb-8">
            Enquire about our courses and programs today.
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi WEBEE, I'm inspired by education and want to discuss learning opportunities for my journey.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2"
          >
            <button className="flex items-center gap-2 bg-honey-yellow text-deep-charcoal hover:bg-honey-yellow-hover hover:-translate-y-0.5 active:scale-95 rounded-full px-8 py-4 font-bold transition-all duration-300">
              WhatsApp Us
            </button>
          </a>
        </div>
      </section>

      <section className="px-6 lg:px-12 py-12 bg-warm-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-deep-charcoal/70 text-sm leading-relaxed">
            <span className="font-semibold text-deep-charcoal">WEBEE Demo Concept:</span> This is a functional demo website created by WEBEE to
            showcase our design and development capabilities. It is not a completed client project.
            <br /><br />
            <strong>Want a website like this?</strong> Contact us directly via WhatsApp.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi WEBEE, I want an education website like the Bright Minds demo.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              <button className="flex items-center gap-2 bg-honey-yellow text-deep-charcoal hover:bg-honey-yellow-hover hover:-translate-y-0.5 active:scale-95 rounded-full px-8 py-4 font-bold transition-all duration-300">
                WhatsApp Us
              </button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}