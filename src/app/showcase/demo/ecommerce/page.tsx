"use client";

import Link from "next/link";
import { useState } from "react";
const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897";
const wa = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

const products = [
  { name: "Minimal Leather Wallet", price: "$48", category: "Accessories", image: "photo-1627123424574-724758604893", tint: "bg-[#FFD9C7]" },
  { name: "Ceramic Coffee Mug", price: "$22", category: "Home", image: "photo-1514432324607-a09d9b4aefdd", tint: "bg-[#CDE8FF]" },
  { name: "Organic Cotton T-Shirt", price: "$34", category: "Clothing", image: "photo-1521572163474-6864f9cf17ab", tint: "bg-[#E3F5C8]" },
  { name: "Minimalist Watch", price: "$89", category: "Accessories", image: "photo-1523275335684-37898b6baf30", tint: "bg-[#EBDDFF]" },
  { name: "Leather Tote Bag", price: "$68", category: "Accessories", image: "photo-1548036328-9fa89d988da5", tint: "bg-[#FFEDB5]" },
  { name: "Ceramic Vase Set", price: "$56", category: "Home", image: "photo-1602310461047-4497077177c9", tint: "bg-[#FFD6E4]" },
];
const categories = ["All", "Accessories", "Home", "Clothing"];

export default function EcommerceDemo() {
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState<string[]>([]);
  const shown = products.filter((p) => category === "All" || p.category === category);

  return (
    <div className="min-h-svh bg-white text-[#171717] font-sans">
      <p className="bg-[#FF4F1F] py-2 text-center text-xs font-bold uppercase tracking-widest text-white">New arrivals are here</p>
      <nav className="flex items-center justify-between px-6 lg:px-10 py-5">
        <Link href="/showcase" className="text-3xl font-black tracking-tighter">haven.</Link>
        <a href={wa(`Hi Haven Goods, I'd like to order: ${cart.join(", ") || "(tell me what is in stock)"}`)} className="rounded-full bg-[#171717] px-5 py-3 text-sm font-bold text-white">
          Bag ({cart.length}) · Order
        </a>
      </nav>
      <div className="flex flex-wrap gap-2 px-6 lg:px-10">
        {categories.map((c) => (
          <button key={c} onClick={() => setCategory(c)} className={`rounded-full border-2 border-[#171717] px-5 py-2 text-sm font-bold ${category === c ? "bg-[#171717] text-white" : ""}`}>{c}</button>
        ))}
      </div>
      <main className="grid grid-cols-2 lg:grid-cols-3 gap-4 p-6 lg:p-10">
        {shown.map((p) => (
          <article key={p.name} className={`rounded-3xl p-4 ${p.tint}`}>
            <img src={`https://images.unsplash.com/${p.image}?w=500&h=500&fit=crop`} alt={p.name} className="aspect-square w-full rounded-2xl object-cover" loading="lazy" />
            <h2 className="mt-4 font-bold leading-tight">{p.name}</h2>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-2xl font-black">{p.price}</span>
              <button onClick={() => setCart([...cart, p.name])} className="h-11 w-11 rounded-full bg-[#171717] text-2xl text-white" aria-label={`Add ${p.name} to bag`}>+</button>
            </div>
          </article>
        ))}
      </main>
      <footer className="px-6 py-8 text-center text-sm ">
        WEBEE demo concept, not a completed client project.{" "}
        <a href={wa("Hi WEBEE, I want a website like the ecommerce demo.")} className="underline">Want a website like this?</a>
      </footer>
    </div>
  );
}
