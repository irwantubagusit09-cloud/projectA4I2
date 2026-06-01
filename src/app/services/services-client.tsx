"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { 
  Zap, 
  ShieldCheck, 
  Globe, 
  Layers, 
  Cpu, 
  Gem,
  Coins
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState, useEffect } from "react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function ServicesClient() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const renderSubDesc = (text: string) => {
    return text.split('**').map((part, i) => 
      i % 2 === 1 ? <strong key={i} className="font-bold text-primary">{part}</strong> : part
    );
  };

  const services = [
    {
      title: t.services.items[0].title,
      desc: t.services.items[0].desc,
      subDesc: t.services.items[0].subDesc,
      icon: ShieldCheck,
      image: PlaceHolderImages.find(img => img.id === "product-nft-cert")?.imageUrl,
      category: "Authenticity"
    },
    {
      title: t.services.items[1].title,
      desc: t.services.items[1].desc,
      subDesc: t.services.items[1].subDesc,
      icon: Coins,
      image: PlaceHolderImages.find(img => img.id === "product-obsidian-wallet")?.imageUrl,
      category: "Finance"
    },
    {
      title: t.services.items[2].title,
      desc: t.services.items[2].desc,
      subDesc: t.services.items[2].subDesc,
      icon: Cpu,
      image: PlaceHolderImages.find(img => img.id === "museum-heritage")?.imageUrl,
      category: "Innovation"
    },
    {
      title: t.services.items[3].title,
      desc: t.services.items[3].desc,
      subDesc: t.services.items[3].subDesc,
      icon: Globe,
      image: PlaceHolderImages.find(img => img.id === "pearl-luxury-showcase")?.imageUrl,
      category: "Global Trade"
    },
    {
      title: t.services.items[4].title,
      desc: t.services.items[4].desc,
      subDesc: t.services.items[4].subDesc,
      icon: Layers,
      image: PlaceHolderImages.find(img => img.id === "product-genesis-core")?.imageUrl,
      category: "Digital Identity"
    }
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-24 relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-20" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 mb-20">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-light uppercase tracking-widest">
              <Zap className="w-4 h-4" />
              <span>{t.about.systemBadge}</span>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-3xl md:text-5xl font-headline font-light text-primary leading-tight tracking-widest uppercase">
                {t.about.systemTitle}
              </h1>
              <div className="text-[10px] font-bold tracking-[0.4em] text-secondary/60 uppercase animate-fade-in [animation-delay:300ms]">
                {t.services.ctaTitle}
              </div>
            </div>
            
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto font-light italic">
              {t.services.description}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {services.map((service, i) => (
              <Card key={i} className="border-none shadow-2xl bg-white rounded-[3rem] overflow-hidden group hover:-translate-y-2 transition-all duration-500">
                <div className="relative aspect-video overflow-hidden">
                  {service.image && (
                    <Image 
                      src={service.image} 
                      alt={service.title} 
                      fill 
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      priority={i === 0}
                    />
                  )}
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <CardContent className="p-10 space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-2xl font-light text-primary group-hover:text-secondary transition-colors tracking-wide">
                      {service.title}
                    </h3>
                    <div className="space-y-2">
                      <p className="text-muted-foreground leading-relaxed font-bold italic">
                        {service.desc}
                      </p>
                      {service.subDesc && (
                        <p className="text-muted-foreground leading-relaxed font-light italic whitespace-pre-line text-justify">
                          {renderSubDesc(service.subDesc)}
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-32 max-w-4xl mx-auto">
            <div className="bg-primary rounded-[4rem] p-16 text-center text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <h2 className="text-3xl md:text-4xl font-light mb-6 text-secondary tracking-widest uppercase">{t.about.integrationTitle}</h2>
              <p className="text-lg text-primary-foreground/70 mb-12 font-light italic leading-relaxed whitespace-pre-line">
                {t.about.rfidText}
              </p>
              <Button asChild size="lg" variant="secondary" className="rounded-full px-12 py-8 h-auto text-lg gap-3 font-light">
                <Link href="/investor">
                  {t.nav.getStarted} <Gem className="w-6 h-6" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
