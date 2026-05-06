
"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Cpu, ShieldCheck, Zap, Globe, Database } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function DigitalTransformationPage() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const pageData = t.digitalTransformationPage;
  const showcaseImage = PlaceHolderImages.find(img => img.id === "product-nft-cert")!;
  const icons = [Zap, Database, ShieldCheck, Cpu];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-24 relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-1/4 h-full bg-primary/5 -skew-x-12 transform translate-x-10" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <Button asChild variant="ghost" className="mb-8 gap-2 text-primary hover:bg-primary hover:text-white group transition-all duration-300 rounded-full px-6 font-light">
              <Link href="/">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                {pageData.backToHome}
              </Link>
            </Button>
            
            <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-border">
              <div className="p-12 md:p-16 space-y-12">
                <div className="text-center space-y-6">
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-light uppercase tracking-widest">
                    <Zap className="w-4 h-4" />
                    <span>{pageData.badge}</span>
                  </div>
                  <h1 className="text-3xl md:text-5xl font-light text-primary tracking-widest uppercase leading-tight">
                    {pageData.title}
                  </h1>
                  <p className="text-xl text-secondary font-light tracking-[0.2em] uppercase italic">
                    {pageData.subtitle}
                  </p>
                </div>

                <div className="relative aspect-video rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white group">
                  <Image 
                    src={showcaseImage.imageUrl} 
                    alt={showcaseImage.description} 
                    fill 
                    sizes="(max-width: 1024px) 100vw, 80vw"
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed">
                  <p className="text-justify text-xl italic mb-12 font-light">
                    {pageData.intro}
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-8 mt-16">
                    {pageData.sections.map((section: any, i: number) => {
                      const Icon = icons[i];
                      return (
                        <div key={i} className="space-y-4 p-8 bg-primary/5 rounded-[2rem] border border-primary/10 hover:border-secondary/30 transition-colors">
                          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-md">
                            <Icon className="w-6 h-6 text-secondary" />
                          </div>
                          <h3 className="text-lg font-bold text-primary tracking-wide">{section.title}</h3>
                          <p className="text-sm leading-relaxed font-light text-justify">{section.content}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-primary rounded-[3rem] p-12 text-white relative overflow-hidden shadow-xl text-center">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                  <h2 className="text-2xl font-light text-secondary mb-6 uppercase tracking-widest">{pageData.ctaTitle}</h2>
                  <Button asChild size="lg" variant="secondary" className="rounded-full px-10 gap-2 font-light">
                    <Link href="/investor/ir-deck">
                      {pageData.ctaButton}
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
