
"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { ArrowLeft, ShoppingCart, ShieldCheck, Globe, Zap, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function PearlTradingDetail() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const tradingData = t.projectDetails.pearlTrading;
  // Updated image ID to "product-genesis-core" which corresponds to /asset%20foto/WhatsApp%20Image%202026-02-10%20at%2014.08.08.jpeg
  const showcaseImage = PlaceHolderImages.find(img => img.id === "product-genesis-core")!;

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-24 relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-20" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto">
            {/* Back Button */}
            <Button asChild variant="ghost" className="mb-8 gap-2 text-primary hover:bg-primary hover:text-white group transition-all duration-300 rounded-full px-6 font-light">
              <Link href="/projects">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                {t.common.back}
              </Link>
            </Button>

            {/* Title Section */}
            <div className="text-center space-y-6 mb-16 animate-fade-in">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-light uppercase tracking-widest">
                <ShoppingCart className="w-4 h-4" />
                <span>{tradingData.badge}</span>
              </div>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-headline font-light text-primary leading-tight tracking-tight uppercase">
                {tradingData.title}
              </h1>
              <p className="text-xl text-secondary font-light tracking-[0.2em] uppercase italic">
                {tradingData.subtitle}
              </p>
            </div>

            {/* Narrative Section with Image */}
            <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
              <div className="relative group animate-fade-in">
                <div className="absolute -inset-4 bg-primary/5 rounded-[3rem] blur-2xl" />
                <div className="relative aspect-square rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white bg-white">
                  <Image 
                    src={showcaseImage.imageUrl} 
                    alt={showcaseImage.description} 
                    fill 
                    className="object-cover scale-100 group-hover:scale-110 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
              <div className="space-y-8 animate-fade-in [animation-delay:200ms]">
                <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed font-light italic text-justify">
                  <p className="text-xl text-primary font-medium not-italic mb-6">{tradingData.narrativeHeader}</p>
                  <p>{tradingData.narrative}</p>
                </div>
                <div className="flex gap-4 pt-6">
                  <div className="p-4 bg-white rounded-2xl shadow-md border border-border flex items-center gap-3">
                    <Globe className="w-6 h-6 text-secondary" />
                    <span className="text-xs uppercase tracking-widest font-bold text-primary">Global Reach</span>
                  </div>
                  <div className="p-4 bg-white rounded-2xl shadow-md border border-border flex items-center gap-3">
                    <BarChart3 className="w-6 h-6 text-secondary" />
                    <span className="text-xs uppercase tracking-widest font-bold text-primary">Real-time Data</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Budget Section */}
            <div className="mb-24 animate-fade-in [animation-delay:400ms]">
              <Card className="border-none shadow-2xl bg-white rounded-[3rem] overflow-hidden">
                <CardHeader className="bg-primary p-12 text-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gold-gradient opacity-10" />
                  <CardTitle className="text-3xl font-light text-secondary tracking-widest uppercase relative z-10">
                    {tradingData.budgetTitle}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-12 space-y-12">
                  <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto font-light italic">
                    {tradingData.budgetText}
                  </p>
                  <div className="grid md:grid-cols-2 gap-8">
                    {tradingData.budgetList.map((item: any, i: number) => (
                      <div key={i} className="flex items-start gap-6 p-6 rounded-2xl bg-primary/5 hover:bg-primary/10 transition-colors group">
                        <div className="w-12 h-12 rounded-xl bg-white shadow-md flex items-center justify-center shrink-0">
                          <Zap className="w-6 h-6 text-secondary group-hover:scale-110 transition-transform" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm font-bold text-secondary uppercase tracking-widest">{item.cost}</p>
                          <h4 className="text-lg font-light text-primary">{item.item}</h4>
                          <p className="text-sm text-muted-foreground font-light italic">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Benefits Section */}
            <div className="animate-fade-in [animation-delay:600ms]">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-light text-primary tracking-widest uppercase mb-4">{tradingData.benefitsTitle}</h2>
                <p className="text-lg text-muted-foreground font-light italic">{tradingData.benefitsText}</p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {tradingData.benefitsList.map((benefit: any, i: number) => (
                  <Card key={i} className="border-none shadow-xl bg-white rounded-[2rem] group hover:-translate-y-2 transition-transform duration-300">
                    <CardContent className="p-8 text-center space-y-4">
                      <div className="w-14 h-14 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto transition-colors group-hover:bg-secondary/20">
                        <ShieldCheck className="w-7 h-7 text-secondary" />
                      </div>
                      <h3 className="text-lg font-light text-primary group-hover:text-secondary transition-colors tracking-wide">
                        {benefit.title}
                      </h3>
                      <p className="text-sm text-muted-foreground font-light italic leading-relaxed">
                        {benefit.desc}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Call to Action */}
            <div className="mt-32 text-center animate-fade-in [animation-delay:800ms]">
              <div className="bg-primary rounded-[4rem] p-16 text-white relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <h2 className="text-3xl md:text-4xl font-light mb-8 text-secondary tracking-widest uppercase">
                  {tradingData.ctaTitle}
                </h2>
                <Button asChild size="lg" variant="secondary" className="rounded-full px-12 py-8 h-auto text-xl gap-3 font-light">
                  <Link href="/investor">
                    {tradingData.ctaButton}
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
