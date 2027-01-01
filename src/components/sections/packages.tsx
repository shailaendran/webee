const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897";

const packages = [
  {
    title: "Business Website",
    audience: "Clinics, gyms and shops",
    price: "₹8,000",
    time: "3–5 days",
    features: ["Mobile-friendly pages", "WhatsApp enquiry button", "Location and opening hours"],
  },
  {
    title: "Online Orders & Bookings",
    audience: "Restaurants, salons and boutiques",
    price: "₹20,000",
    time: "1–2 weeks",
    features: ["Menu or catalogue", "Order or booking flow", "Alerts for the owner"],
  },
  {
    title: "Management Web App",
    audience: "Schools and coaching centres",
    price: "₹30,000",
    time: "2–4 weeks",
    features: ["Fees and billing", "Attendance records", "Admin dashboard"],
  },
  {
    title: "Mobile App",
    audience: "Businesses ready to grow",
    price: "₹50,000",
    time: "1 month or more",
    features: ["Scope agreed before we start", "Built around your workflow", "Help with release"],
  },
];

export function Packages() {
  return (
    <section id="packages" className="px-6 lg:px-12 py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
            Packages
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-deep-charcoal mb-5">
            Web and App Plans for<span className="text-honey-yellow"> Local Businesses</span>
          </h2>
          <p className="text-lg text-deep-charcoal/60 max-w-2xl mx-auto">
            Starting prices. We confirm the final quote after hearing what you need.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {packages.map((item) => (
            <div key={item.title} className="flex flex-col rounded-xl border border-warm-white-muted bg-warm-white p-7">
              <h3 className="font-heading text-xl font-bold text-deep-charcoal">{item.title}</h3>
              <p className="text-sm text-deep-charcoal/60 mt-1">{item.audience}</p>
              <p className="mt-6 text-sm text-deep-charcoal/60">From</p>
              <p className="font-heading text-3xl font-bold text-deep-charcoal">{item.price}</p>
              <p className="text-sm text-deep-charcoal/60 mt-1">Typical time: {item.time}</p>
              <ul className="mt-6 mb-8 space-y-2 text-sm text-deep-charcoal/80">
                {item.features.map((feature) => (
                  <li key={feature}>✓ {feature}</li>
                ))}
              </ul>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi WEBEE, I'm interested in the ${item.title} package.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto block rounded-full bg-honey-yellow px-5 py-3 text-center font-medium text-deep-charcoal hover:bg-honey-yellow-hover transition-colors"
              >
                Ask on WhatsApp
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
