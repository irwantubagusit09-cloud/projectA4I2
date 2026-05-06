
"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Button } from "@/components/ui/button";
import { ChevronDown, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { getSimulationCheckoutHref } from "@/lib/simulation/catalog";
import { cn } from "@/lib/utils";

export default function NewArrivalsPage() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const data = t.newArrivals;
  
  // Use a broader pool of distinct placeholder images so the grid does not repeat the same few sources.
  const productImages = [
    PlaceHolderImages.find(img => img.id === "pearl-formation-detail")?.imageUrl,
    PlaceHolderImages.find(img => img.id === "product-heritage-asset")?.imageUrl,
    PlaceHolderImages.find(img => img.id === "pearl-luxury-showcase")?.imageUrl,
    PlaceHolderImages.find(img => img.id === "product-genesis-core")?.imageUrl,
    PlaceHolderImages.find(img => img.id === "collection-papillion")?.imageUrl,
    PlaceHolderImages.find(img => img.id === "team-meeting")?.imageUrl,
    PlaceHolderImages.find(img => img.id === "museum-heritage")?.imageUrl,
    PlaceHolderImages.find(img => img.id === "ecosystem-blockchain")?.imageUrl,
  ];

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <section className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          {/* Top Navigation Row - Back button and Filter aligned */}
          <div className="max-w-[1400px] mx-auto mb-12 flex justify-between items-center">
            <Button asChild variant="ghost" className="p-0 h-auto text-primary hover:text-secondary hover:bg-transparent group transition-colors font-light text-xs uppercase tracking-widest gap-2">
              <Link href="/shop">
                <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
                {data.backToShop}
              </Link>
            </Button>

            <Link href="/shop/best-seller" className="flex items-center gap-2 cursor-pointer group">
              <span className="text-[10px] font-bold tracking-[0.2em] text-primary/40 group-hover:text-primary transition-colors uppercase">
                {data.sortBy}
              </span>
              <ChevronDown className="w-3 h-3 text-primary/20 group-hover:text-primary transition-colors" />
            </Link>
          </div>

          {/* Header Section - Centered and clean */}
          <div className="max-w-[1400px] mx-auto flex flex-col items-center text-center border-b border-primary/5 pb-12 mb-16 gap-6">
            <h1 className="text-xl md:text-2xl font-headline font-extralight text-primary tracking-[0.2em] uppercase">
              {data.title}
            </h1>
          </div>

          {/* Product Grid - 3 Columns with 24 items */}
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-20 max-w-[1400px] mx-auto">
            {data.items.map((item: any, i: number) => {
              const imageSrc = productImages[i % productImages.length];
              return (
                <li key={i} className="list-none flex flex-col group animate-fade-in" style={{ animationDelay: `${(i % 6) * 100}ms` }}>
                  {/* Image Container - Square Aspect */}
                  <div className="relative aspect-square overflow-hidden rounded-[1.75rem] border border-primary/10 bg-[linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(248,245,239,0.9)_100%)] p-5 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.35)] mb-8 transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_30px_80px_-32px_rgba(15,23,42,0.45)] md:p-6">
                    {imageSrc && (
                      <Image 
                        src={imageSrc} 
                        alt={item.title} 
                        fill 
                        className="object-contain p-4 transition-transform duration-1000 group-hover:scale-105 md:p-6"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        priority={i < 3}
                      />
                    )}
                  </div>

                  {/* Product Meta - Centered Text */}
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
                      <p className="text-sm text-primary/60 font-light tracking-widest uppercase">
                        {item.price}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Empty Space for Balance */}
          <div className="py-20" />
        </div>
      </section>

      <Footer />
    </main>
  );
}
