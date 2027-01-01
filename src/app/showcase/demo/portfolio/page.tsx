import Link from "next/link";
const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897";
const wa = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

const work = [
  { name: "Northwind", kind: "Brand identity", look: "md:col-span-7 h-96 bg-[#FF5C38]" },
  { name: "Quiet Hours", kind: "Editorial layout", look: "md:col-span-5 h-96 bg-[#3D5AFE]" },
  { name: "Fieldnote", kind: "Mobile app design", look: "md:col-span-5 h-72 bg-[#00B884]" },
  { name: "Orbit", kind: "Website design", look: "md:col-span-7 h-72 bg-[#B14EFF]" },
];

export default function PortfolioDemo() {
  return (
    <div className="min-h-svh bg-[#0E0E0E] text-[#F2EFE9] font-sans">
      <nav className="flex justify-between px-6 lg:px-12 py-8 font-mono text-sm">
        <Link href="/showcase">alex.rivera</Link>
        <a href={wa("Hi Alex, I have a project in mind.")}>available for work ●</a>
      </nav>
      <header className="px-6 lg:px-12 pb-16 pt-12">
        <h1 className="text-[15vw] font-light leading-[0.9] tracking-tighter">Alex<br /><em className="font-heading">Rivera</em></h1>
        <p className="mt-8 font-mono text-sm text-[#F2EFE9]/60">Designer and creative professional</p>
      </header>
      <main className="grid gap-4 px-6 lg:px-12 md:grid-cols-12">
        {work.map((w) => (
          <article key={w.name} className={`flex flex-col justify-end rounded-sm p-6 text-black transition-transform hover:-rotate-1 ${w.look}`}>
            <h2 className="text-4xl font-bold tracking-tight">{w.name}</h2>
            <p className="font-mono text-sm">{w.kind}</p>
          </article>
        ))}
      </main>
      <a href={wa("Hi Alex, I have a project in mind.")} className="block px-6 lg:px-12 py-24 text-5xl md:text-8xl tracking-tighter hover:text-[#FF5C38]">Say hello →</a>
      <footer className="px-6 py-8 text-center text-sm text-[#F2EFE9]/50">
        WEBEE demo concept, not a completed client project.{" "}
        <a href={wa("Hi WEBEE, I want a website like the portfolio demo.")} className="underline">Want a website like this?</a>
      </footer>
    </div>
  );
}
