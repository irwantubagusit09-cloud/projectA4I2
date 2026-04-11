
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
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function ProjectsPage() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Placeholder images mapping for projects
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
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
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

          {/* Smaller, Multi-card Carousel Showcase */}
          <div className="mt-20 max-w-[1400px] mx-auto py-8">
            <Carousel 
              opts={{ 
                align: "start",
                loop: true
              }} 
              className="w-full relative px-4"
            >
              <CarouselContent className="-ml-4 md:-ml-6 py-6">
                {t.projects.items.map((project: any, i: number) => (
                  <CarouselItem key={i} className="pl-4 md:pl-6 basis-full md:basis-1/2 lg:basis-1/3">
                    <Card className="border-none shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] bg-white rounded-[2.5rem] overflow-hidden group hover:shadow-primary/10 transition-all duration-700 flex flex-col h-full">
                      {/* Image Section (Top) */}
                      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                        {projectImages[i] && (
                          <Image 
                            src={projectImages[i]} 
                            alt={project.title} 
                            fill 
                            className="object-cover transition-transform duration-1000 group-hover:scale-110"
                            priority={i === 0}
                          />
                        )}
                        <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute top-4 left-4">
                          <div className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-primary/10 text-[8px] font-bold uppercase tracking-widest text-primary shadow-sm">
                            {project.category}
                          </div>
                        </div>
                      </div>

                      {/* Content Section (Bottom) */}
                      <CardContent className="p-8 flex flex-col flex-1 justify-between space-y-6">
                        <div className="space-y-4">
                          <h3 className="text-lg md:text-xl font-light text-primary group-hover:text-secondary transition-colors tracking-wide uppercase leading-tight">
                            {project.title}
                          </h3>
                          <div className="w-8 h-0.5 bg-secondary/30" />
                          <p className="text-sm text-muted-foreground leading-relaxed font-light italic line-clamp-3">
                            {project.desc}
                          </p>
                        </div>
                        
                        <div className="pt-2">
                          <Button asChild variant="ghost" className="p-0 text-primary hover:text-secondary hover:bg-transparent group/btn text-xs font-bold tracking-widest uppercase gap-2 h-auto">
                            <Link href={`/projects/${project.slug}`} className="flex items-center gap-3">
                              {t.projects.viewDetails} 
                              <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-2 transition-transform" />
                            </Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              
              {/* Carousel Controls - Adjusted for the smaller grid */}
              <div className="flex justify-center gap-6 mt-12">
                <CarouselPrevious className="static translate-y-0 h-12 w-12 border-primary/10 bg-white hover:bg-primary hover:text-white transition-all duration-300 shadow-lg" />
                <CarouselNext className="static translate-y-0 h-12 w-12 border-primary/10 bg-white hover:bg-primary hover:text-white transition-all duration-300 shadow-lg" />
              </div>
            </Carousel>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
