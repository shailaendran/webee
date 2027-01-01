"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag, Search, Heart } from "lucide-react";
import { useState } from "react";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897";

const products = [
  { id: 1, name: "Minimal Leather Wallet", price: "$48", category: "accessories", image: "https://images.unsplash.com/photo-1627123424574-724758604893?w=400&h=400&fit=crop" },
  { id: 2, name: "Ceramic Coffee Mug", price: "$22", category: "home", image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&h=400&fit=crop" },
  { id: 3, name: "Organic Cotton T-Shirt", price: "$34", category: "clothing", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop" },
  { id: 4, name: "Minimalist Watch", price: "$89", category: "accessories", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop" },
  { id: 5, name: "Leather Tote Bag", price: "$68", category: "accessories", image: "https://images.unsplash.com/photo-1548036328-9fa89d988da5?w=400&h=400&fit=crop" },
  { id: 6, name: "Ceramic Vase Set", price: "$56", category: "home", image: "https://images.unsplash.com/photo-1602310461047-4497077177c9?w=400&h=400&fit=crop" },
];

const categories = ["All", "Accessories", "Home", "Clothing"];
const navItems = [
  { label: "Shop", href: "#shop" },
  { label: "New Arrivals", href: "#new-arrivals" },
  { label: "Best Sellers", href: "#best-sellers" },
  { label: "About", href: "#about" },
];

export default function EcommerceDemo() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [cartCount, setCartCount] = useState(0);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory.toLowerCase();
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col min-h-svh text-deep-charcoal">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-warm-white-muted">
        <div className="px-6 lg:px-12 h-16 lg:h-20 flex items-center justify-between">
          <Link href="/showcase" className="text-[#36584A] font-heading font-bold text-xl tracking-tight">
            Haven Goods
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
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsBagOpen((open) => !open)}
                aria-label={`Open shopping bag with ${cartCount} items`}
                aria-expanded={isBagOpen}
                data-uiverse-tooltip="View your shopping bag"
                data-demo-button="default"
                className="relative p-2 text-deep-charcoal hover:text-honey-yellow transition-colors"
              >
                <ShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-honey-yellow text-deep-charcoal text-[10px] font-bold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
              {isBagOpen && (
                <div role="status" className="absolute right-0 top-full z-30 mt-3 w-56 rounded-lg border border-warm-white-muted bg-white p-4 text-sm shadow-lg">
                  {cartCount === 0
                    ? "Your shopping bag is empty."
                    : `Your shopping bag has ${cartCount} ${cartCount === 1 ? "item" : "items"}.`}
                </div>
              )}
            </div>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Haven Goods, I'd like to place an order. Can you help me with product availability and checkout?")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-full bg-honey-yellow text-deep-charcoal font-bold text-sm hover:bg-honey-yellow-hover transition-colors"
            >
              WhatsApp
            </a>
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-deep-charcoal"
            aria-label="Toggle menu"
            data-uiverse-tooltip="Toggle shop navigation"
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

      <section id="about" className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-honey-yellow/5 scroll-mt-24">
        <div className="absolute inset-0 w-full h-full">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?w=1600&h=900&fit=crop')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#faf0e6]/95 via-[#f5e0dc]/60 to-[#e8d2d0]" />
        </div>
        <div className="relative z-10 px-6 lg:px-12 max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-honey-yellow text-deep-charcoal font-heading font-bold text-sm uppercase mb-6"
          >
            Modern Ecommerce • WEBEE Demo
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading text-5xl md:text-6xl font-bold text-deep-charcoal mb-6 leading-tight"
          >
            Haven Goods
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg text-deep-charcoal/60 mb-10 max-w-lg mx-auto leading-relaxed"
          >
            Carefully curated essentials for the modern home. Quality materials,
            timeless design, and effortless shopping.
          </motion.p>
        </div>
      </section>

      <section id="shop" className="px-6 lg:px-12 py-20 bg-white scroll-mt-24">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
                Shop Collection
              </span>
              <h2 id="new-arrivals" className="font-heading text-4xl md:text-5xl font-bold text-deep-charcoal mb-2 scroll-mt-24">
                Essential Goods
              </h2>
              <p className="text-deep-charcoal/60">Discover our curated collection of modern essentials.</p>
            </div>
            <div className="flex items-center gap-2">
              <Search size={18} className="text-deep-charcoal/40" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                aria-label="Search products"
                className="px-4 py-2 border border-warm-white-muted rounded-lg text-sm focus:outline-none focus:border-honey-yellow w-64"
              />
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                data-uiverse-tooltip={`Filter products: ${cat}`}
                data-demo-button="default"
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

          <div id="best-sellers" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 scroll-mt-24">
            {filteredProducts.map((product, index) => (
              <motion.div
                whileHover={{ y: -6 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: Math.min(index, 5) * 0.07 }}
                key={product.id}
                className="group relative p-6 rounded-xl border border-warm-white-muted hover:border-honey-yellow/30 transition-all duration-300"
              >
                <div className="aspect-square overflow-hidden rounded-lg mb-4 group-hover:scale-105 transition-transform duration-300">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <h4 className="font-heading font-bold text-deep-charcoal mb-1">
                  {product.name}
                </h4>
                <span className="font-bold text-honey-yellow">{product.price}</span>
                <div className="mt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setFavoriteIds((ids) => ids.includes(product.id) ? ids.filter((id) => id !== product.id) : [...ids, product.id])}
                    aria-label={`Save ${product.name} to favorites`}
                    aria-pressed={favoriteIds.includes(product.id)}
                    data-uiverse-tooltip="Save this item"
                    data-demo-button="success"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm transition-colors ${favoriteIds.includes(product.id) ? "border-honey-yellow bg-honey-yellow/15 text-honey-yellow" : "border-warm-white-muted text-deep-charcoal/60 hover:bg-honey-yellow hover:text-deep-charcoal hover:border-honey-yellow"}`}
                  >
                    <Heart size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setCartCount((count) => count + 1)}
                    data-uiverse-tooltip={`Add ${product.name} to your shopping bag`}
                    data-demo-button="info"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-honey-yellow text-deep-charcoal text-xs font-bold hover:bg-honey-yellow-hover transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 lg:px-12 py-20 bg-deep-charcoal text-warm-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Need Help?<span className="text-honey-yellow"> Contact Us</span>
          </h2>
          <p className="text-warm-white/60 text-lg mb-8">
            Have a question about an order or product? Message us directly on WhatsApp.
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Haven Goods, I'd like to place an order. Can you help me with product availability and checkout?")}`}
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
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi WEBEE, I want an ecommerce website like the Haven Goods demo.")}`}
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