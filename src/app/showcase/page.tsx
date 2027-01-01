import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import Link from "next/link";

export const metadata = {
  title: "Website Showcase",
  description: "WEBEE website showcase: demo concepts for restaurant, ecommerce, real estate, gym, portfolio, corporate, SaaS, and education websites.",
};

const demos = [
  { id: "restaurant", title: "Saffron & Vine", category: "Restaurant", method: "WordPress", style: "Elegant", description: "Fine dining restaurant website with menu, reservations, and gallery.", href: "/showcase/demo/restaurant", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop" },
  { id: "ecommerce", title: "Haven Goods", category: "Ecommerce", method: "Custom", style: "Minimal", description: "Modern ecommerce store with product catalog and checkout flow.", href: "/showcase/demo/ecommerce", image: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?w=600&h=400&fit=crop" },
  { id: "real-estate", title: "Haven Realty", category: "Real Estate", method: "WordPress", style: "Corporate", description: "Real estate agency website with property listings and search.", href: "/showcase/demo/real-estate", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80" },
  { id: "gym-fitness", title: "Apex Fitness", category: "Gym & Fitness", method: "AI-Assisted", style: "Bold", description: "Gym and fitness center website with class schedules and memberships.", href: "/showcase/demo/gym-fitness", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop" },
  { id: "portfolio", title: "Alex Rivera", category: "Portfolio", method: "Custom", style: "Creative", description: "Personal portfolio website for a designer and creative professional.", href: "/showcase/demo/portfolio", image: "https://images.unsplash.com/photo-1633332755590-52e056c8964c?w=600&h=400&fit=crop" },
  { id: "corporate", title: "Meridian Partners", category: "Corporate", method: "WordPress", style: "Professional", description: "Corporate business website for a consulting firm.", href: "/showcase/demo/corporate", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop" },
  { id: "saas", title: "NexaFlow", category: "SaaS Landing", method: "AI-Assisted", style: "Modern", description: "SaaS landing page with feature highlights and pricing.", href: "/showcase/demo/saas", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80" },
  { id: "education", title: "Bright Minds Academy", category: "Education", method: "WordPress", style: "Friendly", description: "Education website for courses, programs, and student enrollment.", href: "/showcase/demo/education", image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=400&fit=crop" },
];

const categories = ["All", "Restaurant", "Ecommerce", "Real Estate", "Gym & Fitness", "Portfolio", "Corporate", "SaaS Landing", "Education"];
const methods = ["All", "WordPress", "Custom", "AI-Assisted"];

export default function ShowcasePage() {
  return (
    <div className="flex flex-col min-h-svh bg-white">
      <Nav />
      <main className="flex-1">
        <section className="px-6 lg:px-12 pt-16 pb-24 lg:pt-20 lg:pb-28">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-honey-yellow font-body text-sm font-semibold uppercase tracking-wider mb-3 block">
                Website Showcase
              </span>
              <h1 className="font-heading text-5xl md:text-6xl font-bold text-deep-charcoal leading-tight mb-6">
                Websites We Can Build<span className="text-honey-yellow"> For You</span>
              </h1>
              <p className="text-lg text-deep-charcoal/60 max-w-2xl mx-auto leading-relaxed">
                Explore our demo concepts. Each one is a functional website showcasing a different design approach and development method.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {demos.map((demo) => (
                <div key={demo.id} className="group relative overflow-hidden rounded-xl border border-warm-white-muted bg-white hover:border-honey-yellow/30 transition-all duration-300">
                  <div className="relative h-56 md:h-64 overflow-hidden">
                    <img src={demo.image} alt={demo.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    <div className="absolute inset-0 bg-black/20 transition-opacity duration-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur text-deep-charcoal text-xs font-medium">{demo.category}</div>
                    <div className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur text-deep-charcoal text-xs font-medium">{demo.method}</div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-heading text-lg font-bold text-deep-charcoal">{demo.title}</h3>
                      <span className="text-honey-yellow font-body text-xs font-semibold uppercase">WEBEE Demo</span>
                    </div>
                    <p className="text-sm text-deep-charcoal/60 mb-4">{demo.description}</p>
                    <div className="flex items-center justify-between">
                      <Link href={demo.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-deep-charcoal hover:text-honey-yellow transition-colors">Live Preview <span aria-hidden="true">→</span></Link>
                      <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897"}?text=${encodeURIComponent("Hi WEBEE, I'd like to request a " + demo.category.toLowerCase() + " website like " + demo.title + ".")}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-honey-yellow text-deep-charcoal text-xs font-bold hover:bg-honey-yellow-hover transition-colors">Want this</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 rounded-lg bg-honey-yellow/5 border border-honey-yellow/10 text-center">
              <p className="text-deep-charcoal/70 text-sm leading-relaxed"><span className="font-semibold text-deep-charcoal">Note:</span> These are WEBEE demo concepts created to showcase our design and development capabilities. They are not completed client projects.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
