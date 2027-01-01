import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/sections/hero";
import { ServicesOverview } from "@/components/sections/services-overview";
import { FeaturedDemos } from "@/components/sections/featured-demos";
import { WhyWebee } from "@/components/sections/why-webee";
import { Process } from "@/components/sections/process";
import { DeveloperSection } from "@/components/developer-section";
import { Packages } from "@/components/sections/packages";
import { ContactBand } from "@/components/sections/contact-band";
import { BeeIntro } from "@/components/bee";

export default function Home() {
  return (
    <div className="flex flex-col min-h-svh">
      <BeeIntro />
      <Nav />
      <main className="flex-1">
        <Hero />
        <ServicesOverview />
        <Packages />
        <FeaturedDemos />
        <WhyWebee />
        <Process />
        <DeveloperSection />
        <ContactBand />
      </main>
      <Footer />
    </div>
  );
}
