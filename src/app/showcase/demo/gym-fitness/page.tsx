import Link from "next/link";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897";
const wa = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

const classes = [
  { name: "HIIT Training", time: "06:00", coach: "Sarah M.", length: "45 min", level: 4 },
  { name: "Yoga Flow", time: "08:00", coach: "James R.", length: "60 min", level: 2 },
  { name: "Strength Circuit", time: "12:00", coach: "Mike T.", length: "45 min", level: 4 },
  { name: "Spin Class", time: "17:30", coach: "Lisa K.", length: "45 min", level: 3 },
  { name: "CrossFit", time: "18:30", coach: "Tom B.", length: "60 min", level: 5 },
];

export default function GymDemo() {
  return (
    <div className="min-h-svh bg-black text-white font-sans">
      <nav className="flex items-center justify-between px-6 lg:px-12 h-20 border-b border-white/15">
        <Link href="/showcase" className="text-2xl font-black italic uppercase tracking-tighter">
          Apex<span className="text-[#C6FF00]">/</span>Fitness
        </Link>
        <div className="flex items-center gap-6 text-xs font-bold uppercase tracking-widest">
          <a href="#timetable" className="hidden sm:block hover:text-[#C6FF00]">Timetable</a>
          <a href={wa("Hi Apex Fitness, I'd like a free trial.")} className="bg-[#C6FF00] text-black px-4 py-3">Free trial</a>
        </div>
      </nav>

      <header
        className="relative bg-cover bg-center px-6 lg:px-12 py-24 lg:py-40"
        style={{ backgroundImage: "linear-gradient(90deg,#000 35%,rgba(0,0,0,.35)),url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&h=900&fit=crop')" }}
      >
        <h1 className="text-[18vw] lg:text-[11rem] leading-[0.82] font-black italic uppercase tracking-tighter">
          No days<br /><span className="text-[#C6FF00]">off.</span>
        </h1>
        <p className="mt-8 max-w-md text-lg text-white/70">Coached classes from 6 AM to evening. Come in, work hard, leave stronger.</p>
      </header>

      <div className="bg-[#C6FF00] text-black py-4 overflow-hidden whitespace-nowrap text-2xl font-black italic uppercase">
        HIIT • Strength • Spin • CrossFit • Yoga • HIIT • Strength • Spin • CrossFit • Yoga
      </div>

      <section id="timetable" className="px-6 lg:px-12 py-20">
        <h2 className="text-5xl font-black italic uppercase mb-10">Today&apos;s timetable</h2>
        <ul className="border-t border-white/20">
          {classes.map((c) => (
            <li key={c.name} className="grid grid-cols-[auto_1fr] md:grid-cols-[10rem_1fr_10rem_9rem] items-center gap-x-6 gap-y-3 border-b border-white/20 py-6">
              <span className="text-4xl font-black tabular-nums text-[#C6FF00]">{c.time}</span>
              <div>
                <h3 className="text-2xl font-bold uppercase">{c.name}</h3>
                <p className="text-sm text-white/50">{c.coach} · {c.length}</p>
              </div>
              <div className="flex gap-1" aria-label={`Intensity ${c.level} of 5`}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <span key={n} className={`h-6 w-3 -skew-x-12 ${n <= c.level ? "bg-[#C6FF00]" : "bg-white/15"}`} />
                ))}
              </div>
              <a href={wa(`Hi Apex Fitness, I'd like to book ${c.name} at ${c.time}.`)} className="border border-white px-4 py-3 text-center text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black">Book</a>
            </li>
          ))}
        </ul>
      </section>

      <footer className="border-t border-white/15 px-6 lg:px-12 py-10 text-sm text-white/60">
        WEBEE demo concept, not a completed client project.{" "}
        <a href={wa("Hi WEBEE, I want a website like the Apex Fitness demo.")} className="text-[#C6FF00] underline">Want a website like this?</a>
      </footer>
    </div>
  );
}
