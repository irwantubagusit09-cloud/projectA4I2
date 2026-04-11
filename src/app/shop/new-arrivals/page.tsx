"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Sparkles, Gem } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

export default function NewArrivalsPage() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const data = t.newArrivals;
  const productImages = [
    PlaceHolderImages.find(img => img.id === "digital-pearl")?.imageUrl,
    PlaceHolderImages.find(img => img.id === "pearl-formation-detail")?.imageUrl,
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-24 relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-20" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
            {/* Header & Back Link */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-20 animate-fade-in">
              <div className="space-y-4 text-center md:text-left">
                <Button asChild variant="ghost" className="mb-4 gap-2 text-primary hover:bg-primary hover:text-white group transition-all duration-300 rounded-full px-6 font-light">
                  <Link href="/shop">
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    {data.backToShop}
                  </Link>
                </Button>
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-light uppercase tracking-widest">
                  <Sparkles className="w-4 h-4" />
                  <span>{data.title}</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-headline font-light text-primary uppercase tracking-wider leading-tight">
                  {data.subtitle}
                </h1>
              </div>
              <p className="text-xl text-muted-foreground font-light italic max-w-md text-center md:text-right leading-relaxed">
                {data.description}
              </p>
            </div>

            {/* Alternating Showcase Section */}
            <div className="space-y-32">
              {data.items.map((item: any, i: number) => (
                <div key={i} className={cn(
                  "grid md:grid-cols-2 gap-16 items-center animate-fade-in",
                  i % 2 !== 0 && "md:flex-row-reverse"
                )}>
                  {/* Image Column */}
                  <div className={cn(
                    "relative aspect-[3/4] overflow-hidden bg-white shadow-2xl group",
                    i % 2 !== 0 ? "md:order-2" : "md:order-1"
                  )}>
                    {productImages[i] && (
                      <Image 
                        src={productImages[i]} 
                        alt={item.title} 
                        fill 
                        className="object-cover transition-transform duration-[3000ms] group-hover:scale-110"
                      />
                    )}
                    <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  {/* Text Column */}
                  <div className={cn(
                    "space-y-8",
                    i % 2 !== 0 ? "md:order-1 md:text-right" : "md:order-2"
                  )}>
                    <div className="space-y-4">
                      <p className="text-xs font-bold tracking-[0.4em] text-secondary uppercase">Premium Asset</p>
                      <h2 className="text-3xl md:text-5xl font-light text-primary italic leading-tight">
                        {item.title}
                      </h2>
                      <p className="text-2xl font-light text-secondary">{item.price}</p>
                    </div>
                    
                    <div className="space-y-6">
                      <p className="text-lg text-muted-foreground leading-relaxed font-light">
                        {item.desc}
                      </p>
                      <div className="h-px w-12 bg-secondary/30 mx-auto md:mx-0" />
                      <p className="text-sm text-primary/70 leading-relaxed font-light italic text-justify">
                        {item.narrative}
                      </p>
                    </div>

                    <div className="pt-6">
                      <Button asChild size="lg" className="rounded-full px-10 py-7 h-auto bg-primary hover:bg-primary/90 text-white gap-2 font-light">
                        <Link href="/shop">
                          Inquire Now <Gem className="w-4 h-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="mt-40 text-center animate-fade-in">
              <div className="bg-primary/5 rounded-[4rem] p-16 border border-primary/10">
                <h3 className="text-2xl font-light text-primary mb-6 uppercase tracking-widest">
                  Experience Global Excellence
                </h3>
                <Button asChild variant="outline" className="rounded-full px-12 py-8 h-auto border-primary/20 text-primary hover:bg-primary hover:text-white transition-all duration-500 font-light">
                  <Link href="/investor">
                    Learn More About Our Ecosystem
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}