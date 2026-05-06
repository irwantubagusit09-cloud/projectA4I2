
"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Gem, Sparkles } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { getSimulationCheckoutHref } from "@/lib/simulation/catalog";

export default function CustomOrdersPage() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const data = t.shop.categoryPages["custom-orders"];
  
  // Mapping unique placeholder images for custom items
  const productImages = [
    PlaceHolderImages.find(img => img.id === "pearl-luxury-showcase")?.imageUrl,
    PlaceHolderImages.find(img => img.id === "product-genesis-core")?.imageUrl,
    PlaceHolderImages.find(img => img.id === "digital-pearl")?.imageUrl,
    PlaceHolderImages.find(img => img.id === "product-nft-cert")?.imageUrl,
  ];

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <section className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          {/* Top Navigation Row */}
          <div className="max-w-[1400px] mx-auto mb-12 flex justify-between items-center">
            <Button asChild variant="ghost" className="p-0 h-auto text-primary hover:text-secondary hover:bg-transparent group transition-colors font-light text-xs uppercase tracking-widest gap-2">
              <Link href="/shop">
                <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
                {data.backToShop}
              </Link>
            </Button>
          </div>

          {/* Header Section */}
          <div className="max-w-[1400px] mx-auto flex flex-col items-center text-center border-b border-primary/5 pb-12 mb-16 gap-6">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-primary/5 text-primary text-[10px] font-bold uppercase tracking-[0.3em]">
              <Sparkles className="w-3 h-3 text-secondary" />
              <span>Bespoke Jewelry Services</span>
            </div>
            <h1 className="text-xl md:text-2xl font-headline font-extralight text-primary tracking-[0.2em] uppercase">
              {data.title}
            </h1>
          </div>

          {/* Product Grid */}
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-20 max-w-[1400px] mx-auto">
            {data.items.map((item: any, i: number) => {
              const imageSrc = productImages[i % productImages.length];
              return (
                <li key={i} className="list-none flex flex-col group animate-fade-in" style={{ animationDelay: `${(i % 6) * 100}ms` }}>
                  <div className="relative aspect-square overflow-hidden rounded-[1.75rem] border border-primary/10 bg-[linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(248,245,239,0.9)_100%)] p-6 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.35)] mb-8 transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_30px_80px_-32px_rgba(15,23,42,0.45)] md:p-8">
                    {imageSrc && (
                      <Image 
                        src={imageSrc} 
                        alt={item.title} 
                        fill 
                        className="object-contain p-6 transition-transform duration-1000 group-hover:scale-105 md:p-8"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        priority={i < 3}
                      />
                    )}
                    <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  <div className="text-center flex flex-col items-center">
                    <Link 
                      href={getSimulationCheckoutHref(i)}
                      className="text-[11px] font-bold tracking-[0.25em] text-primary/70 hover:text-secondary transition-all active:scale-95 uppercase mb-2 cursor-pointer border-b border-primary/10 hover:border-secondary/40 pb-1 outline-none no-underline"
                    >
                      {data.quickBuy}
                    </Link>
                    <div className="space-y-1">
                      <h3 className="text-lg font-light text-primary tracking-wide leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-sm text-secondary font-light tracking-widest uppercase">
                        {item.price}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Bespoke Inquiry CTA */}
          <div className="mt-32 max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center mx-auto mb-6">
              <Gem className="w-8 h-8 text-secondary" />
            </div>
            <h2 className="text-3xl font-light text-primary uppercase tracking-widest">Start Your Creation</h2>
            <p className="text-muted-foreground font-light italic max-w-2xl mx-auto">
              Collaborate with our master designers to create a one-of-a-kind masterpiece that tells your unique story. From loose pearl selection to final setting, every detail is crafted to perfection.
            </p>
            <Button asChild size="lg" className="rounded-full px-12 py-8 h-auto text-lg font-light uppercase tracking-widest group bg-primary hover:bg-primary/90">
              <Link href={getSimulationCheckoutHref(0)}>
                Request Consultation <Sparkles className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
              </Link>
            </Button>
          </div>

          <div className="py-20" />
        </div>
      </section>

      <Footer />
    </main>
  );
}
