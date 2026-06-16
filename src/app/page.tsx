import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { Products } from "@/components/sections/products";
import { Services } from "@/components/sections/services";
import { Team } from "@/components/sections/team";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { BackgroundPaths } from "@/components/ui/background-paths";

export default function Home() {
  return (
    <>
      {/* Consistent global backdrop: animated line pattern over a soft radial wash */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.10),transparent_60%)]" />
        <BackgroundPaths className="opacity-70" />
      </div>

      <main className="relative z-10 min-h-screen w-full overflow-x-hidden">
        <Navbar />
        <Hero />
        <Products />
        <Services />
        <Team />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
