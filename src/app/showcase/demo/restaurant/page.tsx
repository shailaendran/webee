import Link from "next/link";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897";
const wa = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

const menu = [
  { course: "To begin", items: [
    ["Bruschetta", "Grilled bread with tomatoes, garlic and basil", "$12"],
    ["Caesar Salad", "Romaine, croutons and parmesan dressing", "$14"],
  ] },
  { course: "Mains", items: [
    ["Truffle Mushroom Risotto", "Arborio rice, wild mushrooms, truffle oil", "$24"],
    ["Seared Salmon", "Lemon butter sauce and seasonal vegetables", "$32"],
    ["Margherita Pizza", "Fresh mozzarella, San Marzano tomatoes, basil", "$18"],
  ] },
  { course: "To finish", items: [["Tiramisu", "Espresso and mascarpone", "$10"]] },
];

export default function RestaurantDemo() {
  return (
    <div className="min-h-svh bg-[#F4EBDD] text-[#3A1418] font-heading">
      <nav className="text-center pt-10 pb-6 px-6">
        <Link href="/showcase" className="text-4xl italic">Saffron &amp; Vine</Link>
        <div className="mt-5 flex justify-center gap-8 border-y border-[#3A1418]/25 py-3 text-xs uppercase tracking-[0.3em]">
          <a href="#menu">Menu</a>
          <a href="#visit">Reserve</a>
        </div>
      </nav>

      <header className="px-6 text-center">
        <div
          className="mx-auto h-[28rem] max-w-md rounded-t-full border-[10px] border-double border-[#7A1F2B] bg-[#7A1F2B] bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&h=1100&fit=crop')" }}
        />
        <h1 className="mx-auto mt-10 max-w-2xl text-4xl md:text-6xl italic leading-tight">Slow food, warm light, a long evening.</h1>
      </header>

      <section id="menu" className="mx-auto max-w-2xl px-6 py-20">
        {menu.map((group) => (
          <div key={group.course} className="mb-14">
            <h2 className="mb-8 text-center text-sm uppercase tracking-[0.4em] text-[#7A1F2B]">❧ {group.course} ❧</h2>
            {group.items.map(([name, detail, price]) => (
              <div key={name} className="mb-6">
                <div className="flex items-baseline gap-3 text-xl">
                  <h3>{name}</h3>
                  <span className="flex-1 border-b border-dotted border-[#3A1418]/40" />
                  <span>{price}</span>
                </div>
                <p className="font-body text-sm italic text-[#3A1418]/65">{detail}</p>
              </div>
            ))}
          </div>
        ))}
      </section>

      <section id="visit" className="bg-[#7A1F2B] px-6 py-20 text-center text-[#F4EBDD]">
        <h2 className="text-4xl italic">Reserve your table</h2>
        <p className="mt-4 font-body text-[#F4EBDD]/75">Tell us the date, time and number of guests.</p>
        <a href={wa("Hi Saffron & Vine, I'd like to reserve a table.")} className="mt-8 inline-block border border-[#F4EBDD] px-10 py-4 text-sm uppercase tracking-[0.3em] hover:bg-[#F4EBDD] hover:text-[#7A1F2B]">Book on WhatsApp</a>
      </section>

      <footer className="px-6 py-10 text-center font-body text-sm">
        WEBEE demo concept, not a completed client project.{" "}
        <a href={wa("Hi WEBEE, I want a website like the restaurant demo.")} className="underline">Want a website like this?</a>
      </footer>
    </div>
  );
}
