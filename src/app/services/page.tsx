import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Packages } from "@/components/sections/packages";
import { ServicesClient } from "@/components/client/services-client";

export const metadata = {
  title: "Services",
  description: "WEBEE offers WordPress development, AI-assisted development, and custom web development. Choose the approach that fits your business.",
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-svh">
      <Nav />
      <main className="flex-1">
        <ServicesClient />
        <Packages />



      </main>
      <Footer />
    </div>
  );
}