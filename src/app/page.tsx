import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { RarePearlExchange } from "@/components/rare-pearl-exchange";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About isHomePage={true} />
      <RarePearlExchange />
      <Contact hideImage={true} />
      <Footer />
    </main>
  );
}
