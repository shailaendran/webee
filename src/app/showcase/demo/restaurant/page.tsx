"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MapPin, Phone, Clock, Heart, ShoppingCart } from "lucide-react";
import { useState } from "react";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897";

const menuItems = [
  { name: "Truffle Mushroom Risotto", price: "$24", category: "mains", description: "Arborio rice with wild mushrooms and truffle oil", image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80" },
  { name: "Seared Salmon", price: "$32", category: "mains", description: "Atlantic salmon with lemon butter sauce and seasonal vegetables", image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80" },
  { name: "Margherita Pizza", price: "$18", category: "mains", description: "Fresh mozzarella, San Marzano tomatoes, and basil", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80" },
  { name: "Caesar Salad", price: "$14", category: "starters", description: "Romaine lettuce, croutons, and parmesan dressing", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80" },
  { name: "Bruschetta", price: "$12", category: "starters", description: "Grilled bread with tomatoes, garlic, and basil", image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=800&q=80" },
  { name: "Tiramisu", price: "$10", category: "desserts", description: "Classic Italian dessert with espresso and mascarpone", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80" },
];

const categories = ["All", "Starters", "Mains", "Desserts"];
const navItems = [
  { label: "Menu", href: "#menu" },
  { label: "Reservations", href: "#reservations" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
];

export default function RestaurantDemo() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredMenu = activeCategory === "All"
    ? menuItems
    : menuItems.filter((item) => item.category === activeCategory.toLowerCase());

  return (
    <div className="flex flex-col min-h-svh text-deep-charcoal">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b border-warm-white-muted">
        <div className="px-6 lg:px-12 h-16 lg:h-20 flex items-center justify-between">
          <Link href="/showcase" className="text-[#803D23] font-heading font-bold text-xl tracking-tight">
            Saffron & Vine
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
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi WEBEE, I'm inspired by culinary arts and want to discuss creating my digital hive for food lovers.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-full bg-honey-yellow text-deep-charcoal font-bold text-sm hover:bg-honey-yellow-hover transition-colors"
            >
              Reserve
            </a>
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-deep-charcoal"
            aria-label="Toggle menu"
            data-uiverse-tooltip="Toggle restaurant navigation"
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

      <section id="about" className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden scroll-mt-24">
        <div className="absolute inset-0 w-full h-full">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=800&fit=crop"
            alt="Restaurant dining room"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3d140a] via-[#5a2d1a] to-[#8b4a31]" />
        </div>
        <div className="relative z-10 px-6 lg:px-12 text-center text-warm-white max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-honey-yellow/20 backdrop-blur text-honey-yellow font-heading font-bold text-sm uppercase mb-6"
          >
            Fine Dining • WEBEE Demo
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading text-5xl md:text-7xl font-bold text-warm-white mb-6 leading-tight"
          >
            Saffron & Vine
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-xl text-warm-white/80 mb-10 max-w-lg mx-auto leading-relaxed"
          >
            Exquisite Italian cuisine in the heart of the city. Fresh ingredients,
            timeless recipes, and warm hospitality.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a href="#menu" className="inline-flex items-center gap-2" onClick={() => setIsOpen(false)}>
              <button data-uiverse-tooltip="Browse seasonal dishes" data-demo-button="secondary" className="flex items-center gap-2 bg-honey-yellow text-deep-charcoal hover:bg-honey-yellow-hover hover:-translate-y-0.5 active:scale-95 rounded-full px-8 py-4 font-bold transition-all duration-300">
                View Menu
              </button>
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Saffron & Vine, I'd like to book a table.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              <button data-uiverse-tooltip="Reserve a table" data-demo-button="info" className="flex items-center gap-2 border border-warm-white/50 text-warm-white hover:bg-warm-white/10 hover:-translate-y-0.5 active:scale-95 rounded-full px-8 py-4 font-bold transition-all duration-300">
                Make Reservation
              </button>
            </a>
          </motion.div>
        </div>
      </section>

      <section className="bg-honey-yellow/5 border-b border-warm-white-muted">
        <div className="px-6 lg:px-12 py-4 flex flex-wrap justify-center gap-8 text-sm">
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-honey-yellow" />
            <span className="text-deep-charcoal/70 font-medium">123 Gourmet Street, Downtown</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone size={16} className="text-honey-yellow" />
            <span className="text-deep-charcoal/70 font-medium">(555) 123-4567</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={16} className="text-honey-yellow" />
            <span className="text-deep-charcoal/70 font-medium">Tue–Sun: 5PM–11PM</span>
          </div>
        </div>
      </section>

      <section id="menu" className="px-6 lg:px-12 py-20 lg:pb-28 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
              Our Menu
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-deep-charcoal mb-6">
              Seasonal<span className="text-honey-yellow"> Creations</span>
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                data-uiverse-tooltip={`Filter menu: ${cat}`}
                data-demo-button="soft"
                aria-pressed={activeCategory === cat}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-honey-yellow text-deep-charcoal"
                    : "text-deep-charcoal/60 hover:text-honey-yellow border border-warm-white-muted"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div id="gallery" className="grid grid-cols-1 lg:grid-cols-3 gap-8 scroll-mt-24">
            {filteredMenu.map((item, index) => (
              <motion.div
                whileHover={{ y: -6 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: Math.min(index, 5) * 0.07 }}
                key={item.name}
                className="group overflow-hidden rounded-xl border border-warm-white-muted bg-white hover:border-honey-yellow/30 transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden bg-warm-white-muted">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-start gap-4 mb-3">
                    <h4 className="font-heading font-bold text-deep-charcoal">{item.name}</h4>
                    <span className="font-bold text-honey-yellow">{item.price}</span>
                  </div>
                  <p className="text-sm text-deep-charcoal/60 leading-relaxed mb-4">
                    {item.description}
                  </p>
                  <div className="flex items-center gap-4 text-honey-yellow/60">
                    <Heart size={18} />
                    <ShoppingCart size={18} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="reservations" className="px-6 lg:px-12 py-20 bg-deep-charcoal text-warm-white scroll-mt-24">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Ready to Dine With<span className="text-honey-yellow"> Us?</span>
          </h2>
          <p className="text-warm-white/60 text-lg mb-8">
            Make a reservation through WhatsApp and we&rsquo;ll confirm your table.
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi WEBEE, I'm inspired by culinary arts and want to discuss creating my digital hive for food lovers.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2"
          >
            <button className="flex items-center gap-2 bg-honey-yellow text-deep-charcoal hover:bg-honey-yellow-hover hover:-translate-y-0.5 active:scale-95 rounded-full px-8 py-4 font-bold transition-all duration-300">
              WhatsApp Reservation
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
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi WEBEE, I want a restaurant website like the Saffron & Vine demo.")}`}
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