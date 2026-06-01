import type { Metadata } from 'next';
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { RarePearlExchange } from "@/components/rare-pearl-exchange";
import { BabllaIdocShowcase } from "@/components/bablla-idoc-showcase";

export const metadata: Metadata = {
  title: 'Genesis Digital Pearl (GDP) | Pearl Provenance & Digital Asset Platform',
  description: 'Genesis Digital Pearl (GDP) is a digital platform for pearl provenance, asset traceability, authentication, and digital transformation initiatives supporting the pearl industry ecosystem in Indonesia.',
  alternates: {
    canonical: 'https://gdppearl.com/',
  },
  openGraph: {
    title: 'Genesis Digital Pearl (GDP) | Pearl Provenance & Digital Asset Platform',
    description: 'Genesis Digital Pearl (GDP) is a digital platform for pearl provenance, asset traceability, authentication, and digital transformation initiatives supporting the pearl industry ecosystem in Indonesia.',
    url: 'https://gdppearl.com/',
    images: [
      {
        url: '/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg',
        width: 1200,
        height: 630,
        alt: 'Genesis Digital Pearl Platform',
      }
    ],
  },
  twitter: {
    title: 'Genesis Digital Pearl (GDP) | Pearl Provenance & Digital Asset Platform',
    description: 'Genesis Digital Pearl (GDP) is a digital platform for pearl provenance, asset traceability, authentication, and digital transformation initiatives supporting the pearl industry ecosystem in Indonesia.',
    images: ['/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg'],
  }
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About isHomePage={true} />
      <RarePearlExchange />
      <BabllaIdocShowcase />
      <Contact hideImage={true} />
      <Footer />
    </main>
  );
}

