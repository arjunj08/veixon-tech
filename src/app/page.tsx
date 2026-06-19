import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { Products } from "@/components/sections/products";
import { Services } from "@/components/sections/services";
import { Founders } from "@/components/sections/founders";
import { Team } from "@/components/sections/team";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-background">
      <Navbar />
      <Hero />
      <Products />
      <Services />
      <Founders />
      <Team />
      <Contact />
      <Footer />
    </main>
  );
}
