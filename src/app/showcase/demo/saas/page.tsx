import Link from "next/link";
const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897";
const wa = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

const features = [
  { title: "Real-time Analytics", description: "Track your metrics in real-time with beautiful dashboards." },
  { title: "Team Collaboration", description: "Work with your team seamlessly across projects." },
  { title: "API Integrations", description: "Connect with your favorite tools and services." },
];
const bars = [35, 52, 44, 68, 57, 80, 72, 95];

export default function SaaSDemo() {
  return (
    <div className="min-h-svh bg-[#0B0820] text-white font-sans">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/showcase" className="text-lg font-bold">◆ NexaFlow</Link>
        <a href={wa("Hi NexaFlow, I'd like a demo.")} className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-[#0B0820]">Book a demo</a>
      </nav>
      <header className="bg-[radial-gradient(ellipse_at_top,rgba(124,92,255,.45),transparent_65%)] px-6 pt-20 text-center">
        <h1 className="mx-auto max-w-3xl bg-gradient-to-r from-[#A996FF] to-[#5EEAD4] bg-clip-text text-5xl md:text-7xl font-extrabold tracking-tight text-transparent">Your team&apos;s numbers, live.</h1>
        <p className="mx-auto mt-6 max-w-xl text-white/65">One dashboard for your projects, your people and your tools.</p>
        <div className="mx-auto mt-14 max-w-4xl rounded-t-2xl border border-white/15 bg-[#15112E] p-5 text-left shadow-2xl">
          <p className="text-xs text-white/40">● ● ●&nbsp;&nbsp;Sample dashboard</p>
          <div className="mt-6 flex h-56 items-end gap-3">
            {bars.map((h, i) => (
              <div key={i} style={{ height: `${h}%` }} className="flex-1 rounded-t-md bg-gradient-to-t from-[#7C5CFF] to-[#5EEAD4]" />
            ))}
          </div>
        </div>
      </header>
      <section className="mx-auto grid max-w-6xl gap-px bg-white/10 md:grid-cols-3">
        {features.map((f) => (
          <div key={f.title} className="bg-[#0B0820] p-8">
            <h2 className="font-semibold text-[#5EEAD4]">{f.title}</h2>
            <p className="mt-3 text-sm text-white/60">{f.description}</p>
          </div>
        ))}
      </section>
      <footer className="px-6 py-8 text-center text-sm text-white/50">
        WEBEE demo concept, not a completed client project.{" "}
        <a href={wa("Hi WEBEE, I want a website like the SaaS demo.")} className="underline">Want a website like this?</a>
      </footer>
    </div>
  );
}
