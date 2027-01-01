import Link from "next/link";
const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897";
const wa = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

const properties = [
  { title: "Modern Downtown Loft", price: "$850,000", location: "Downtown", beds: 2, baths: 2, sqft: 1200, image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&fit=crop" },
  { title: "Family Suburban Home", price: "$650,000", location: "Greenwood", beds: 4, baths: 3, sqft: 2400, image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&fit=crop" },
  { title: "Luxury Penthouse", price: "$1,200,000", location: "Waterfront", beds: 3, baths: 3, sqft: 1800, image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&fit=crop" },
  { title: "Cozy Cottage", price: "$420,000", location: "Hillside", beds: 2, baths: 1, sqft: 900, image: "/demos/cottage.svg" },
];

export default function RealEstateDemo() {
  return (
    <div className="min-h-svh bg-[#EEF1EC] text-[#14332B] font-sans lg:grid lg:grid-cols-[42%_1fr]">
      <aside className="flex flex-col justify-between bg-[#14332B] p-8 lg:p-14 text-[#EEF1EC] lg:sticky lg:top-0 lg:h-svh">
        <Link href="/showcase" className="text-sm font-semibold uppercase tracking-[0.35em]">Haven Realty</Link>
        <div className="py-16">
          <h1 className="font-heading text-5xl lg:text-7xl leading-[1.05]">Find the door that feels like yours.</h1>
          <p className="mt-6 max-w-sm text-[#EEF1EC]/70">Four homes on the market now. Book a viewing with one message.</p>
        </div>
        <a href={wa("Hi Haven Realty, I'd like to talk about buying or selling a home.")} className="self-start rounded-md bg-[#D9B26F] px-6 py-4 font-semibold text-[#14332B]">Talk to an agent</a>
      </aside>
      <main className="p-6 lg:p-10 space-y-6">
        {properties.map((p) => (
          <article key={p.title} className="overflow-hidden rounded-lg bg-white shadow-sm sm:grid sm:grid-cols-2">
            <img src={p.image} alt={p.title} className="h-56 sm:h-full w-full object-cover" loading="lazy" />
            <div className="p-6">
              <p className="text-xs uppercase tracking-widest text-[#14332B]/60">{p.location}</p>
              <h2 className="font-heading text-2xl mt-2">{p.title}</h2>
              <p className="mt-3 text-3xl font-semibold">{p.price}</p>
              <dl className="mt-5 grid grid-cols-3 divide-x divide-[#14332B]/15 border-y border-[#14332B]/15 py-3 text-center">
                {[["Beds", p.beds], ["Baths", p.baths], ["Sq ft", p.sqft]].map(([label, value]) => (
                  <div key={label}><dd className="font-semibold">{value}</dd><dt className="text-xs text-[#14332B]/60">{label}</dt></div>
                ))}
              </dl>
              <a href={wa(`Hi Haven Realty, I'd like to view the ${p.title}.`)} className="mt-5 inline-block font-semibold underline underline-offset-4">Book a viewing →</a>
            </div>
          </article>
        ))}
      </main>
      <footer className="px-6 py-8 text-center text-sm ">
        WEBEE demo concept, not a completed client project.{" "}
        <a href={wa("Hi WEBEE, I want a website like the real estate demo.")} className="underline">Want a website like this?</a>
      </footer>
    </div>
  );
}
