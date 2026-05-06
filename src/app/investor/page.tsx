"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, ShieldCheck, Globe, ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

export default function InvestorPage() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-40 pb-24 container mx-auto px-6 text-center">
          <div className="animate-pulse space-y-4">
            <div className="h-12 w-48 bg-muted mx-auto rounded-full" />
            <div className="h-20 w-3/4 bg-muted mx-auto rounded-xl" />
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  const ecosystemItems = [
    { 
      name: "ABI PEARL", 
      image: PlaceHolderImages.find(img => img.id === "ecosystem-blockchain")?.imageUrl,
      desc: t.investor.ecosystem?.blockchain || "Secure digital ledger technology."
    },
    { 
      name: "RWA", 
      image: PlaceHolderImages.find(img => img.id === "product-heritage-asset")?.imageUrl,
      desc: t.investor.ecosystem?.rwa || "Physical asset tokenization."
    },
    { 
      name: "Cultivation", 
      image: PlaceHolderImages.find(img => img.id === "farmer-main")?.imageUrl,
      desc: t.investor.ecosystem?.cultivation || "Elite pearl nurturing in Lombok."
    },
    { 
      name: "Museum", 
      image: PlaceHolderImages.find(img => img.id === "museum-heritage")?.imageUrl,
      desc: t.investor.ecosystem?.museum || "Preserving pearl history and heritage."
    },
    { 
      name: "Marketplace", 
      image: PlaceHolderImages.find(img => img.id === "product-genesis-core")?.imageUrl,
      desc: t.investor.ecosystem?.marketplace || "Global luxury trade platform."
    },
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section for Investor */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-20" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto text-center space-y-12 animate-fade-in">
            {/* Corporate Logo Header */}
            <div className="flex justify-center mb-4 animate-scale-in">
              <div className="w-56 h-56 rounded-full bg-white flex items-center justify-center border-2 border-secondary shadow-2xl overflow-hidden transition-transform hover:scale-105 relative">
                <Image 
                  src="/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg" 
                  alt="Genesis Digital Pearl Logo" 
                  fill
                  sizes="224px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            <div className="space-y-8">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-light uppercase tracking-widest">
                <TrendingUp className="w-4 h-4 text-secondary" />
                <span>{t.investor.badge}</span>
              </div>
              
              <h1 className="text-3xl md:text-5xl font-headline font-light text-primary leading-tight">
                {t.investor.title}
              </h1>
              
              <p className="text-xl text-muted-foreground leading-relaxed font-light italic max-w-3xl mx-auto">
                {t.investor.description}
              </p>
              
              <div className="flex justify-center pt-4">
                <Button size="lg" variant="ghost" className="text-primary hover:bg-transparent hover:text-secondary h-auto text-xl font-bold tracking-[0.3em] uppercase cursor-default px-0">
                  {t.investor.cta}
                </Button>
              </div>

              {/* Ecosystem Grid - The "bingkai-bingkai kecil" with descriptions below */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-8 mt-12 animate-fade-in [animation-delay:400ms]">
                {ecosystemItems.map((item, idx) => (
                  <div key={idx} className="flex flex-col space-y-4 group">
                    {item.name === "ABI PEARL" ? (
                      <a
                        href="https://abipearl.com/"
                        target="_blank"
                        rel="noreferrer"
                        className="block space-y-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-2xl"
                      >
                        <div className="relative aspect-square bg-white rounded-2xl border border-primary/5 shadow-lg overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all duration-700 hover:-translate-y-1">
                          <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors z-10" />
                          {item.image && (
                            <Image 
                              src={item.image} 
                              alt={item.name} 
                              fill 
                              sizes="(max-width: 768px) 50vw, 20vw"
                              className={cn(
                                "transition-transform [transition-duration:2000ms]",
                                item.name === "ABI PEARL" 
                                  ? "object-contain p-4" 
                                  : "object-cover scale-105 group-hover:scale-110"
                              )}
                            />
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent opacity-60 z-20" />
                          {/* Decorative border line */}
                          <div className="absolute inset-3 border border-white/10 rounded-xl z-20 pointer-events-none group-hover:border-white/30 transition-colors" />
                        </div>

                        {/* Caption / Keterangan Below Image */}
                        <div className="text-center space-y-1.5 px-1">
                          <div className="flex items-center justify-center gap-1 text-primary transition-colors group-hover:text-secondary">
                            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em]">
                              {item.name}
                            </h4>
                            <ExternalLink className="h-3 w-3" />
                          </div>
                          <p className="text-[9px] text-muted-foreground font-light leading-relaxed italic line-clamp-2">
                            {item.desc}
                          </p>
                          <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-secondary/80 transition-colors group-hover:text-secondary">
                            Visit partner site
                          </p>
                        </div>
                      </a>
                    ) : (
                      <>
                        <div className="relative aspect-square bg-white rounded-2xl border border-primary/5 shadow-lg overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all duration-700 hover:-translate-y-1">
                          <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors z-10" />
                          {item.image && (
                            <Image 
                              src={item.image} 
                              alt={item.name} 
                              fill 
                              sizes="(max-width: 768px) 50vw, 20vw"
                              className={cn(
                                "transition-transform [transition-duration:2000ms]",
                                item.name === "ABI PEARL" 
                                  ? "object-contain p-4" 
                                  : "object-cover scale-105 group-hover:scale-110"
                              )}
                            />
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent opacity-60 z-20" />
                          {/* Decorative border line */}
                          <div className="absolute inset-3 border border-white/10 rounded-xl z-20 pointer-events-none group-hover:border-white/30 transition-colors" />
                        </div>

                        {/* Caption / Keterangan Below Image */}
                        <div className="text-center space-y-1.5 px-1">
                          <h4 className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">
                            {item.name}
                          </h4>
                          <p className="text-[9px] text-muted-foreground font-light leading-relaxed italic line-clamp-2">
                            {item.desc}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-white border-y border-border">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { 
                icon: Globe, 
                label: t.investor.stats.growth, 
                value: t.investor.stats.growthVal, 
                desc: t.investor.stats.growthDesc 
              },
              { 
                icon: ShieldCheck, 
                label: t.investor.stats.security, 
                value: t.investor.stats.securityVal, 
                desc: t.investor.stats.securityDesc 
              },
              { 
                icon: TrendingUp, 
                label: t.investor.stats.returns, 
                value: t.investor.stats.returnsVal, 
                desc: t.investor.stats.returnsDesc 
              }
            ].map((stat, i) => (
              <Card key={i} className="border-none shadow-none text-center group">
                <CardContent className="p-8 space-y-4">
                  <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center mx-auto transition-colors group-hover:bg-primary/10">
                    <stat.icon className="w-8 h-8 text-secondary" />
                  </div>
                  <h3 className="text-sm font-light uppercase tracking-widest text-muted-foreground">{stat.label}</h3>
                  <p className="text-3xl font-light text-primary">{stat.value}</p>
                  <p className="text-muted-foreground font-light">{stat.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Info / CTA */}
      <section className="py-24">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <h2 className="text-2xl font-light text-primary mb-6">{t.investor.transparency.title}</h2>
          <p className="text-lg text-muted-foreground mb-10 leading-relaxed font-light italic">
            {t.investor.transparency.description}
          </p>
          <div className="p-12 bg-primary rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gold-gradient opacity-0 group-hover:opacity-5 transition-opacity duration-700 pointer-events-none" />
            <h3 className="text-2xl font-light mb-4 text-secondary">{t.investor.transparency.interestTitle}</h3>
            <p className="text-primary-foreground/70 mb-8 font-light">{t.investor.transparency.interestDesc}</p>
            <Button asChild size="lg" variant="secondary" className="rounded-full px-8 gap-2 font-light relative z-10">
              <Link href="/investor/ir-deck">
                {t.investor.transparency.downloadCta} <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
