
"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/context/language-context";
import { Card, CardContent } from "@/components/ui/card";
import { Briefcase, ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function ProjectsPage() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Placeholder images for projects
  const projectImages = [
    PlaceHolderImages.find(img => img.id === "product-nft-cert")?.imageUrl,
    PlaceHolderImages.find(img => img.id === "product-obsidian-wallet")?.imageUrl,
    PlaceHolderImages.find(img => img.id === "museum-heritage")?.imageUrl,
    PlaceHolderImages.find(img => img.id === "pearl-luxury-showcase")?.imageUrl,
    PlaceHolderImages.find(img => img.id === "product-genesis-core")?.imageUrl,
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Page Hero */}
      <section className="pt-40 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-20" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            <Button asChild variant="ghost" className="mb-4 gap-2 text-primary hover:bg-primary hover:text-white group transition-all duration-300 rounded-full px-6 font-light">
              <Link href="/">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                {t.pearlDetails.backToHome}
              </Link>
            </Button>

            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-light uppercase tracking-widest">
              <Briefcase className="w-4 h-4 text-secondary" />
              <span>{t.projects.badge}</span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-headline font-light text-primary leading-tight tracking-widest uppercase">
              {t.projects.title}
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed font-light italic max-w-2xl mx-auto">
              {t.projects.description}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mt-24 max-w-6xl mx-auto">
            {t.projects.items.map((project: any, i: number) => (
              <Card key={i} className="border-none shadow-2xl bg-white rounded-[3rem] overflow-hidden group hover:-translate-y-2 transition-all duration-500">
                <div className="relative aspect-video overflow-hidden">
                  {projectImages[i] && (
                    <Image 
                      src={projectImages[i]} 
                      alt={project.title} 
                      fill 
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  )}
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-6 right-6">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-secondary bg-primary/90 backdrop-blur-md px-4 py-2 rounded-full border border-secondary/30">
                      {project.category}
                    </span>
                  </div>
                </div>
                <CardContent className="p-10 space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-2xl font-light text-primary group-hover:text-secondary transition-colors tracking-wide uppercase">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed font-light italic text-justify">
                      {project.desc}
                    </p>
                  </div>

                  <div className="pt-4 flex justify-between items-center border-t border-border/50">
                    <Button variant="ghost" className="p-0 text-primary hover:text-secondary hover:bg-transparent group/btn font-light gap-2">
                      {t.projects.viewDetails} <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-32 max-w-4xl mx-auto">
            <div className="bg-primary rounded-[4rem] p-16 text-center text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <h2 className="text-3xl md:text-4xl font-light mb-6 text-secondary tracking-widest uppercase">{t.about.integrationTitle}</h2>
              <p className="text-lg text-primary-foreground/70 mb-12 font-light italic leading-relaxed">
                {t.investor.transparency.description}
              </p>
              <Button asChild size="lg" variant="secondary" className="rounded-full px-12 py-8 h-auto text-lg gap-3 font-light">
                <Link href="/investor">
                  {t.nav.getStarted} <ArrowRight className="w-6 h-6" />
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
