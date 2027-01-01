import Link from "next/link";
const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897";
const wa = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

const services = [
  { title: "Strategy Consulting", description: "Helping businesses define their vision and execute with clarity." },
  { title: "Financial Advisory", description: "Expert guidance for growth, investment, and risk management." },
  { title: "Operations Excellence", description: "Streamlining processes for maximum efficiency and impact." },
];

export default function CorporateDemo() {
  return (
    <div className="min-h-svh bg-white text-[#0B1F3A] font-sans">
      <nav className="flex items-center justify-between border-b border-[#0B1F3A] px-6 lg:px-16 py-6">
        <Link href="/showcase" className="font-heading text-xl">Meridian Partners</Link>
        <a href={wa("Hi Meridian, I'd like to schedule a consultation.")} className="text-sm font-semibold underline underline-offset-8">Schedule a consultation</a>
      </nav>
      <header className="grid gap-10 px-6 lg:px-16 py-24 lg:grid-cols-12 lg:py-32">
        <h1 className="font-heading text-5xl md:text-7xl leading-[1.05] lg:col-span-8">Clear decisions for businesses at a turning point.</h1>
        <p className="self-end text-lg text-[#0B1F3A]/70 lg:col-span-4">Strategy, finance and operations advice, from the first question to the finished change.</p>
      </header>
      <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&h=600&fit=crop" alt="Office corridor" className="h-72 w-full object-cover grayscale bg-[#0B1F3A]" />
      <section className="px-6 lg:px-16 py-20">
        {services.map((s, i) => (
          <div key={s.title} className="grid gap-4 border-t border-[#0B1F3A]/20 py-10 md:grid-cols-12">
            <span className="font-heading text-2xl text-[#1F5EFF] md:col-span-2">0{i + 1}</span>
            <h2 className="font-heading text-3xl md:col-span-5">{s.title}</h2>
            <p className="text-[#0B1F3A]/70 md:col-span-5">{s.description}</p>
          </div>
        ))}
      </section>
      <footer className="px-6 py-8 text-center text-sm border-t border-[#0B1F3A]/20">
        WEBEE demo concept, not a completed client project.{" "}
        <a href={wa("Hi WEBEE, I want a website like the corporate demo.")} className="underline">Want a website like this?</a>
      </footer>
    </div>
  );
}
